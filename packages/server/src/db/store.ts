import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import {
  AttemptSubmitSchema,
  BackupPayloadSchema,
  SessionCreateSchema,
  SettingsSchema,
  type AttemptSubmit,
  type BackupPayload,
  type Settings,
} from '@luma/shared';
import { runMigrations } from './migrations.js';

export class LumaStore {
  private readonly db: DatabaseSync;
  private readonly dbPath: string;

  constructor(dbPath: string) {
    this.dbPath = dbPath;
    if (dbPath !== ':memory:') {
      fs.mkdirSync(path.dirname(dbPath), { recursive: true });
    }
    this.db = new DatabaseSync(dbPath);
    runMigrations(this.db);
  }

  close(): void {
    this.db.close();
  }

  private runInTransaction<T>(fn: () => T): T {
    this.db.exec('BEGIN IMMEDIATE');
    try {
      const result = fn();
      this.db.exec('COMMIT');
      return result;
    } catch (err) {
      this.db.exec('ROLLBACK');
      throw err;
    }
  }

  getSettings(): Settings {
    const row = this.db.prepare('SELECT payload_json FROM settings WHERE id = 1').get() as { payload_json: string } | undefined;
    if (!row) return SettingsSchema.parse({});
    return SettingsSchema.parse(JSON.parse(row.payload_json));
  }

  saveSettings(input: unknown): Settings {
    const parsed = SettingsSchema.parse(input);
    const now = new Date().toISOString();
    this.db.prepare(
      'INSERT INTO settings (id, payload_json, updated_at) VALUES (1, ?, ?) ON CONFLICT(id) DO UPDATE SET payload_json = excluded.payload_json, updated_at = excluded.updated_at'
    ).run(JSON.stringify(parsed), now);
    return parsed;
  }

  createSession(input: unknown) {
    const parsed = SessionCreateSchema.parse(input);
    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    this.db.prepare(
      'INSERT INTO sessions (id, game_id, objective_id, seed, status, version, hors_bilan, sensitive_module, updated_at) VALUES (?, ?, ?, ?, ?, 1, ?, ?, ?)'
    ).run(id, parsed.gameId, parsed.objectiveId, parsed.seed, 'active', parsed.horsBilan ? 1 : 0, parsed.sensitiveModule ? 1 : 0, now);
    return { id, ...parsed, status: 'active' as const, version: 1, updatedAt: now };
  }

  submitAttempt(sessionId: string, rawInput: unknown): { duplicated: boolean; conflict: boolean; version: number } {
    const input: AttemptSubmit = AttemptSubmitSchema.parse(rawInput);
    return this.runInTransaction(() => {
      const session = this.db.prepare('SELECT * FROM sessions WHERE id = ?').get(sessionId) as
        | { id: string; objective_id: string; version: number; hors_bilan: number; sensitive_module: number }
        | undefined;
      if (!session) throw new Error('SESSION_NOT_FOUND');

      const existing = this.db.prepare('SELECT idempotency_key FROM attempts WHERE idempotency_key = ?').get(input.idempotencyKey);
      if (existing) {
        return { duplicated: true, conflict: false, version: session.version };
      }

      if (session.version !== input.expectedVersion) {
        return { duplicated: false, conflict: true, version: session.version };
      }

      const now = new Date().toISOString();
      const nextVersion = session.version + 1;

      if (session.sensitive_module === 1) {
        this.db.prepare(
          'INSERT INTO sensitive_aggregates (objective_id, completed_sessions, updated_at) VALUES (?, 1, ?) ON CONFLICT(objective_id) DO UPDATE SET completed_sessions = completed_sessions + 1, updated_at = excluded.updated_at'
        ).run(session.objective_id, now);
      } else {
        this.db.prepare(
          'INSERT INTO attempts (idempotency_key, session_id, challenge_index, outcome, created_at) VALUES (?, ?, ?, ?, ?)'
        ).run(input.idempotencyKey, sessionId, input.challengeIndex, input.outcome, now);

        if (session.hors_bilan === 0) {
          this.db.prepare('INSERT INTO evidence (objective_id, outcome, created_at) VALUES (?, ?, ?)').run(
            session.objective_id,
            input.outcome,
            now
          );
        }
      }

      this.db.prepare('UPDATE sessions SET version = ?, updated_at = ? WHERE id = ?').run(nextVersion, now, sessionId);
      return { duplicated: false, conflict: false, version: nextVersion };
    });
  }

  countAttempts(sessionId: string): number {
    const row = this.db.prepare('SELECT COUNT(*) as c FROM attempts WHERE session_id = ?').get(sessionId) as { c: number };
    return row.c;
  }

  exportBackup(): BackupPayload {
    const sessions = (this.db.prepare('SELECT * FROM sessions').all() as Array<Record<string, unknown>>).map((r) => ({
      id: String(r.id),
      gameId: String(r.game_id),
      objectiveId: String(r.objective_id),
      seed: String(r.seed),
      status: r.status as 'active' | 'paused' | 'completed',
      version: Number(r.version),
      horsBilan: Number(r.hors_bilan) === 1,
      sensitiveModule: Number(r.sensitive_module) === 1,
      updatedAt: String(r.updated_at),
    }));
    const attempts = (this.db.prepare('SELECT * FROM attempts').all() as Array<Record<string, unknown>>).map((r) => ({
      idempotencyKey: String(r.idempotency_key),
      sessionId: String(r.session_id),
      challengeIndex: Number(r.challenge_index),
      outcome: r.outcome as 'autonome' | 'aidee' | 'correction_montree',
      createdAt: String(r.created_at),
    }));
    const revisions = (this.db.prepare('SELECT * FROM revisions').all() as Array<Record<string, unknown>>).map((r) => ({
      objectiveId: String(r.objective_id),
      nextReviewAt: String(r.next_review_at),
      intervalDays: Number(r.interval_days),
    }));

    return BackupPayloadSchema.parse({
      schemaVersion: 1,
      exportedAt: new Date().toISOString(),
      settings: this.getSettings(),
      sessions,
      attempts,
      revisions,
    });
  }

  restoreBackup(rawPayload: unknown): { safetyCopyPath: string | null } {
    const parsed = BackupPayloadSchema.parse(rawPayload);
    let safetyCopyPath: string | null = null;
    if (this.dbPath !== ':memory:' && fs.existsSync(this.dbPath)) {
      safetyCopyPath = `${this.dbPath}.bak-${Date.now()}`;
      fs.copyFileSync(this.dbPath, safetyCopyPath);
    }

    this.runInTransaction(() => {
      this.db.prepare('DELETE FROM attempts').run();
      this.db.prepare('DELETE FROM sessions').run();
      this.db.prepare('DELETE FROM revisions').run();
      this.saveSettings(parsed.settings);

      const insSession = this.db.prepare(
        'INSERT INTO sessions (id, game_id, objective_id, seed, status, version, hors_bilan, sensitive_module, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
      );
      for (const s of parsed.sessions) {
        insSession.run(s.id, s.gameId, s.objectiveId, s.seed, s.status, s.version, s.horsBilan ? 1 : 0, s.sensitiveModule ? 1 : 0, s.updatedAt);
      }

      const insAttempt = this.db.prepare(
        'INSERT INTO attempts (idempotency_key, session_id, challenge_index, outcome, created_at) VALUES (?, ?, ?, ?, ?)'
      );
      for (const a of parsed.attempts) {
        insAttempt.run(a.idempotencyKey, a.sessionId, a.challengeIndex, a.outcome, a.createdAt);
      }

      const insRev = this.db.prepare(
        'INSERT INTO revisions (objective_id, next_review_at, interval_days) VALUES (?, ?, ?)'
      );
      for (const r of parsed.revisions) {
        insRev.run(r.objectiveId, r.nextReviewAt, r.intervalDays);
      }
    });

    return { safetyCopyPath };
  }
}

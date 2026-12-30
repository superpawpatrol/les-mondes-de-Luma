import type { DatabaseSync } from 'node:sqlite';

export function runMigrations(db: DatabaseSync): void {
  db.exec('PRAGMA journal_mode = WAL');
  db.exec('PRAGMA foreign_keys = ON');

  db.exec(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      version INTEGER PRIMARY KEY,
      applied_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS content_versions (
      content_id TEXT PRIMARY KEY,
      version TEXT NOT NULL,
      objective_id TEXT NOT NULL,
      sensitive_module INTEGER NOT NULL DEFAULT 0,
      hors_bilan INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS settings (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      payload_json TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sessions (
      id TEXT PRIMARY KEY,
      game_id TEXT NOT NULL,
      objective_id TEXT NOT NULL,
      seed TEXT NOT NULL,
      status TEXT NOT NULL CHECK (status IN ('active', 'paused', 'completed')),
      version INTEGER NOT NULL DEFAULT 1,
      hors_bilan INTEGER NOT NULL DEFAULT 0,
      sensitive_module INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS attempts (
      idempotency_key TEXT PRIMARY KEY,
      session_id TEXT NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
      challenge_index INTEGER NOT NULL,
      outcome TEXT NOT NULL CHECK (outcome IN ('autonome', 'aidee', 'correction_montree')),
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS evidence (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      objective_id TEXT NOT NULL,
      outcome TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS revisions (
      objective_id TEXT PRIMARY KEY,
      next_review_at TEXT NOT NULL,
      interval_days INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS sensitive_aggregates (
      objective_id TEXT PRIMARY KEY,
      completed_sessions INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT NOT NULL
    );
  `);
}

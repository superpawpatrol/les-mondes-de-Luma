import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { LumaStore } from '../src/db/store.js';

describe('Persistance SQLite, idempotence et sauvegardes', () => {
  it('empêche deux onglets de doubler une réponse (idempotence + révision optimiste)', () => {
    const store = new LumaStore(':memory:');
    const session = store.createSession({
      gameId: 'demo-luma-technique',
      objectiveId: 'MA-CP-01',
      seed: 'graine-1',
      horsBilan: true,
      sensitiveModule: false,
    });

    const tab1 = store.submitAttempt(session.id, {
      idempotencyKey: 'key-unique-0001',
      expectedVersion: 1,
      challengeIndex: 0,
      outcome: 'autonome',
    });
    const tab2SameKey = store.submitAttempt(session.id, {
      idempotencyKey: 'key-unique-0001',
      expectedVersion: 1,
      challengeIndex: 0,
      outcome: 'autonome',
    });
    const tab2StaleVersion = store.submitAttempt(session.id, {
      idempotencyKey: 'key-unique-0002',
      expectedVersion: 1,
      challengeIndex: 0,
      outcome: 'autonome',
    });

    expect(tab1.duplicated).toBe(false);
    expect(tab2SameKey.duplicated).toBe(true);
    expect(tab2StaleVersion.conflict).toBe(true);
    expect(store.countAttempts(session.id)).toBe(1);
    store.close();
  });

  it('conserve le progrès après redémarrage et rejette une sauvegarde corrompue sans rien remplacer', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'luma-test-'));
    const dbPath = path.join(dir, 'luma.sqlite');

    const store1 = new LumaStore(dbPath);
    const session = store1.createSession({
      gameId: 'demo-luma-technique',
      objectiveId: 'FR-CP-01',
      seed: 'graine-2',
      horsBilan: false,
      sensitiveModule: false,
    });
    store1.submitAttempt(session.id, {
      idempotencyKey: 'key-persist-0001',
      expectedVersion: 1,
      challengeIndex: 0,
      outcome: 'autonome',
    });
    store1.close();

    const store2 = new LumaStore(dbPath);
    expect(store2.countAttempts(session.id)).toBe(1);
    expect(() => store2.restoreBackup({ schemaVersion: 99, corrupted: true })).toThrow();
    expect(store2.countAttempts(session.id)).toBe(1);
    store2.close();
  });

  it('applique la politique sans journal individuel pour les modules sensibles (EVAR/CPS)', () => {
    const store = new LumaStore(':memory:');
    const session = store.createSession({
      gameId: 'module-evar',
      objectiveId: 'EVAR-C2-01',
      seed: 'graine-3',
      horsBilan: true,
      sensitiveModule: true,
    });
    store.submitAttempt(session.id, {
      idempotencyKey: 'key-sensible-0001',
      expectedVersion: 1,
      challengeIndex: 0,
      outcome: 'autonome',
    });
    expect(store.countAttempts(session.id)).toBe(0);
    store.close();
  });
});

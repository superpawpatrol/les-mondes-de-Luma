import { describe, expect, it } from 'vitest';
import {
  buildAdultReport,
  createSeededRng,
  DEFAULT_MASTERY_CONFIG,
  DEFAULT_SPACED_CONFIG,
  isAutonomousFirstSuccess,
  recordClosedAttempt,
  selectDueReviews,
  type ObjectiveProgress,
} from '../src/pedagogy/engine.js';

function emptyProgress(objectiveId: string): ObjectiveProgress {
  return {
    objectiveId,
    history: [],
    masteryState: 'en_cours',
    repetitionStep: 0,
    nextReviewIso: null,
    lastActivityIso: null,
  };
}

describe('Moteur pedagogique pur (horloge et graines injectables)', () => {
  it('distingue aide d acces (sans penalite) et indice pedagogique', () => {
    const fixedClock = () => new Date('2026-10-01T10:00:00.000Z');
    let p = emptyProgress('MA-CP-01');

    p = recordClosedAttempt(p, {
      phase: 'premiere_reponse_autonome',
      correct: true,
      supports: ['aide_acces'],
    }, fixedClock);
    expect(isAutonomousFirstSuccess(p.history[0]!)).toBe(true);

    p = recordClosedAttempt(p, {
      phase: 'premiere_reponse_autonome',
      correct: true,
      supports: ['indice_pedagogique'],
    }, fixedClock);
    expect(isAutonomousFirstSuccess(p.history[1]!)).toBe(false);
  });

  it('consolide apres 8/10 premieres reponses autonomes puis une reussite differee (changement de date)', () => {
    let now = new Date('2026-10-01T09:00:00.000Z');
    const clock = () => now;
    let p = emptyProgress('FR-CE1-01');

    for (let i = 0; i < 10; i++) {
      p = recordClosedAttempt(p, {
        phase: 'premiere_reponse_autonome',
        correct: i < 8,
      }, clock, DEFAULT_MASTERY_CONFIG, DEFAULT_SPACED_CONFIG);
    }
    expect(p.masteryState).toBe('pret_differe');
    expect(p.nextReviewIso).toBe('2026-10-02T09:00:00.000Z');

    // Changement de date J+1
    now = new Date('2026-10-02T10:00:00.000Z');
    p = recordClosedAttempt(p, {
      phase: 'transfert',
      correct: true,
      isDeferredCheck: true,
    }, clock, DEFAULT_MASTERY_CONFIG, DEFAULT_SPACED_CONFIG);
    expect(p.masteryState).toBe('consolide');
    expect(p.repetitionStep).toBe(1);
  });

  it('gere une absence prolongee (+90 jours) sans perte d acquis et avec plafonnement au retour', () => {
    const dueDate = '2026-10-05T09:00:00.000Z';
    const items: ObjectiveProgress[] = ['MA-CP-01', 'MA-CP-02', 'FR-CP-01', 'FR-CP-02', 'HG-CP-01'].map((id) => ({
      ...emptyProgress(id),
      masteryState: 'consolide',
      repetitionStep: 2,
      nextReviewIso: dueDate,
      lastActivityIso: '2026-10-01T09:00:00.000Z',
    }));

    const returnClock = () => new Date('2027-01-03T09:00:00.000Z');
    const due = selectDueReviews(items, returnClock, DEFAULT_SPACED_CONFIG);
    expect(due.length).toBe(3); // plafonne a maxDuePerReturnSession=3
    expect(items.every((i) => i.masteryState === 'consolide')).toBe(true);

    const report = buildAdultReport(items, [], returnClock);
    expect(report.consolidatedObjectives.length).toBe(5);
    expect(report.dueReviewsCapped.length).toBe(3);
  });

  it('respecte le parcours sans collecte et la reproductibilite par graine', () => {
    const p = emptyProgress('MA-CM1-01');
    const after = recordClosedAttempt(p, {
      phase: 'premiere_reponse_autonome',
      correct: true,
      noCollectionMode: true,
    });
    expect(after.history.length).toBe(0);

    const r1 = createSeededRng('graine-luma-42');
    const r2 = createSeededRng('graine-luma-42');
    expect([r1.nextInt(1, 100), r1.nextInt(1, 100)]).toEqual([r2.nextInt(1, 100), r2.nextInt(1, 100)]);
  });
});

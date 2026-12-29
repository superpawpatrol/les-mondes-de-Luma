export type Clock = () => Date;

export interface SeededRng {
  next(): number;
  nextInt(min: number, max: number): number;
}

export function createSeededRng(seed: string): SeededRng {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  let a = h >>> 0;
  const next = (): number => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return {
    next,
    nextInt(min: number, max: number): number {
      return Math.floor(next() * (max - min + 1)) + min;
    },
  };
}

export type ClosedExercisePhase =
  | 'decouverte'
  | 'premiere_reponse_autonome'
  | 'indice'
  | 'demonstration'
  | 'nouvel_essai'
  | 'transfert'
  | 'passe';

export type SupportKind = 'aide_acces' | 'indice_pedagogique';

export interface ClosedAttemptRecord {
  timestampIso: string;
  phase: ClosedExercisePhase;
  correct: boolean;
  usedAccessAid: boolean;
  usedPedagogicalHint: boolean;
  skipped: boolean;
  isDeferredCheck: boolean;
}

export interface MasteryConfig {
  recentWindow: number;
  minAutonomousCorrect: number;
  requireDeferredCheck: boolean;
  minDeferredGapHours: number;
}

export const DEFAULT_MASTERY_CONFIG: MasteryConfig = {
  recentWindow: 10,
  minAutonomousCorrect: 8,
  requireDeferredCheck: true,
  minDeferredGapHours: 24,
};

export interface SpacedRepetitionConfig {
  intervalsDays: readonly number[];
  maxDuePerReturnSession: number;
}

export const DEFAULT_SPACED_CONFIG: SpacedRepetitionConfig = {
  intervalsDays: [1, 3, 7, 14, 30, 60],
  maxDuePerReturnSession: 3,
};

export interface ObjectiveProgress {
  objectiveId: string;
  history: ClosedAttemptRecord[];
  masteryState: 'en_cours' | 'pret_differe' | 'consolide';
  repetitionStep: number;
  nextReviewIso: string | null;
  lastActivityIso: string | null;
}

export interface OpenProductionObservation {
  id: string;
  objectiveId: string;
  observedAtIso: string;
  author: 'adulte' | 'eleve';
  criteriaObserved: string[];
  noteLibre: string;
}

export function isAutonomousFirstSuccess(record: ClosedAttemptRecord): boolean {
  // Une aide d'acces (audio, police, mode calme, alternative drag&drop) ne penalise jamais.
  return (
    record.correct &&
    !record.skipped &&
    !record.usedPedagogicalHint &&
    (record.phase === 'premiere_reponse_autonome' || record.phase === 'transfert')
  );
}

export function recordClosedAttempt(
  current: ObjectiveProgress,
  params: {
    phase: ClosedExercisePhase;
    correct: boolean;
    supports?: SupportKind[];
    skipped?: boolean;
    isDeferredCheck?: boolean;
    noCollectionMode?: boolean;
  },
  clock: Clock = () => new Date(),
  masteryCfg: MasteryConfig = DEFAULT_MASTERY_CONFIG,
  spacedCfg: SpacedRepetitionConfig = DEFAULT_SPACED_CONFIG
): ObjectiveProgress {
  if (params.noCollectionMode) {
    return current;
  }

  const now = clock();
  const nowIso = now.toISOString();
  const supports = params.supports ?? [];
  const usedAccessAid = supports.includes('aide_acces');
  const usedPedagogicalHint = supports.includes('indice_pedagogique');
  const skipped = Boolean(params.skipped || params.phase === 'passe');

  const record: ClosedAttemptRecord = {
    timestampIso: nowIso,
    phase: params.phase,
    correct: params.correct,
    usedAccessAid,
    usedPedagogicalHint,
    skipped,
    isDeferredCheck: Boolean(params.isDeferredCheck),
  };

  const history = [...current.history, record];
  const scored = history.filter((r) => !r.skipped && r.phase !== 'decouverte');
  const recent = scored.slice(-masteryCfg.recentWindow);
  const autonomousCount = recent.filter(isAutonomousFirstSuccess).length;

  let masteryState = current.masteryState;
  let repetitionStep = current.repetitionStep;
  let nextReviewIso = current.nextReviewIso;

  if (masteryState === 'en_cours' && recent.length >= masteryCfg.recentWindow && autonomousCount >= masteryCfg.minAutonomousCorrect) {
    if (masteryCfg.requireDeferredCheck) {
      masteryState = 'pret_differe';
      nextReviewIso = addDaysIso(now, spacedCfg.intervalsDays[0] ?? 1);
    } else {
      masteryState = 'consolide';
      repetitionStep = 1;
      nextReviewIso = addDaysIso(now, spacedCfg.intervalsDays[0] ?? 1);
    }
  } else if (masteryState === 'pret_differe' && record.isDeferredCheck && isAutonomousFirstSuccess(record)) {
    const lastMs = current.lastActivityIso ? Date.parse(current.lastActivityIso) : 0;
    const gapHours = (now.getTime() - lastMs) / 3600000;
    if (gapHours >= masteryCfg.minDeferredGapHours) {
      masteryState = 'consolide';
      repetitionStep = Math.min(repetitionStep + 1, spacedCfg.intervalsDays.length - 1);
      nextReviewIso = addDaysIso(now, spacedCfg.intervalsDays[repetitionStep] ?? 60);
    }
  } else if (masteryState === 'consolide' && isAutonomousFirstSuccess(record)) {
    repetitionStep = Math.min(repetitionStep + 1, spacedCfg.intervalsDays.length - 1);
    nextReviewIso = addDaysIso(now, spacedCfg.intervalsDays[repetitionStep] ?? 60);
  }

  return {
    objectiveId: current.objectiveId,
    history,
    masteryState,
    repetitionStep,
    nextReviewIso,
    lastActivityIso: nowIso,
  };
}

export function selectDueReviews(
  progresses: ObjectiveProgress[],
  clock: Clock = () => new Date(),
  spacedCfg: SpacedRepetitionConfig = DEFAULT_SPACED_CONFIG
): ObjectiveProgress[] {
  const nowMs = clock().getTime();
  // Une absence prolongee ne fait perdre aucun acquis : on plafonne simplement le nombre de revisions au retour.
  return progresses
    .filter((p) => p.nextReviewIso !== null && Date.parse(p.nextReviewIso) <= nowMs)
    .sort((a, b) => Date.parse(a.nextReviewIso!) - Date.parse(b.nextReviewIso!))
    .slice(0, spacedCfg.maxDuePerReturnSession);
}

export interface AdultReport {
  generatedAtIso: string;
  disclaimer: string;
  consolidatedObjectives: string[];
  inProgressObjectives: string[];
  dueReviewsCapped: string[];
  openObservationsCount: number;
  recommendedNextObjective: string | null;
}

export function buildAdultReport(
  progresses: ObjectiveProgress[],
  openObservations: OpenProductionObservation[],
  clock: Clock = () => new Date(),
  spacedCfg: SpacedRepetitionConfig = DEFAULT_SPACED_CONFIG
): AdultReport {
  const due = selectDueReviews(progresses, clock, spacedCfg).map((p) => p.objectiveId);
  const consolidated = progresses.filter((p) => p.masteryState === 'consolide').map((p) => p.objectiveId);
  const inProgress = progresses.filter((p) => p.masteryState !== 'consolide').map((p) => p.objectiveId);
  const recommendedNextObjective = due[0] ?? inProgress[0] ?? null;

  return {
    generatedAtIso: clock().toISOString(),
    disclaimer: 'Bilan informatif de suivi sans valeur de diagnostic scolaire ou medical.',
    consolidatedObjectives: consolidated,
    inProgressObjectives: inProgress,
    dueReviewsCapped: due,
    openObservationsCount: openObservations.length,
    recommendedNextObjective,
  };
}

function addDaysIso(base: Date, days: number): string {
  return new Date(base.getTime() + days * 86400000).toISOString();
}

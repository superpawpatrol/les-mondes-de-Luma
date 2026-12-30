import { z } from 'zod';

export const SettingsSchema = z.object({
  fontSizePx: z.number().int().min(18).max(32).default(20),
  lineHeight: z.number().min(1.4).max(2.0).default(1.5),
  letterSpacingEm: z.number().min(0).max(0.2).default(0),
  calmMode: z.boolean().default(false),
  reducedMotion: z.boolean().default(false),
  soundEnabled: z.boolean().default(true),
  audioRate: z.number().min(0.7).max(1.2).default(1.0),
});
export type Settings = z.infer<typeof SettingsSchema>;

export const ContentVersionSchema = z.object({
  contentId: z.string().min(1),
  version: z.string().min(1),
  objectiveId: z.string().min(1),
  sensitiveModule: z.boolean().default(false),
  horsBilan: z.boolean().default(false),
});
export type ContentVersion = z.infer<typeof ContentVersionSchema>;

export const SessionCreateSchema = z.object({
  gameId: z.string().min(1),
  objectiveId: z.string().min(1),
  seed: z.string().min(1),
  horsBilan: z.boolean().default(false),
  sensitiveModule: z.boolean().default(false),
});

export const AttemptSubmitSchema = z.object({
  idempotencyKey: z.string().min(8),
  expectedVersion: z.number().int().min(1),
  challengeIndex: z.number().int().min(0).max(4),
  outcome: z.enum(['autonome', 'aidee', 'correction_montree']),
  answerPayload: z.record(z.string(), z.unknown()).optional(),
});
export type AttemptSubmit = z.infer<typeof AttemptSubmitSchema>;

export const BackupPayloadSchema = z.object({
  schemaVersion: z.literal(1),
  exportedAt: z.string().datetime(),
  settings: SettingsSchema,
  sessions: z.array(z.object({
    id: z.string().min(1),
    gameId: z.string().min(1),
    objectiveId: z.string().min(1),
    seed: z.string().min(1),
    status: z.enum(['active', 'paused', 'completed']),
    version: z.number().int().min(1),
    horsBilan: z.boolean(),
    sensitiveModule: z.boolean(),
    updatedAt: z.string(),
  })),
  attempts: z.array(z.object({
    idempotencyKey: z.string().min(8),
    sessionId: z.string().min(1),
    challengeIndex: z.number().int().min(0).max(4),
    outcome: z.enum(['autonome', 'aidee', 'correction_montree']),
    createdAt: z.string(),
  })),
  revisions: z.array(z.object({
    objectiveId: z.string().min(1),
    nextReviewAt: z.string(),
    intervalDays: z.number().int().min(1),
  })),
});
export type BackupPayload = z.infer<typeof BackupPayloadSchema>;

export * from './catalog/gamesCatalog.js';
export * from './pedagogy/engine.js';
export * from './games/j01/unCoffreDixSacs.js';
export {
  type Ce1Period,
  type Ce1Atelier,
  type Ce1EcritureItem,
  type Ce1RiviereItem,
  maxForPeriod,
  nombreEnLettresFr,
  genererItemPhareEcritures,
  genererItemRiviereGraduee,
  verifierDecompositionCe1,
} from './games/j01/ce1Parcours.js';
export {
  type CpPeriod,
  type CpEcritureItem,
  type CpPisteItem,
  maxForCpPeriod,
  buildCpMission,
  genererItemCpPhareEcritures,
  genererItemCpPisteGraduee,
  verifierDecompositionCp,
} from './games/j01/cpParcours.js';
export {
  type Ce2Period,
  type CargoCe2,
  type Ce2EcritureItem,
  type Ce2RiviereItem,
  maxForCe2Period,
  cargoCe2Value,
  toCanonicalCe2,
  isCanonicalCe2,
  regrouperCoffresEnCaisse,
  evaluerCargaisonCe2,
  formatFrSpace,
  genererItemCe2PhareEcritures,
  genererItemCe2RiviereGraduee,
} from './games/j01/ce2Parcours.js';
export {
  type Cm1Period,
  type CargoCm1,
  type Cm1EcritureItem,
  type Cm1RiviereItem,
  maxForCm1Period,
  cargoCm1Value,
  toCanonicalCm1,
  isCanonicalCm1,
  evaluerCargaisonCm1,
  genererItemCm1PhareEcritures,
  genererItemCm1RiviereGraduee,
} from './games/j01/cm1Parcours.js';
export {
  type Cm2Period,
  type ClassesCm2,
  type Cm2EcritureItem,
  type Cm2PortItem,
  type Passerelle6eItem,
  maxForCm2Period,
  classesCm2Value,
  toCanonicalCm2,
  isCanonicalCm2,
  evaluerClassesCm2,
  genererItemCm2PhareEcritures,
  genererItemCm2RiviereGraduee,
  buildPasserelle6eMilliard,
} from './games/j01/cm2Parcours.js';
export {
  type ClasseDepart,
  type ClasseArrivee,
  type PasserelleSpec,
  type EtatBilanClasse,
  type ResultatPasserelle,
  J01_PASSERELLES,
  executerPasserelle,
} from './games/j01/passerelles.js';
export {
  type ProcedureJ02,
  type ErreurJ02,
  type J02StepKind,
  type J02StepSpec,
  type J02Reponse,
  type J02Evaluation,
  buildJ02Ce1Mission,
  verifierDivisionEuclidienne,
  evaluerStrategieJ02,
} from './games/j02/atelierDesComplements.js';
export {
  type J02Ce1Period,
  type J02Ce1Atelier,
  type J02Ce1MoteurItem,
  maxForJ02Ce1Period,
  genererAtelierComplementsCe1,
  genererForgeOperationsCe1,
  genererMoteurVerifierCe1,
} from './games/j02/ce1Parcours.js';
export {
  type J02CpPeriod,
  type J02CpMoteurItem,
  maxForJ02CpPeriod,
  buildJ02CpMission,
  genererAtelierComplementsCp,
  genererForgeGroupesCp,
  genererMoteurVerifierCp,
} from './games/j02/cpParcours.js';
export {
  type J02Ce2Period,
  type ModeCalculCe2,
  type J02Ce2TableItem,
  type J02Ce2MoteurItem,
  maxForJ02Ce2Period,
  genererAtelierComplementsCe2,
  genererForgeTablesCe2,
  genererMoteurComparerCe2,
} from './games/j02/ce2Parcours.js';
export {
  type J02Cm1Period,
  type J02Cm1LotDivisionItem,
  type J02Cm1MoteurInverseItem,
  maxForJ02Cm1Period,
  genererAtelierComplementsCm1,
  genererForgeLotsCm1,
  genererMoteurInverseCm1,
} from './games/j02/cm1Parcours.js';
export {
  type J02Cm2Period,
  type J02Cm2ComplementDecimalItem,
  type J02Cm2ForgeDecimalItem,
  type J02Cm2MoteurControleItem,
  type J02Passerelle6eItem,
  genererAtelierComplementsCm2,
  genererForgeDecimauxCm2,
  genererMoteurControleCm2,
  buildJ02Passerelle6e,
} from './games/j02/cm2Parcours.js';
export {
  type J02PasserelleSpec,
  type J02ResultatPasserelle,
  J02_PASSERELLES,
  executerPasserelleJ02,
} from './games/j02/passerelles.js';
export {
  type FractionExacte,
  type ErreurJ03,
  type J03StepKind,
  type GaletteDecoupe,
  type J03StepSpec,
  type J03Evaluation,
  pgcd,
  simplifierFraction,
  fractionsEgales,
  parseQuantiteExacte,
  sontPartsEgales,
  evaluerTablePartagesCe1,
  buildJ03Ce1Mission,
} from './games/j03/tableDesPartages.js';
export {
  type J03Ce1Period,
  type J03Ce1Atelier,
  type J03Ce1TableItem,
  type J03Ce1RubanItem,
  type J03Ce1LivreItem,
  denominateursPourPeriodeCe1,
  nomFractionCe1,
  genererTablePartagesCe1,
  genererRubanMesureCe1,
  genererLivreEquivalencesCe1,
  verifierReponseTableCe1,
} from './games/j03/ce1Parcours.js';
export {
  type J03CpPeriod,
  type J03CpPartageItem,
  type J03CpRubanItem,
  type J03CpEvaluationPartage,
  maxBiscuitsPourPeriodeCp,
  buildJ03CpMission,
  evaluerPartageCp,
  genererTablePartagesCp,
  genererRubanComparaisonCp,
} from './games/j03/cpParcours.js';
export {
  type J03Ce2Period,
  type J03Ce2RubanGraduationItem,
  type J03Ce2EquivalenceItem,
  type J03Ce2EvalGraduation,
  denominateursPourPeriodeCe2,
  genererRubanGraduationCe2,
  evaluerPlacementGraduationCe2,
  genererEquivalenceSuperpositionCe2,
} from './games/j03/ce2Parcours.js';
export {
  type J03Cm1Period,
  type J03Cm1SuperieurUniteItem,
  type J03Cm1DecimalLienItem,
  type J03Cm1EvalDecimal,
  genererQuantiteSuperieureUniteCm1,
  genererLienDecimalCm1,
  evaluerEcritureDecimaleCm1,
} from './games/j03/cm1Parcours.js';
export {
  type J03Cm2Period,
  type J03Cm2ComparaisonDecimauxItem,
  type J03Cm2RecetteEquivalencesItem,
  type J03Passerelle6eQuotientItem,
  type J03Cm2EvalComparaison,
  comparerFractionsExactes,
  genererComparaisonDecimauxCm2,
  evaluerComparaisonCm2,
  genererRecetteEquivalencesCm2,
  buildJ03Passerelle6eQuotient,
  verifierQuotientPasserelle6e,
} from './games/j03/cm2Parcours.js';
export {
  type J03PasserelleSpec,
  type J03ResultatPasserelle,
  J03_PASSERELLES,
  executerPasserelleJ03,
} from './games/j03/passerelles.js';

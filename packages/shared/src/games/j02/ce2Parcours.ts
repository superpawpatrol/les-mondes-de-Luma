import {
  type J02StepSpec,
  type ProcedureJ02,
} from './atelierDesComplements.js';

export type J02Ce2Period = 'P1' | 'P2' | 'P3' | 'P4' | 'P5';
export type ModeCalculCe2 = 'calcul_mental' | 'calcul_pose' | 'estimation';

export interface J02Ce2TableItem {
  id: string;
  period: J02Ce2Period;
  sens: 'direct' | 'inverse';
  a: number;
  b: number;
  produit: number;
  expression: string;
  resultatAttendu: number;
  explication: string;
}

export interface J02Ce2MoteurItem {
  id: string;
  period: J02Ce2Period;
  operation: string;
  ordreDeGrandeur: number;
  resultatExact: number;
  modeRecommande: ModeCalculCe2;
  explication: string;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function maxForJ02Ce2Period(period: J02Ce2Period): number {
  switch (period) {
    case 'P1':
      return 1000;
    case 'P2':
      return 3000;
    case 'P3':
      return 5000;
    case 'P4':
    case 'P5':
      return 10000;
  }
}

export function genererAtelierComplementsCe2(
  seed: number,
  period: J02Ce2Period = 'P2',
): J02StepSpec {
  const rng = mulberry32(seed);
  const maxVal = maxForJ02Ce2Period(period);
  const a = 120 + Math.floor(rng() * Math.min(4000, Math.floor(maxVal / 2) - 120));
  const maxBDelta = Math.max(1, Math.min(900, maxVal - a - 50));
  const b = 50 + Math.floor(rng() * maxBDelta);
  const res = a + b;
  const bCent = Math.floor(b / 100) * 100;
  const bReste = b - bCent;

  return {
    id: `j02-ce2-comp-${seed}`,
    kind: 'addition_decomposition',
    titre: `Atelier des compléments CE2 (${period}) • ${a} + ${b}`,
    consigne: `Calcule ${a} + ${b} en décomposant par centaines, dizaines et unités.`,
    expression: `${a} + ${b}`,
    a,
    b,
    operateur: '+',
    resultatAttendu: res,
    strategiesExemples: [
      {
        label: `${a} + ${bCent} + ${bReste}`,
        expression: `${a} + ${bCent} + ${bReste}`,
        procedure: 'decomposition_additive' as ProcedureJ02,
        transformations: [`${a} + ${b}`, `${a} + ${bCent} + ${bReste}`, `${a + bCent} + ${bReste}`, `${res}`],
      },
    ],
    aideIllustree: `Ajoute d’abord ${bCent} à ${a} (${a + bCent}), puis ajoute ${bReste}.`,
    aideAudio: 'Ajoute d’abord les centaines, puis les dizaines et les unités.',
    versionAccompagnee: 'Atelier calcul posé sur papier : aligner milliers, centaines, dizaines et unités.',
  };
}

export function genererForgeTablesCe2(
  seed: number,
  period: J02Ce2Period = 'P3',
): J02Ce2TableItem {
  const rng = mulberry32(seed + 5000);
  const a = 2 + Math.floor(rng() * 8); // 2..9
  const b = 2 + Math.floor(rng() * 8); // 2..9
  const produit = a * b;
  const sens: 'direct' | 'inverse' = rng() < 0.5 ? 'direct' : 'inverse';

  return {
    id: `j02-ce2-table-${seed}`,
    period,
    sens,
    a,
    b,
    produit,
    expression: sens === 'direct' ? `${a} × ${b}` : `${produit} = ${a} × ?`,
    resultatAttendu: sens === 'direct' ? produit : b,
    explication:
      sens === 'direct'
        ? `${a} × ${b} = ${produit}.`
        : `Dans ${produit}, il y a ${b} fois ${a} car ${a} × ${b} = ${produit}.`,
  };
}

export function genererMoteurComparerCe2(
  seed: number,
  period: J02Ce2Period = 'P4',
): J02Ce2MoteurItem {
  const rng = mulberry32(seed + 6000);
  const maxVal = maxForJ02Ce2Period(period);
  const casMental = rng() < 0.5;

  if (casMental) {
    const centA = 2 + Math.floor(rng() * Math.min(40, Math.floor(maxVal / 200) - 2));
    const a = centA * 100 - 2; // ex. 498
    const b = 100 + Math.floor(rng() * 3) * 100 + 3; // ex. 203
    const exact = a + b;
    const odg = centA * 100 + Math.round(b / 100) * 100;
    return {
      id: `j02-ce2-moteur-mental-${seed}`,
      period,
      operation: `${a} + ${b}`,
      ordreDeGrandeur: odg,
      resultatExact: exact,
      modeRecommande: 'calcul_mental',
      explication: `Calcul mental rapide : ${a} est proche de ${centA * 100} (+2), donc ${centA * 100} + ${b - 2} = ${exact} (ordre de grandeur : ${odg}).`,
    };
  }

  const a = 124 + Math.floor(rng() * 250); // 124..373
  const b = 3 + Math.floor(rng() * 7); // 3..9
  const exact = a * b;
  const odg = Math.round(a / 100) * 100 * b;
  return {
    id: `j02-ce2-moteur-pose-${seed}`,
    period,
    operation: `${a} × ${b}`,
    ordreDeGrandeur: odg,
    resultatExact: exact,
    modeRecommande: 'calcul_pose',
    explication: `Multiplication posée recommandée sur papier (${a} × ${b} = ${exact}), contrôlée par l’ordre de grandeur ${odg}.`,
  };
}

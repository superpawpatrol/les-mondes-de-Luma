import {
  type J02StepSpec,
  type ProcedureJ02,
  evaluerStrategieJ02,
  verifierDivisionEuclidienne,
} from './atelierDesComplements.js';

export type J02Ce1Period = 'P1' | 'P2' | 'P3' | 'P4' | 'P5';
export type J02Ce1Atelier = 'complements' | 'forge' | 'moteur';

export interface J02Ce1MoteurItem {
  id: string;
  period: J02Ce1Period;
  enonceAutomate: string;
  operation: string;
  propositionAutomate: number;
  resultatExact: number;
  automateARaison: boolean;
  typeErreur?: 'retenue_oubliee' | 'soustraction_inversee' | 'reste_invalide' | 'division_par_zero';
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

export function maxForJ02Ce1Period(period: J02Ce1Period): number {
  switch (period) {
    case 'P1':
      return 100;
    case 'P2':
      return 200;
    case 'P3':
      return 500;
    case 'P4':
    case 'P5':
      return 1000;
  }
}

export function genererAtelierComplementsCe1(
  seed: number,
  period: J02Ce1Period = 'P2',
): J02StepSpec {
  const rng = mulberry32(seed);
  const maxVal = maxForJ02Ce1Period(period);
  const isSub = rng() < 0.35;

  if (isSub) {
    const a = 32 + Math.floor(rng() * Math.min(60, maxVal - 35));
    const b = 13 + Math.floor(rng() * Math.min(25, a - 15));
    const res = a - b;
    const bDiz = Math.floor(b / 10) * 10;
    const bUni = b % 10;
    return {
      id: `j02-ce1-comp-sub-${seed}`,
      kind: 'soustraction_retrait',
      titre: `Atelier des compléments (${period}) • Retirer ${b} à ${a}`,
      consigne: `Retire ${b} à ${a} par étapes pour calibrer l’automate.`,
      expression: `${a} - ${b}`,
      a,
      b,
      operateur: '-',
      resultatAttendu: res,
      strategiesExemples: [
        {
          label: `${a} - ${bDiz} - ${bUni}`,
          expression: `${a} - ${bDiz} - ${bUni}`,
          procedure: 'retrait_etapes',
          transformations: [`${a} - ${b}`, `${a} - ${bDiz} = ${a - bDiz}`, `${a - bDiz} - ${bUni} = ${res}`],
        },
      ],
      aideIllustree: `Retire d’abord ${bDiz} à ${a}, puis retire ${bUni}.`,
      aideAudio: 'Commence par retirer les dizaines, puis retire les unités restantes.',
      versionAccompagnee: 'Posez la soustraction sur papier ou manipulez des paquets de 10 jetons.',
    };
  }

  const limitA = Math.min(Math.floor(maxVal / 2) - 10, 450);
  const a = 18 + Math.floor(rng() * Math.max(20, limitA));
  const maxBDelta = Math.max(1, Math.min(45, maxVal - a - 14));
  const b = 14 + Math.floor(rng() * maxBDelta);
  const res = a + b;
  const bDiz = Math.floor(b / 10) * 10;
  const bUni = b % 10;
  const comp = (10 - (a % 10)) % 10;

  return {
    id: `j02-ce1-comp-add-${seed}`,
    kind: 'addition_decomposition',
    titre: `Atelier des compléments (${period}) • ${a} + ${b}`,
    consigne: `Calcule ${a} + ${b} en choisissant ta stratégie (décomposition ou compensation).`,
    expression: `${a} + ${b}`,
    a,
    b,
    operateur: '+',
    resultatAttendu: res,
    strategiesExemples: [
      {
        label: `${a} + ${bDiz} + ${bUni}`,
        expression: `${a} + ${bDiz} + ${bUni}`,
        procedure: 'decomposition_additive',
        transformations: [`${a} + ${b}`, `${a} + ${bDiz} + ${bUni}`, `${a + bDiz} + ${bUni}`, `${res}`],
      },
      {
        label: `${a + comp} + ${b - comp}`,
        expression: `${a + comp} + ${b - comp}`,
        procedure: 'compensation',
        transformations: [`${a} + ${b}`, `${a + comp} + ${b - comp}`, `${res}`],
      },
    ],
    aideIllustree: `Tu peux faire ${a} + ${bDiz} puis + ${bUni}, ou compléter ${a} à la dizaine supérieure.`,
    aideAudio: 'Choisis une stratégie : ajoute d’abord les dizaines puis les unités, ou complète à la dizaine suivante.',
    versionAccompagnee: 'Atelier calcul posé sur papier : aligner les colonnes et vérifier la retenue.',
  };
}

export function genererForgeOperationsCe1(
  seed: number,
  period: J02Ce1Period = 'P3',
): J02StepSpec {
  const rng = mulberry32(seed + 1000);
  const tables = [2, 3, 4, 5, 10];
  const a = tables[Math.floor(rng() * tables.length)]!;
  const b = 2 + Math.floor(rng() * 8); // 2..9
  const res = a * b;

  return {
    id: `j02-ce1-forge-${seed}`,
    kind: 'rangees_partage',
    titre: `Forge des opérations (${period}) • ${a} rangées de ${b}`,
    consigne: `Constitue ${a} rangées de ${b} jetons (${a} × ${b}) pour forger la pièce de l’automate.`,
    expression: `${a} × ${b}`,
    a,
    b,
    operateur: 'x',
    resultatAttendu: res,
    strategiesExemples: [
      {
        label: `${a} rangées de ${b}`,
        expression: Array.from({ length: a }, () => String(b)).join(' + '),
        procedure: 'rangees_multiplication' as ProcedureJ02,
        transformations: [`${a} × ${b}`, `${res}`],
      },
    ],
    aideIllustree: `Compte de ${b} en ${b}, ${a} fois. Partage inverse : ${res} ÷ ${a} = ${b} (reste 0).`,
    aideAudio: 'Imagine des rangées identiques de jetons et additionne-les une par une.',
    versionAccompagnee: `Disposez ${a} rangées de ${b} jetons sur la table puis vérifiez le partage en ${a} tas égaux.`,
  };
}

export function genererMoteurVerifierCe1(
  seed: number,
  period: J02Ce1Period = 'P4',
): J02Ce1MoteurItem {
  const rng = mulberry32(seed + 2000);
  const a = 26 + Math.floor(rng() * 40);
  const b = 15 + Math.floor(rng() * 24);
  const exact = a + b;
  const automateARaison = rng() < 0.4;
  const hasCarry = (a % 10) + (b % 10) >= 10;
  const proposition = automateARaison
    ? exact
    : hasCarry
      ? exact - 10
      : exact + 10;

  return {
    id: `j02-ce1-moteur-${seed}`,
    period,
    enonceAutomate: `L’automate affirme que ${a} + ${b} = ${proposition}. A-t-il raison ?`,
    operation: `${a} + ${b}`,
    propositionAutomate: proposition,
    resultatExact: exact,
    automateARaison,
    ...(automateARaison ? {} : { typeErreur: 'retenue_oubliee' as const }),
    explication: automateARaison
      ? `Oui, ${a} + ${b} = ${exact}.`
      : `Non, l’automate a oublié la retenue : ${a} + ${b} = ${exact} (et non ${proposition}).`,
  };
}

export { evaluerStrategieJ02, verifierDivisionEuclidienne };

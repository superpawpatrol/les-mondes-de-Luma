import {
  type J02StepSpec,
  type ProcedureJ02,
  verifierDivisionEuclidienne,
} from './atelierDesComplements.js';

export type J02Cm1Period = 'P1' | 'P2' | 'P3' | 'P4' | 'P5';

export interface J02Cm1LotDivisionItem {
  id: string;
  period: J02Cm1Period;
  dividende: number;
  diviseur: number;
  quotient: number;
  reste: number;
  consigne: string;
  verificationInverse: string;
}

export interface J02Cm1MoteurInverseItem {
  id: string;
  period: J02Cm1Period;
  dividende: number;
  diviseur: number;
  quotientPropose: number;
  restePropose: number;
  automateARaison: boolean;
  typeErreur?: 'reste_superieur_au_diviseur' | 'resultat_inexact';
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

export function maxForJ02Cm1Period(period: J02Cm1Period): number {
  switch (period) {
    case 'P1':
      return 10000;
    case 'P2':
      return 100000;
    case 'P3':
    case 'P4':
    case 'P5':
      return 999999;
  }
}

export function genererAtelierComplementsCm1(
  seed: number,
  period: J02Cm1Period = 'P2',
): J02StepSpec {
  const rng = mulberry32(seed);
  // Distributivité implicite : a pair × 5 = (a × 10) ÷ 2
  const a = (12 + Math.floor(rng() * 80)) * 2; // 24..182 pair
  const b = 5;
  const res = a * b;

  return {
    id: `j02-cm1-comp-${seed}`,
    kind: 'addition_decomposition',
    titre: `Atelier des compléments CM1 (${period}) • ${a} × 5`,
    consigne: `Calcule ${a} × 5 mentalement (par exemple en faisant ${a} × 10 puis ÷ 2).`,
    expression: `${a} × 5`,
    a,
    b,
    operateur: 'x',
    resultatAttendu: res,
    strategiesExemples: [
      {
        label: `(${a} × 10) ÷ 2`,
        expression: `${a * 10} / 2`,
        procedure: 'compensation' as ProcedureJ02,
        transformations: [`${a} × 5`, `${a} × 10 = ${a * 10}`, `${a * 10} ÷ 2 = ${res}`],
      },
    ],
    aideIllustree: `Pour multiplier par 5, multiplie par 10 (${a * 10}) puis prends la moitié (${res}).`,
    aideAudio: 'Astuce : multiplier par cinq revient à multiplier par dix puis prendre la moitié.',
    versionAccompagnee: 'Demandez à l’enfant de verbaliser son calcul mental puis de vérifier sur papier.',
  };
}

export function genererForgeLotsCm1(
  seed: number,
  period: J02Cm1Period = 'P3',
): J02Cm1LotDivisionItem {
  const rng = mulberry32(seed + 7000);
  const diviseur = 3 + Math.floor(rng() * 7); // 3..9 (jamais 0)
  const quotient = 12 + Math.floor(rng() * 85); // 12..96
  const reste = Math.floor(rng() * diviseur); // 0 <= reste < diviseur
  const dividende = diviseur * quotient + reste;

  return {
    id: `j02-cm1-lot-${seed}`,
    period,
    dividende,
    diviseur,
    quotient,
    reste,
    consigne: `Prépare des lots de ${diviseur} pièces avec ${dividende} pièces. Combien de lots complets et combien de pièces restantes ?`,
    verificationInverse: `${diviseur} × ${quotient} + ${reste} = ${dividende} (et ${reste} < ${diviseur})`,
  };
}

export function genererMoteurInverseCm1(
  seed: number,
  period: J02Cm1Period = 'P4',
): J02Cm1MoteurInverseItem {
  const lot = genererForgeLotsCm1(seed + 8000, period);
  const rng = mulberry32(seed + 9000);
  const automateARaison = rng() < 0.45;

  if (automateARaison) {
    return {
      id: `j02-cm1-moteur-${seed}`,
      period,
      dividende: lot.dividende,
      diviseur: lot.diviseur,
      quotientPropose: lot.quotient,
      restePropose: lot.reste,
      automateARaison: true,
      explication: `Oui : ${lot.diviseur} × ${lot.quotient} + ${lot.reste} = ${lot.dividende} et ${lot.reste} < ${lot.diviseur}.`,
    };
  }

  // Erreur fréquente : reste >= diviseur (un lot de moins, reste augmenté du diviseur)
  const qErr = lot.quotient - 1;
  const rErr = lot.reste + lot.diviseur;
  return {
    id: `j02-cm1-moteur-${seed}`,
    period,
    dividende: lot.dividende,
    diviseur: lot.diviseur,
    quotientPropose: qErr,
    restePropose: rErr,
    automateARaison: false,
    typeErreur: 'reste_superieur_au_diviseur',
    explication: `Non : le reste (${rErr}) est supérieur ou égal au diviseur (${lot.diviseur}). On peut former 1 lot de plus : q = ${lot.quotient}, r = ${lot.reste}.`,
  };
}

export { verifierDivisionEuclidienne };

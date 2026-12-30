export type J02Cm2Period = 'P1' | 'P2' | 'P3' | 'P4' | 'P5';

export interface J02Cm2ComplementDecimalItem {
  id: string;
  period: J02Cm2Period;
  a: number;
  complement: number;
  cibleEntiere: number;
  expression: string;
  explication: string;
}

export interface J02Cm2ForgeDecimalItem {
  id: string;
  period: J02Cm2Period;
  a: number;
  b: number;
  operateur: '+' | '-' | 'x';
  resultatExact: number;
  ordreDeGrandeur: number;
  expression: string;
}

export interface J02Cm2MoteurControleItem {
  id: string;
  period: J02Cm2Period;
  operation: string;
  propositionAutomate: number;
  resultatExact: number;
  ordreDeGrandeur: number;
  automateARaison: boolean;
  typeErreur?: 'virgule_mal_placee' | 'retenue_oubliee';
  explicationOrdreDeGrandeur: string;
}

export interface J02Passerelle6eItem {
  id: string;
  horsBilan: true;
  exempleGuide: string;
  problemeInedit: string;
  resultatExact: number;
  ordreDeGrandeur: number;
  proceduresValides: Array<'calcul_mental' | 'calcul_pose' | 'ordre_de_grandeur' | 'operation_inverse'>;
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

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function genererAtelierComplementsCm2(
  seed: number,
  period: J02Cm2Period = 'P2',
): J02Cm2ComplementDecimalItem {
  const rng = mulberry32(seed);
  const entier = 1 + Math.floor(rng() * 19); // 1..19
  const centiemes = 5 + Math.floor(rng() * 90); // 5..94
  const a = round2(entier + centiemes / 100);
  const cibleEntiere = entier + 1;
  const complement = round2((100 - centiemes) / 100);

  return {
    id: `j02-cm2-comp-${seed}`,
    period,
    a,
    complement,
    cibleEntiere,
    expression: `${a.toFixed(2).replace('.', ',')} + ? = ${cibleEntiere}`,
    explication: `De ${a.toFixed(2).replace('.', ',')} à ${cibleEntiere}, il manque ${complement.toFixed(2).replace('.', ',')} (${centiemes} + ${100 - centiemes} = 100 centièmes = 1 unité).`,
  };
}

export function genererForgeDecimauxCm2(
  seed: number,
  period: J02Cm2Period = 'P3',
): J02Cm2ForgeDecimalItem {
  const rng = mulberry32(seed + 10000);
  const mode = Math.floor(rng() * 3);

  if (mode === 0) {
    const a = round2(12 + Math.floor(rng() * 85) + Math.floor(rng() * 95) / 100);
    const b = round2(5 + Math.floor(rng() * 40) + Math.floor(rng() * 95) / 100);
    const res = round2(a + b);
    const odg = Math.round(a) + Math.round(b);
    return {
      id: `j02-cm2-forge-add-${seed}`,
      period,
      a,
      b,
      operateur: '+',
      resultatExact: res,
      ordreDeGrandeur: odg,
      expression: `${a.toFixed(2).replace('.', ',')} + ${b.toFixed(2).replace('.', ',')}`,
    };
  }

  if (mode === 1) {
    const a = round2(45 + Math.floor(rng() * 50) + Math.floor(rng() * 95) / 100);
    const b = round2(10 + Math.floor(rng() * 30) + Math.floor(rng() * 95) / 100);
    const res = round2(a - b);
    const odg = Math.round(a) - Math.round(b);
    return {
      id: `j02-cm2-forge-sub-${seed}`,
      period,
      a,
      b,
      operateur: '-',
      resultatExact: res,
      ordreDeGrandeur: odg,
      expression: `${a.toFixed(2).replace('.', ',')} - ${b.toFixed(2).replace('.', ',')}`,
    };
  }

  const a = round2(3 + Math.floor(rng() * 25) + Math.floor(rng() * 9) / 10);
  const b = 2 + Math.floor(rng() * 8); // entier 2..9
  const res = round2(a * b);
  const odg = Math.round(a) * b;
  return {
    id: `j02-cm2-forge-mul-${seed}`,
    period,
    a,
    b,
    operateur: 'x',
    resultatExact: res,
    ordreDeGrandeur: odg,
    expression: `${a.toFixed(1).replace('.', ',')} × ${b}`,
  };
}

export function genererMoteurControleCm2(
  seed: number,
  period: J02Cm2Period = 'P4',
): J02Cm2MoteurControleItem {
  const item = genererForgeDecimauxCm2(seed + 11000, period);
  const rng = mulberry32(seed + 12000);
  const automateARaison = rng() < 0.45;

  if (automateARaison) {
    return {
      id: `j02-cm2-moteur-${seed}`,
      period,
      operation: item.expression,
      propositionAutomate: item.resultatExact,
      resultatExact: item.resultatExact,
      ordreDeGrandeur: item.ordreDeGrandeur,
      automateARaison: true,
      explicationOrdreDeGrandeur: `Résultat cohérent avec l’ordre de grandeur (~${item.ordreDeGrandeur}) : ${item.expression} = ${item.resultatExact}.`,
    };
  }

  // Erreur typique : virgule décalée d'un rang (×10)
  const propErr = round2(item.resultatExact * 10);
  return {
    id: `j02-cm2-moteur-${seed}`,
    period,
    operation: item.expression,
    propositionAutomate: propErr,
    resultatExact: item.resultatExact,
    ordreDeGrandeur: item.ordreDeGrandeur,
    automateARaison: false,
    typeErreur: 'virgule_mal_placee',
    explicationOrdreDeGrandeur: `Impossible ! L’ordre de grandeur est environ ${item.ordreDeGrandeur}, donc ${propErr} est 10 fois trop grand (virgule mal placée). Le résultat exact est ${item.resultatExact}.`,
  };
}

export function buildJ02Passerelle6e(seed = 602): J02Passerelle6eItem {
  const rng = mulberry32(seed);
  const prixPiece = round2(4 + Math.floor(rng() * 8) + 0.25 * (1 + Math.floor(rng() * 3)));
  const quantite = 4;
  const remise = 1.5;
  const total = round2(prixPiece * quantite - remise);
  const odg = Math.round(prixPiece) * quantite - 2;

  return {
    id: `j02-passerelle-6e-${seed}`,
    horsBilan: true,
    exempleGuide:
      'Exemple guidé : pour 4 engrenages à 3,50 € avec 1,00 € de remise, on estime 4 × 3,50 = 14,00 € puis 14,00 - 1,00 = 13,00 €.',
    problemeInedit: `Un automate nécessite ${quantite} capteurs à ${prixPiece.toFixed(2).replace('.', ',')} € pièce, avec une remise de 1,50 €. Choisis ta procédure (mental, posé ou estimation) et calcule le coût exact.`,
    resultatExact: total,
    ordreDeGrandeur: odg,
    proceduresValides: ['calcul_mental', 'calcul_pose', 'ordre_de_grandeur', 'operation_inverse'],
  };
}

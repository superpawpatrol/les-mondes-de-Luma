export type J03CpPeriod = 'P1' | 'P2' | 'P3' | 'P4' | 'P5';

export interface J03CpPartageItem {
  atelier: 'table_partages';
  period: J03CpPeriod;
  seed: number;
  consigne: string;
  /** Nombre total de biscuits entiers à distribuer (sans notation fractionnaire). */
  totalBiscuits: number;
  /** Nombre de personnages (2 en P1-P3, 2 ou 4 en P4-P5). */
  nbPersonnages: number;
  partAttendueParPersonnage: number;
  aideAudio: string;
}

export interface J03CpRubanItem {
  atelier: 'ruban_mesure';
  period: J03CpPeriod;
  seed: number;
  consigne: string;
  longueurA: number;
  longueurB: number;
  relationAttendue: 'plus_long' | 'plus_court' | 'meme_longueur';
  aideAudio: string;
}

export interface J03CpEvaluationPartage {
  exact: boolean;
  erreur?: 'partage_inequitable' | 'total_incorrect';
  message: string;
}

function nextSeed(seed: number): number {
  return (Math.imul(seed, 1664525) + 1013904223) >>> 0;
}

export function maxBiscuitsPourPeriodeCp(period: J03CpPeriod): number {
  switch (period) {
    case 'P1':
    case 'P2':
      return 10;
    case 'P3':
    case 'P4':
      return 16;
    case 'P5':
      return 20;
  }
}

export function buildJ03CpMission(): J03CpPartageItem {
  return {
    atelier: 'table_partages',
    period: 'P3',
    seed: 1,
    consigne: 'Distribue équitablement 8 biscuits entiers aux 2 personnages. Chaque personnage doit avoir exactement le même nombre de biscuits.',
    totalBiscuits: 8,
    nbPersonnages: 2,
    partAttendueParPersonnage: 4,
    aideAudio: 'Donne un biscuit à chacun à tour de rôle jusqu’à ce qu’il n’en reste plus, puis vérifie qu’ils en ont autant.',
  };
}

export function evaluerPartageCp(
  distribution: number[],
  totalBiscuits: number,
  nbPersonnages: number,
): J03CpEvaluationPartage {
  if (distribution.length !== nbPersonnages || distribution.some((n) => !Number.isInteger(n) || n < 0)) {
    return { exact: false, erreur: 'total_incorrect', message: 'Vérifie que chaque personnage a bien un nombre entier de biscuits.' };
  }
  const somme = distribution.reduce((a, b) => a + b, 0);
  if (somme !== totalBiscuits) {
    return {
      exact: false,
      erreur: 'total_incorrect',
      message: `Tu as distribué ${somme} biscuit(s) au lieu de ${totalBiscuits}. Distribue tous les biscuits.`,
    };
  }
  const attendu = Math.trunc(totalBiscuits / nbPersonnages);
  if (distribution.some((n) => n !== attendu)) {
    return {
      exact: false,
      erreur: 'partage_inequitable',
      message: 'Le partage n’est pas équitable : un personnage a plus de biscuits que l’autre. Recommence en donnant un par un.',
    };
  }
  return {
    exact: true,
    message: `Bravo ! Chaque personnage a exactement ${attendu} biscuits : le partage est équitable.`,
  };
}

export function genererTablePartagesCp(seed: number, period: J03CpPeriod): J03CpPartageItem {
  const s1 = nextSeed(seed);
  const s2 = nextSeed(s1);
  const maxTotal = maxBiscuitsPourPeriodeCp(period);
  const nbPersonnages = (period === 'P4' || period === 'P5') && (s1 & 1) === 1 ? 4 : 2;
  const maxParPers = Math.max(2, Math.trunc(maxTotal / nbPersonnages));
  const part = (s2 % (maxParPers - 1)) + 2;
  const totalBiscuits = part * nbPersonnages;

  return {
    atelier: 'table_partages',
    period,
    seed,
    consigne: `Distribue équitablement ${totalBiscuits} biscuits entiers à ${nbPersonnages} personnages.`,
    totalBiscuits,
    nbPersonnages,
    partAttendueParPersonnage: part,
    aideAudio: 'Distribue les biscuits un par un à chaque personnage et vérifie que tous ont le même nombre.',
  };
}

export function genererRubanComparaisonCp(seed: number, period: J03CpPeriod): J03CpRubanItem {
  const s1 = nextSeed(seed);
  const s2 = nextSeed(s1);
  const longueurA = (s1 % 8) + 3;
  const delta = (s2 % 3) - 1; // -1, 0, +1
  const longueurB = Math.max(2, longueurA + delta * 2);
  const relationAttendue =
    longueurA > longueurB ? 'plus_long' : longueurA < longueurB ? 'plus_court' : 'meme_longueur';

  return {
    atelier: 'ruban_mesure',
    period,
    seed,
    consigne: 'Superpose les deux rubans de pâte. Le ruban du haut est-il plus long, plus court ou de même longueur que celui du bas ?',
    longueurA,
    longueurB,
    relationAttendue,
    aideAudio: 'Aligne bien le début des deux rubans puis observe lequel dépasse, ou s’ils s’arrêtent exactement au même endroit.',
  };
}

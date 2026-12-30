import {
  type FractionExacte,
  fractionsEgales,
} from './tableDesPartages.js';

export type J03Ce2Period = 'P1' | 'P2' | 'P3' | 'P4' | 'P5';

export interface J03Ce2RubanGraduationItem {
  atelier: 'ruban_mesure';
  period: J03Ce2Period;
  seed: number;
  consigne: string;
  uniteRef: number;
  /** Nombre d'intervalles égaux par unité sur la graduation (dénominateur). */
  subdivisionsParUnite: number;
  /** Fraction exacte à mesurer ou placer sur la demi-droite graduée (≤ 1 en CE2). */
  cible: FractionExacte;
  /** Index exact de la graduation attendue (en partant de 0 = 0/den). */
  positionAttendue: number;
  aideAudio: string;
}

export interface J03Ce2EquivalenceItem {
  atelier: 'livre_equivalences';
  period: J03Ce2Period;
  seed: number;
  consigne: string;
  uniteRef: number;
  bandeA: FractionExacte;
  bandeB: FractionExacte;
  relationAttendue: 'egales' | 'A_plus_grande' | 'B_plus_grande';
  aideAudio: string;
}

export interface J03Ce2EvalGraduation {
  exact: boolean;
  erreur?: 'comptage_traits_au_lieu_intervalles' | 'position_incorrecte';
  message: string;
}

function nextSeed(seed: number): number {
  return (Math.imul(seed, 1664525) + 1013904223) >>> 0;
}

export function denominateursPourPeriodeCe2(period: J03Ce2Period): number[] {
  switch (period) {
    case 'P1':
    case 'P2':
      return [2, 4, 8];
    case 'P3':
      return [2, 3, 4, 6, 8];
    case 'P4':
    case 'P5':
      return [2, 3, 4, 5, 6, 8, 10];
  }
}

export function genererRubanGraduationCe2(seed: number, period: J03Ce2Period): J03Ce2RubanGraduationItem {
  const s1 = nextSeed(seed);
  const s2 = nextSeed(s1);
  const dens = denominateursPourPeriodeCe2(period);
  const den = dens[s1 % dens.length]!;
  const num = (s2 % den) + 1;
  const cible: FractionExacte = { num, den };

  return {
    atelier: 'ruban_mesure',
    period,
    seed,
    consigne: `L’unité de référence est partagée en ${den} intervalles égaux. Mesure le ruban avec la bande fractionnée et place ${num}/${den} sur la graduation.`,
    uniteRef: 120,
    subdivisionsParUnite: den,
    cible,
    positionAttendue: num,
    aideAudio: 'Compte les intervalles égaux à partir de zéro, pas les traits. Chaque intervalle vaut une part de l’unité.',
  };
}

export function evaluerPlacementGraduationCe2(
  positionChoisie: number,
  item: J03Ce2RubanGraduationItem,
): J03Ce2EvalGraduation {
  if (positionChoisie === item.positionAttendue) {
    return {
      exact: true,
      message: `Bravo ! ${item.cible.num}/${item.cible.den} est bien placé après ${item.positionAttendue} intervalle(s) égaux.`,
    };
  }
  if (positionChoisie === item.positionAttendue - 1 && item.positionAttendue > 1) {
    return {
      exact: false,
      erreur: 'comptage_traits_au_lieu_intervalles',
      message: 'Attention : tu as peut-être compté le trait du zéro comme un intervalle. Compte bien les espaces entre les traits.',
    };
  }
  return {
    exact: false,
    erreur: 'position_incorrecte',
    message: `Position ${positionChoisie}/${item.subdivisionsParUnite} incorrecte. Reporte la bande-unité depuis zéro.`,
  };
}

export function genererEquivalenceSuperpositionCe2(seed: number, period: J03Ce2Period): J03Ce2EquivalenceItem {
  const s1 = nextSeed(seed);
  const paires: Array<[FractionExacte, FractionExacte]> = [
    [{ num: 1, den: 2 }, { num: 2, den: 4 }],
    [{ num: 1, den: 2 }, { num: 4, den: 8 }],
    [{ num: 3, den: 4 }, { num: 6, den: 8 }],
    [{ num: 2, den: 3 }, { num: 4, den: 6 }],
    [{ num: 1, den: 2 }, { num: 3, den: 4 }],
    [{ num: 2, den: 4 }, { num: 3, den: 8 }],
  ];
  const [bandeA, bandeB] = paires[s1 % paires.length]!;
  const diff = bandeA.num * bandeB.den - bandeB.num * bandeA.den;
  const relationAttendue =
    fractionsEgales(bandeA, bandeB) ? 'egales' : diff > 0 ? 'A_plus_grande' : 'B_plus_grande';

  return {
    atelier: 'livre_equivalences',
    period,
    seed,
    consigne: `Superpose les deux bandes de même unité de référence : ${bandeA.num}/${bandeA.den} et ${bandeB.num}/${bandeB.den}. Sont-elles égales ou laquelle est la plus grande ?`,
    uniteRef: 120,
    bandeA,
    bandeB,
    relationAttendue,
    aideAudio: 'Les deux bandes viennent de la même unité. Superpose-les à partir de zéro pour comparer leurs longueurs.',
  };
}

import { createSeededRng } from './ce1Parcours.js';
import { formatFrSpace } from './ce2Parcours.js';
import type { DecompositionMode, EvaluationResult } from './unCoffreDixSacs.js';

export type Cm1Period = 'P1' | 'P2_P3' | 'P4_P5';

export interface CargoCm1 {
  centainesMille: number; // 100 000
  dizainesMille: number;  // 10 000
  milliers: number;       // 1 000
  centaines: number;      // 100
  dizaines: number;       // 10
  unites: number;         // 1
}

export interface Cm1EcritureItem {
  id: string;
  periode: Cm1Period;
  atelier: 'phare_des_ecritures';
  variante: 'zero_intercale_6c' | 'classes_trois_chiffres' | 'nombre_de_milliers';
  nombre: number;
  consigne: string;
  exempleGuide: string;
  reponseAttendue: number;
  erreurFrequente: { valeur: number; explication: string };
}

export interface Cm1RiviereItem {
  id: string;
  periode: Cm1Period;
  atelier: 'riviere_graduee';
  variante: 'comparer' | 'ranger' | 'encadrer_millier';
  consigne: string;
  exempleGuide: string;
  nombres: number[];
  reponseAttendue: '<' | '>' | '=' | number[] | [number, number];
  erreurFrequente: string;
}

export function maxForCm1Period(periode: Cm1Period): number {
  if (periode === 'P1') return 99999;
  if (periode === 'P2_P3') return 500000;
  return 999999;
}

export function cargoCm1Value(c: CargoCm1): number {
  return (
    c.centainesMille * 100000 +
    c.dizainesMille * 10000 +
    c.milliers * 1000 +
    c.centaines * 100 +
    c.dizaines * 10 +
    c.unites
  );
}

export function toCanonicalCm1(n: number): CargoCm1 {
  const safe = Math.max(0, Math.floor(n));
  return {
    centainesMille: Math.floor(safe / 100000),
    dizainesMille: Math.floor((safe % 100000) / 10000),
    milliers: Math.floor((safe % 10000) / 1000),
    centaines: Math.floor((safe % 1000) / 100),
    dizaines: Math.floor((safe % 100) / 10),
    unites: safe % 10,
  };
}

export function isCanonicalCm1(c: CargoCm1): boolean {
  return (
    c.centainesMille >= 0 &&
    c.dizainesMille >= 0 &&
    c.dizainesMille < 10 &&
    c.milliers >= 0 &&
    c.milliers < 10 &&
    c.centaines >= 0 &&
    c.centaines < 10 &&
    c.dizaines >= 0 &&
    c.dizaines < 10 &&
    c.unites >= 0 &&
    c.unites < 10
  );
}

export function evaluerCargaisonCm1(
  cargo: CargoCm1,
  cible: number,
  mode: DecompositionMode
): EvaluationResult {
  const valeurTotale = cargoCm1Value(cargo);
  if (valeurTotale !== cible) {
    const res: EvaluationResult = {
      valide: false,
      valeurTotale,
      code: 'valeur_incorrecte',
      message: `Ta cargaison vaut ${formatFrSpace(valeurTotale)}, mais le phare attend ${formatFrSpace(cible)}.`,
    };
    if (cible === 405070) {
      res.indice = 'Dans 405 070, la classe des milliers vaut 405 et la classe des unités simples vaut 070.';
    }
    return res;
  }

  if (mode === 'libre') {
    return {
      valide: true,
      valeurTotale,
      code: 'ok_libre',
      message: `Bravo ! Ta décomposition libre vaut bien ${formatFrSpace(cible)}.`,
    };
  }

  if (!isCanonicalCm1(cargo)) {
    const canon = toCanonicalCm1(cible);
    return {
      valide: false,
      valeurTotale,
      code: 'regroupement_requis',
      message: `La valeur est bien ${formatFrSpace(cible)}, mais en écriture canonique chaque rang doit être inférieur à 10.`,
      indice: `Canonique : ${canon.centainesMille} cm, ${canon.dizainesMille} dm, ${canon.milliers} m, ${canon.centaines} c, ${canon.dizaines} d, ${canon.unites} u.`,
    };
  }

  return {
    valide: true,
    valeurTotale,
    code: 'ok_canonique',
    message: `Parfait ! Écriture canonique validée pour ${formatFrSpace(cible)}.`,
  };
}

export function genererItemCm1PhareEcritures(seed: number, periode: Cm1Period = 'P4_P5'): Cm1EcritureItem {
  const rng = createSeededRng(seed);
  const max = maxForCm1Period(periode);
  const pick = Math.floor(rng() * 3);

  if (pick === 0 && periode !== 'P1') {
    const cm = 1 + Math.floor(rng() * Math.min(9, Math.floor(max / 100000)));
    const m = 1 + Math.floor(rng() * 9);
    const d = 1 + Math.floor(rng() * 9);
    const nombre = Math.min(max, cm * 100000 + m * 1000 + d * 10);
    return {
      id: `cm1-phare-zero-${seed}`,
      periode,
      atelier: 'phare_des_ecritures',
      variante: 'zero_intercale_6c',
      nombre,
      consigne: `Écris en chiffres : ${cm * 100 + m} milliers et ${d * 10} unités.`,
      exempleGuide: 'Exemple : 405 milliers et 70 unités s’écrit 405 070 (classe des milliers + classe des unités simples).',
      reponseAttendue: nombre,
      erreurFrequente: {
        valeur: Number(`${cm * 100 + m}${d * 10}`),
        explication: `La classe des unités simples comporte toujours 3 chiffres : 070 et non 70, donc ${formatFrSpace(nombre)}.`,
      },
    };
  }

  if (pick === 1) {
    const nombre = 10000 + Math.floor(rng() * Math.max(1, max - 10000));
    const nbMilliers = Math.floor(nombre / 1000);
    const chiffreMilliers = Math.floor((nombre % 10000) / 1000);
    return {
      id: `cm1-phare-mil-${seed}`,
      periode,
      atelier: 'phare_des_ecritures',
      variante: 'nombre_de_milliers',
      nombre,
      consigne: `Dans ${formatFrSpace(nombre)}, quel est le nombre total de milliers ?`,
      exempleGuide: 'Exemple : dans 405 070, le chiffre des milliers est 5, mais le nombre de milliers est 405.',
      reponseAttendue: nbMilliers,
      erreurFrequente: {
        valeur: chiffreMilliers,
        explication: `${chiffreMilliers} est seulement le chiffre des milliers ; la classe des milliers entière vaut ${nbMilliers}.`,
      },
    };
  }

  const nombre = Math.floor(rng() * (max + 1));
  return {
    id: `cm1-phare-cls-${seed}`,
    periode,
    atelier: 'phare_des_ecritures',
    variante: 'classes_trois_chiffres',
    nombre,
    consigne: `Écris ${formatFrSpace(nombre)} en respectant le regroupement par classes de 3 chiffres.`,
    exempleGuide: 'Exemple : 405 070, 999 999.',
    reponseAttendue: nombre,
    erreurFrequente: {
      valeur: Math.max(0, nombre - 1000),
      explication: `Sépare les milliers des unités simples par un espace : ${formatFrSpace(nombre)}.`,
    },
  };
}

export function genererItemCm1RiviereGraduee(seed: number, periode: Cm1Period = 'P4_P5'): Cm1RiviereItem {
  const rng = createSeededRng(seed);
  const max = maxForCm1Period(periode);
  const pick = Math.floor(rng() * 3);

  if (pick === 0) {
    const a = Math.floor(rng() * (max + 1));
    const b = Math.floor(rng() * (max + 1));
    const signe: '<' | '>' | '=' = a < b ? '<' : a > b ? '>' : '=';
    return {
      id: `cm1-riviere-cmp-${seed}`,
      periode,
      atelier: 'riviere_graduee',
      variante: 'comparer',
      consigne: `Compare ${formatFrSpace(a)} et ${formatFrSpace(b)}.`,
      exempleGuide: 'Exemple : 99 999 < 100 000 ; 405 070 < 405 700.',
      nombres: [a, b],
      reponseAttendue: signe,
      erreurFrequente: 'Compare d’abord le nombre de chiffres, puis la classe des milliers avant celle des unités simples.',
    };
  }

  if (pick === 1) {
    const set = new Set<number>();
    while (set.size < 4) {
      set.add(Math.floor(rng() * (max + 1)));
    }
    const nombres = Array.from(set);
    const tries = [...nombres].sort((x, y) => x - y);
    return {
      id: `cm1-riviere-rng-${seed}`,
      periode,
      atelier: 'riviere_graduee',
      variante: 'ranger',
      consigne: `Range ces 4 nombres dans l’ordre croissant : ${nombres.map(formatFrSpace).join(', ')}.`,
      exempleGuide: 'Exemple : 45 070 < 405 007 < 405 070 < 450 070.',
      nombres,
      reponseAttendue: tries,
      erreurFrequente: 'Aligne mentalement les classes des milliers.',
    };
  }

  const nombre = 1000 + Math.floor(rng() * Math.max(1, max - 2000));
  const inf = Math.floor(nombre / 1000) * 1000;
  const sup = inf + 1000;
  return {
    id: `cm1-riviere-enc-${seed}`,
    periode,
    atelier: 'riviere_graduee',
    variante: 'encadrer_millier',
    consigne: `Encadre ${formatFrSpace(nombre)} entre deux milliers consécutifs.`,
    exempleGuide: 'Exemple : 405 000 < 405 070 < 406 000.',
    nombres: [nombre],
    reponseAttendue: [inf, sup],
    erreurFrequente: 'Garde le nombre entier de milliers pour la borne inférieure, puis ajoute 1 000 pour la borne supérieure.',
  };
}

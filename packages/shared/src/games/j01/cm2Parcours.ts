import { createSeededRng } from './ce1Parcours.js';
import { formatFrSpace } from './ce2Parcours.js';
import type { DecompositionMode, EvaluationResult } from './unCoffreDixSacs.js';

export type Cm2Period = 'P1' | 'P2_P3' | 'P4_P5';

export interface ClassesCm2 {
  millions: number;       // × 1 000 000
  milliers: number;       // × 1 000
  unitesSimples: number;  // × 1
}

export interface Cm2EcritureItem {
  id: string;
  periode: Cm2Period;
  atelier: 'phare_des_ecritures';
  variante: 'zero_intercale_9c' | 'classes_millions' | 'nombre_de_millions';
  nombre: number;
  consigne: string;
  exempleGuide: string;
  reponseAttendue: number;
  erreurFrequente: { valeur: number; explication: string };
}

export interface Cm2PortItem {
  id: string;
  periode: Cm2Period;
  atelier: 'riviere_graduee';
  variante: 'comparer_ports' | 'ranger_ports' | 'encadrer_million';
  consigne: string;
  exempleGuide: string;
  nombres: number[];
  reponseAttendue: '<' | '>' | '=' | number[] | [number, number];
  erreurFrequente: string;
}

export interface Passerelle6eItem {
  id: string;
  horsBilan: true;
  exempleGuide: string;
  consigne: string;
  reponseAttendue: number;
}

export function maxForCm2Period(periode: Cm2Period): number {
  if (periode === 'P1') return 9999999;
  if (periode === 'P2_P3') return 99999999;
  return 999999999;
}

export function classesCm2Value(c: ClassesCm2): number {
  return c.millions * 1000000 + c.milliers * 1000 + c.unitesSimples;
}

export function toCanonicalCm2(n: number): ClassesCm2 {
  const safe = Math.max(0, Math.floor(n));
  return {
    millions: Math.floor(safe / 1000000),
    milliers: Math.floor((safe % 1000000) / 1000),
    unitesSimples: safe % 1000,
  };
}

export function isCanonicalCm2(c: ClassesCm2): boolean {
  return (
    c.millions >= 0 &&
    c.milliers >= 0 &&
    c.milliers < 1000 &&
    c.unitesSimples >= 0 &&
    c.unitesSimples < 1000
  );
}

export function evaluerClassesCm2(
  classes: ClassesCm2,
  cible: number,
  mode: DecompositionMode
): EvaluationResult {
  const valeurTotale = classesCm2Value(classes);
  if (valeurTotale !== cible) {
    const res: EvaluationResult = {
      valide: false,
      valeurTotale,
      code: 'valeur_incorrecte',
      message: `Ta cargaison vaut ${formatFrSpace(valeurTotale)}, mais le port attend ${formatFrSpace(cible)}.`,
    };
    if (cible >= 1000000) {
      res.indice = 'Sépare bien les trois classes : millions, milliers et unités simples (3 chiffres par classe).';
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

  if (!isCanonicalCm2(classes)) {
    const canon = toCanonicalCm2(cible);
    return {
      valide: false,
      valeurTotale,
      code: 'regroupement_requis',
      message: `La valeur est bien ${formatFrSpace(cible)}, mais en écriture canonique chaque classe doit être inférieure à 1 000 (1 000 milliers = 1 million).`,
      indice: `Canonique : ${canon.millions} million(s), ${canon.milliers} millier(s), ${canon.unitesSimples} unité(s).`,
    };
  }

  return {
    valide: true,
    valeurTotale,
    code: 'ok_canonique',
    message: `Parfait ! Écriture canonique validée pour ${formatFrSpace(cible)}.`,
  };
}

export function genererItemCm2PhareEcritures(seed: number, periode: Cm2Period = 'P4_P5'): Cm2EcritureItem {
  const rng = createSeededRng(seed);
  const max = maxForCm2Period(periode);
  const pick = Math.floor(rng() * 3);

  if (pick === 0) {
    const maxM = Math.max(1, Math.min(999, Math.floor(max / 1000000)));
    const mil = 1 + Math.floor(rng() * maxM);
    const k = 1 + Math.floor(rng() * 99);
    const u = 1 + Math.floor(rng() * 9);
    const nombre = Math.min(max, mil * 1000000 + k * 1000 + u);
    return {
      id: `cm2-phare-zero-${seed}`,
      periode,
      atelier: 'phare_des_ecritures',
      variante: 'zero_intercale_9c',
      nombre,
      consigne: `Écris en chiffres : ${mil} million(s), ${k} millier(s) et ${u} unité(s).`,
      exempleGuide: 'Exemple : 12 millions, 40 milliers et 5 unités s’écrit 12 040 005.',
      reponseAttendue: nombre,
      erreurFrequente: {
        valeur: Number(`${mil}${k}${u}`),
        explication: `Chaque classe après les millions doit contenir exactement 3 chiffres : ${formatFrSpace(nombre)}.`,
      },
    };
  }

  if (pick === 1) {
    const nombre = 1000000 + Math.floor(rng() * Math.max(1, max - 1000000));
    const nbMillions = Math.floor(nombre / 1000000);
    const chiffreMillions = Math.floor((nombre % 10000000) / 1000000);
    return {
      id: `cm2-phare-mil-${seed}`,
      periode,
      atelier: 'phare_des_ecritures',
      variante: 'nombre_de_millions',
      nombre,
      consigne: `Dans ${formatFrSpace(nombre)}, quel est le nombre total de millions ?`,
      exempleGuide: 'Exemple : dans 124 500 000, le chiffre des millions est 4, mais le nombre de millions est 124.',
      reponseAttendue: nbMillions,
      erreurFrequente: {
        valeur: chiffreMillions,
        explication: `${chiffreMillions} est seulement le chiffre des unités de millions ; la classe des millions vaut ${nbMillions}.`,
      },
    };
  }

  const nombre = Math.floor(rng() * (max + 1));
  return {
    id: `cm2-phare-cls-${seed}`,
    periode,
    atelier: 'phare_des_ecritures',
    variante: 'classes_millions',
    nombre,
    consigne: `Écris ${formatFrSpace(nombre)} en regroupant par classes de 3 chiffres.`,
    exempleGuide: 'Exemple : 12 040 005, 999 999 999.',
    reponseAttendue: nombre,
    erreurFrequente: {
      valeur: Math.max(0, nombre - 1000000),
      explication: `Sépare les millions, les milliers et les unités simples par un espace : ${formatFrSpace(nombre)}.`,
    },
  };
}

export function genererItemCm2RiviereGraduee(seed: number, periode: Cm2Period = 'P4_P5'): Cm2PortItem {
  const rng = createSeededRng(seed);
  const max = maxForCm2Period(periode);
  const pick = Math.floor(rng() * 3);

  if (pick === 0) {
    const a = Math.floor(rng() * (max + 1));
    const b = Math.floor(rng() * (max + 1));
    const signe: '<' | '>' | '=' = a < b ? '<' : a > b ? '>' : '=';
    return {
      id: `cm2-ports-cmp-${seed}`,
      periode,
      atelier: 'riviere_graduee',
      variante: 'comparer_ports',
      consigne: `Compare la population fictive de Port-Luma (${formatFrSpace(a)}) et Port-Corail (${formatFrSpace(b)}).`,
      exempleGuide: 'Exemple : 9 850 000 < 12 040 005 car 12 millions est supérieur à 9 millions.',
      nombres: [a, b],
      reponseAttendue: signe,
      erreurFrequente: 'Compare d’abord le nombre de chiffres, puis la classe des millions.',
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
      id: `cm2-ports-rng-${seed}`,
      periode,
      atelier: 'riviere_graduee',
      variante: 'ranger_ports',
      consigne: `Range les populations fictives de ces 4 ports dans l’ordre croissant : ${nombres.map(formatFrSpace).join(', ')}.`,
      exempleGuide: 'Exemple : 850 000 < 4 050 000 < 12 040 005 < 120 000 000.',
      nombres,
      reponseAttendue: tries,
      erreurFrequente: 'Repère d’abord la classe des millions pour chaque port.',
    };
  }

  const nombre = 1000000 + Math.floor(rng() * Math.max(1, max - 2000000));
  const inf = Math.floor(nombre / 1000000) * 1000000;
  const sup = inf + 1000000;
  return {
    id: `cm2-ports-enc-${seed}`,
    periode,
    atelier: 'riviere_graduee',
    variante: 'encadrer_million',
    consigne: `Encadre ${formatFrSpace(nombre)} entre deux millions consécutifs.`,
    exempleGuide: 'Exemple : 12 000 000 < 12 040 005 < 13 000 000.',
    nombres: [nombre],
    reponseAttendue: [inf, sup],
    erreurFrequente: 'Garde le nombre entier de millions pour la borne inférieure, puis ajoute 1 000 000.',
  };
}

export function buildPasserelle6eMilliard(): Passerelle6eItem {
  return {
    id: 'j01-passerelle-cm2-6e-milliard',
    horsBilan: true,
    exempleGuide: '1 000 millions forment 1 milliard : 1 000 000 000 (10 chiffres).',
    consigne: 'Passerelle 6e (facultative, hors bilan) : écris en chiffres « 1 milliard ».',
    reponseAttendue: 1000000000,
  };
}

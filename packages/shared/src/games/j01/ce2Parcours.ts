import { createSeededRng } from './ce1Parcours.js';
import type { DecompositionMode, EvaluationResult } from './unCoffreDixSacs.js';

export type Ce2Period = 'P1' | 'P2_P3' | 'P4_P5';

export interface CargoCe2 {
  caisses: number; // 1 000
  coffres: number; // 100
  sacs: number;    // 10
  cristaux: number; // 1
}

export interface Ce2EcritureItem {
  id: string;
  periode: Ce2Period;
  atelier: 'phare_des_ecritures';
  variante: 'zero_intercale' | 'espace_milliers' | 'chiffre_vs_nombre_centaines';
  nombre: number;
  consigne: string;
  exempleGuide: string;
  reponseAttendue: number;
  erreurFrequente: { valeur: number; explication: string };
}

export interface Ce2RiviereItem {
  id: string;
  periode: Ce2Period;
  atelier: 'riviere_graduee';
  variante: 'comparer' | 'ranger' | 'graduer';
  consigne: string;
  exempleGuide: string;
  nombres: number[];
  debut?: number;
  fin?: number;
  pas?: number;
  cible?: number;
  reponseAttendue: '<' | '>' | '=' | number[] | number;
  erreurFrequente: string;
}

export function maxForCe2Period(periode: Ce2Period): number {
  if (periode === 'P1') return 1500;
  if (periode === 'P2_P3') return 5000;
  return 10000;
}

export function cargoCe2Value(cargo: CargoCe2): number {
  return cargo.caisses * 1000 + cargo.coffres * 100 + cargo.sacs * 10 + cargo.cristaux;
}

export function toCanonicalCe2(n: number): CargoCe2 {
  const safe = Math.max(0, Math.floor(n));
  const caisses = Math.floor(safe / 1000);
  const r1 = safe % 1000;
  const coffres = Math.floor(r1 / 100);
  const r2 = r1 % 100;
  const sacs = Math.floor(r2 / 10);
  const cristaux = r2 % 10;
  return { caisses, coffres, sacs, cristaux };
}

export function isCanonicalCe2(cargo: CargoCe2): boolean {
  return (
    cargo.caisses >= 0 &&
    cargo.coffres >= 0 &&
    cargo.coffres < 10 &&
    cargo.sacs >= 0 &&
    cargo.sacs < 10 &&
    cargo.cristaux >= 0 &&
    cargo.cristaux < 10
  );
}

export function regrouperCoffresEnCaisse(cargo: CargoCe2): CargoCe2 {
  if (cargo.coffres < 10) return { ...cargo };
  return { ...cargo, caisses: cargo.caisses + 1, coffres: cargo.coffres - 10 };
}

export function evaluerCargaisonCe2(
  cargo: CargoCe2,
  cible: number,
  mode: DecompositionMode
): EvaluationResult {
  const valeurTotale = cargoCe2Value(cargo);
  if (valeurTotale !== cible) {
    const base: EvaluationResult = {
      valide: false,
      valeurTotale,
      code: 'valeur_incorrecte',
      message: `Ta cargaison vaut ${valeurTotale}, mais le phare attend ${cible}.`,
    };
    if (cible === 4050 && valeurTotale === 450) {
      base.indice = 'Attention au zéro intercalé : 4 050 comporte 4 caisses (milliers), 0 coffre (centaine) et 5 sacs.';
    }
    return base;
  }

  if (mode === 'libre') {
    return {
      valide: true,
      valeurTotale,
      code: 'ok_libre',
      message: `Bravo ! Ta cargaison vaut bien ${cible} (décomposition libre acceptée).`,
    };
  }

  if (!isCanonicalCe2(cargo)) {
    const canon = toCanonicalCe2(cible);
    return {
      valide: false,
      valeurTotale,
      code: 'regroupement_requis',
      message: `La valeur est bien ${cible}, mais en écriture canonique il faut regrouper par 10 (10 coffres = 1 caisse de mille).`,
      indice: `En écriture canonique : ${canon.caisses} caisse(s), ${canon.coffres} coffre(s), ${canon.sacs} sac(s) et ${canon.cristaux} cristal(aux).`,
    };
  }

  return {
    valide: true,
    valeurTotale,
    code: 'ok_canonique',
    message: `Parfait ! Écriture canonique validée pour ${cible}.`,
  };
}

export function formatFrSpace(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

export function genererItemCe2PhareEcritures(seed: number, periode: Ce2Period = 'P4_P5'): Ce2EcritureItem {
  const rng = createSeededRng(seed);
  const max = maxForCe2Period(periode);
  const pick = Math.floor(rng() * 3);

  if (pick === 0) {
    // Zéro intercalé aux centaines (ex. 4 050)
    const maxM = Math.max(1, Math.min(9, Math.floor((max - 50) / 1000)));
    const m = 1 + Math.floor(rng() * maxM);
    const d = 1 + Math.floor(rng() * 9);
    const nombre = Math.min(max, m * 1000 + d * 10);
    return {
      id: `ce2-phare-zero-${seed}`,
      periode,
      atelier: 'phare_des_ecritures',
      variante: 'zero_intercale',
      nombre,
      consigne: `Écris en chiffres : ${m} millier(s) et ${d} dizaine(s) (0 centaine, 0 unité).`,
      exempleGuide: 'Exemple : 4 milliers et 5 dizaines s’écrit 4 050.',
      reponseAttendue: nombre,
      erreurFrequente: {
        valeur: m * 100 + d * 10,
        explication: `N’oublie pas le 0 des centaines : ${formatFrSpace(nombre)} a 4 chiffres.`,
      },
    };
  }

  if (pick === 1) {
    const nombre = 1000 + Math.floor(rng() * Math.max(1, max - 1000));
    const nbCentaines = Math.floor(nombre / 100);
    const chiffreCentaines = Math.floor((nombre % 1000) / 100);
    return {
      id: `ce2-phare-cent-${seed}`,
      periode,
      atelier: 'phare_des_ecritures',
      variante: 'chiffre_vs_nombre_centaines',
      nombre,
      consigne: `Dans ${formatFrSpace(nombre)}, combien y a-t-il de centaines en tout (nombre de coffres) ?`,
      exempleGuide: 'Exemple : dans 4 050, le chiffre des centaines est 0, mais le nombre de centaines est 40.',
      reponseAttendue: nbCentaines,
      erreurFrequente: {
        valeur: chiffreCentaines,
        explication: `${chiffreCentaines} est le chiffre des centaines ; avec les milliers (1 millier = 10 centaines), il y a ${nbCentaines} centaines en tout.`,
      },
    };
  }

  const nombre = Math.floor(rng() * (max + 1));
  return {
    id: `ce2-phare-esp-${seed}`,
    periode,
    atelier: 'phare_des_ecritures',
    variante: 'espace_milliers',
    nombre,
    consigne: `Écris le nombre ${formatFrSpace(nombre)} en chiffres.`,
    exempleGuide: 'Exemple : 1 000, 4 050, 10 000 (un espace sépare la classe des milliers).',
    reponseAttendue: nombre,
    erreurFrequente: {
      valeur: Math.max(0, nombre - 100),
      explication: `Vérifie chaque rang dans ${formatFrSpace(nombre)} (milliers, centaines, dizaines, unités).`,
    },
  };
}

export function genererItemCe2RiviereGraduee(seed: number, periode: Ce2Period = 'P4_P5'): Ce2RiviereItem {
  const rng = createSeededRng(seed);
  const max = maxForCe2Period(periode);
  const pick = Math.floor(rng() * 3);

  if (pick === 0) {
    const a = Math.floor(rng() * (max + 1));
    const b = Math.floor(rng() * (max + 1));
    const signe: '<' | '>' | '=' = a < b ? '<' : a > b ? '>' : '=';
    return {
      id: `ce2-riviere-cmp-${seed}`,
      periode,
      atelier: 'riviere_graduee',
      variante: 'comparer',
      consigne: `Compare ${formatFrSpace(a)} et ${formatFrSpace(b)} avec <, > ou =.`,
      exempleGuide: 'Exemple : 989 < 1 002 car 1 002 a 4 chiffres.',
      nombres: [a, b],
      reponseAttendue: signe,
      erreurFrequente: 'Compare d’abord le nombre de chiffres, puis les milliers, centaines, dizaines et unités.',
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
      id: `ce2-riviere-rng-${seed}`,
      periode,
      atelier: 'riviere_graduee',
      variante: 'ranger',
      consigne: `Range ces 4 nombres du plus petit au plus grand : ${nombres.map(formatFrSpace).join(', ')}.`,
      exempleGuide: 'Exemple : 990 < 1 000 < 4 050 < 10 000.',
      nombres,
      reponseAttendue: tries,
      erreurFrequente: 'Vérifie d’abord le chiffre des milliers.',
    };
  }

  const pas = periode === 'P1' ? 50 : periode === 'P2_P3' ? 100 : 500;
  const maxSteps = Math.floor(max / pas);
  const debutSteps = Math.floor(rng() * Math.max(1, maxSteps - 5));
  const debut = debutSteps * pas;
  const fin = Math.min(max, debut + 5 * pas);
  const offset = 1 + Math.floor(rng() * Math.max(1, Math.floor((fin - debut) / pas)));
  const cible = debut + offset * pas;

  return {
    id: `ce2-riviere-grad-${seed}`,
    periode,
    atelier: 'riviere_graduee',
    variante: 'graduer',
    consigne: `Sur la droite graduée de ${formatFrSpace(debut)} à ${formatFrSpace(fin)} (pas de ${pas}), place ${formatFrSpace(cible)}.`,
    exempleGuide: `Chaque grande graduation avance de ${pas}.`,
    nombres: [debut, fin],
    debut,
    fin,
    pas,
    cible,
    reponseAttendue: cible,
    erreurFrequente: `Compte de ${pas} en ${pas} à partir de ${formatFrSpace(debut)}.`,
  };
}

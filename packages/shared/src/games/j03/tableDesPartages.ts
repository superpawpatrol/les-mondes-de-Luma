export interface FractionExacte {
  num: number;
  den: number;
}

export type ErreurJ03 =
  | 'parts_inegales'
  | 'unite_reference_differente'
  | 'denominateur_nul'
  | 'nombre_parts_incorrect'
  | 'format_invalide';

export type J03StepKind = 'demonstration' | 'action' | 'difficulte' | 'transfert';

export interface GaletteDecoupe {
  /** Taille de l'unité de référence (ex. 100 pour une galette standard). Doit être identique pour comparer. */
  uniteRef: number;
  /** Poids/aires exactes (entiers positifs) de chaque part découpée. */
  taillesParts: number[];
  /** Indices des parts sélectionnées (0-based). */
  partsSelectionnees: number[];
}

export interface J03StepSpec {
  index: number;
  kind: J03StepKind;
  titre: string;
  consigne: string;
  /** Texte lu par la synthèse vocale locale fr-FR sans divulguer la réponse. */
  aideAudio: string;
  aideIllustree: string;
  cible: FractionExacte;
  uniteRefAttendue: number;
  decoupeInitiale: GaletteDecoupe;
  peutPasser: boolean;
}

export interface J03Evaluation {
  exact: boolean;
  erreur?: ErreurJ03;
  fractionObtenue?: FractionExacte;
  message: string;
}

export function pgcd(a: number, b: number): number {
  let x = Math.abs(Math.trunc(a));
  let y = Math.abs(Math.trunc(b));
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x === 0 ? 1 : x;
}

export function simplifierFraction(f: FractionExacte): FractionExacte {
  if (!Number.isInteger(f.num) || !Number.isInteger(f.den) || f.den <= 0) {
    throw new Error('Fraction invalide : numérateur entier et dénominateur entier strictement positif requis.');
  }
  const d = pgcd(f.num, f.den);
  return { num: f.num / d, den: f.den / d };
}

export function fractionsEgales(a: FractionExacte, b: FractionExacte): boolean {
  if (a.den <= 0 || b.den <= 0) return false;
  return a.num * b.den === b.num * a.den;
}

/**
 * Parse une saisie décimale française (ex. "0,5", "0,50", "1,25") ou fractionnaire ("3/4")
 * en fraction exacte sans utiliser de flottants binaires IEEE 754.
 */
export function parseQuantiteExacte(input: string): FractionExacte | null {
  const clean = input.trim().replace(/\s+/g, '');
  if (!clean) return null;

  if (clean.includes('/')) {
    const parts = clean.split('/');
    if (parts.length !== 2) return null;
    const num = Number(parts[0]);
    const den = Number(parts[1]);
    if (!Number.isInteger(num) || !Number.isInteger(den) || den <= 0) return null;
    return simplifierFraction({ num, den });
  }

  const normalized = clean.replace(',', '.');
  if (!/^\d+(\.\d+)?$/.test(normalized)) return null;
  const [entierStr, decStr = ''] = normalized.split('.');
  const scale = 10 ** decStr.length;
  const num = Number(entierStr) * scale + (decStr ? Number(decStr) : 0);
  return simplifierFraction({ num, den: scale });
}

export function sontPartsEgales(taillesParts: number[]): boolean {
  if (taillesParts.length === 0) return false;
  const ref = taillesParts[0];
  if (ref === undefined || !Number.isInteger(ref) || ref <= 0) return false;
  return taillesParts.every((p) => Number.isInteger(p) && p === ref);
}

/**
 * Évalue une découpe et sélection de parts de galette pour le prototype CE1 « La table des partages ».
 * Règle prioritaire : refuse systématiquement des parts de tailles inégales (ex. 3 morceaux sur 4 inégaux != 3/4)
 * et impose la même unité de référence.
 */
export function evaluerTablePartagesCe1(
  decoupe: GaletteDecoupe,
  cible: FractionExacte,
  uniteRefAttendue = 100,
): J03Evaluation {
  if (cible.den <= 0) {
    return { exact: false, erreur: 'denominateur_nul', message: 'Le nombre de parts totales doit être supérieur à zéro.' };
  }
  if (decoupe.uniteRef !== uniteRefAttendue) {
    return {
      exact: false,
      erreur: 'unite_reference_differente',
      message: 'Attention : les deux galettes n’ont pas la même taille. Utilise toujours la même unité de référence.',
    };
  }
  if (!sontPartsEgales(decoupe.taillesParts)) {
    return {
      exact: false,
      erreur: 'parts_inegales',
      message: 'Les parts ne sont pas de la même taille ! Pour former une fraction, il faut d’abord découper la galette en parts égales.',
    };
  }

  const den = decoupe.taillesParts.length;
  const uniqueSelected = new Set(decoupe.partsSelectionnees.filter((i) => Number.isInteger(i) && i >= 0 && i < den));
  const num = uniqueSelected.size;
  const obtenue: FractionExacte = { num, den };

  if (fractionsEgales(obtenue, cible)) {
    return {
      exact: true,
      fractionObtenue: obtenue,
      message: `Bravo ! Tu as bien formé ${cible.num}/${cible.den} avec ${den} parts égales de la même galette.`,
    };
  }

  return {
    exact: false,
    erreur: 'nombre_parts_incorrect',
    fractionObtenue: obtenue,
    message: `Tu as pris ${num} part(s) sur ${den} parts égales. Vérifie le nombre de parts demandées dans la commande.`,
  };
}

export function buildJ03Ce1Mission(): J03StepSpec[] {
  return [
    {
      index: 0,
      kind: 'demonstration',
      titre: 'Démonstration — Quatre parts égales',
      consigne: 'Observe la galette partagée en 4 parts égales. Sélectionne 3 parts pour préparer 3/4 de galette.',
      aideAudio: 'Une galette coupée en quatre parts égales permet de prendre des quarts. Compte le nombre de parts demandées.',
      aideIllustree: 'Chaque quart a exactement la même taille. Superpose deux quarts pour vérifier qu’ils coïncident.',
      cible: { num: 3, den: 4 },
      uniteRefAttendue: 100,
      decoupeInitiale: { uniteRef: 100, taillesParts: [25, 25, 25, 25], partsSelectionnees: [0] },
      peutPasser: true,
    },
    {
      index: 1,
      kind: 'action',
      titre: 'Action — Préparer trois quarts',
      consigne: 'Découpe la galette en 4 parts égales puis place 3/4 de galette sur le plateau.',
      aideAudio: 'Commence par découper la galette en parts toutes identiques, puis sélectionne les parts demandées.',
      aideIllustree: '4 parts égales = 1 galette entière. Prends 3 de ces parts égales.',
      cible: { num: 3, den: 4 },
      uniteRefAttendue: 100,
      decoupeInitiale: { uniteRef: 100, taillesParts: [100], partsSelectionnees: [] },
      peutPasser: true,
    },
    {
      index: 2,
      kind: 'difficulte',
      titre: 'Difficulté — Piège des parts inégales',
      consigne: 'Cette galette est mal coupée (4 morceaux de tailles différentes). Corrige la découpe en parts égales pour former 3/4.',
      aideAudio: 'Attention ! Trois morceaux sur quatre ne font pas trois quarts si les morceaux n’ont pas la même taille.',
      aideIllustree: 'Refuse la découpe inégale [15, 25, 25, 35] et recoupe en 4 parts égales [25, 25, 25, 25].',
      cible: { num: 3, den: 4 },
      uniteRefAttendue: 100,
      decoupeInitiale: { uniteRef: 100, taillesParts: [15, 25, 25, 35], partsSelectionnees: [0, 1, 2] },
      peutPasser: true,
    },
    {
      index: 3,
      kind: 'transfert',
      titre: 'Transfert — Reconstituer une unité entière',
      consigne: 'Il reste des quarts sur la table. Assemble les parts égales nécessaires pour reconstituer 1 galette entière (4/4).',
      aideAudio: 'Pour retrouver une galette entière coupée en quarts, il faut réunir toutes ses parts égales.',
      aideIllustree: '4/4 = 1 unité entière. Toutes les parts égales réunies reforment la galette complète.',
      cible: { num: 4, den: 4 },
      uniteRefAttendue: 100,
      decoupeInitiale: { uniteRef: 100, taillesParts: [25, 25, 25, 25], partsSelectionnees: [0, 1] },
      peutPasser: true,
    },
  ];
}

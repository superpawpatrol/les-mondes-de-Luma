import {
  type FractionExacte,
  fractionsEgales,
  parseQuantiteExacte,
} from './tableDesPartages.js';

export type J03Cm1Period = 'P1' | 'P2' | 'P3' | 'P4' | 'P5';

export interface J03Cm1SuperieurUniteItem {
  atelier: 'table_partages';
  period: J03Cm1Period;
  seed: number;
  consigne: string;
  uniteRef: number;
  cible: FractionExacte;
  entierAttendu: number;
  resteNumAttendu: number;
  aideAudio: string;
}

export interface J03Cm1DecimalLienItem {
  atelier: 'livre_equivalences';
  period: J03Cm1Period;
  seed: number;
  consigne: string;
  /** Fraction décimale exacte (dénominateur 10 ou 100). */
  fractionDecimale: FractionExacte;
  /** Écriture canonique française à virgule (ex. "0,5", "1,25"). */
  ecritureCanonique: string;
  aideAudio: string;
}

export interface J03Cm1EvalDecimal {
  exact: boolean;
  erreur?: 'format_invalide' | 'confusion_dixieme_centieme' | 'valeur_incorrecte';
  message: string;
}

function nextSeed(seed: number): number {
  return (Math.imul(seed, 1664525) + 1013904223) >>> 0;
}

export function genererQuantiteSuperieureUniteCm1(seed: number, period: J03Cm1Period): J03Cm1SuperieurUniteItem {
  const s1 = nextSeed(seed);
  const s2 = nextSeed(s1);
  const dens = period === 'P1' || period === 'P2' ? [2, 3, 4] : [2, 4, 5, 10];
  const den = dens[s1 % dens.length]!;
  const entier = (s2 % 2) + 1; // 1 ou 2
  const reste = (nextSeed(s2) % (den - 1)) + 1;
  const num = entier * den + reste;

  return {
    atelier: 'table_partages',
    period,
    seed,
    consigne: `Construis la quantité ${num}/${den} avec des galettes de même taille, puis décompose-la sous la forme « entier + fraction < 1 ».`,
    uniteRef: 100,
    cible: { num, den },
    entierAttendu: entier,
    resteNumAttendu: reste,
    aideAudio: 'Regroupe les parts par paquets qui forment une galette entière, puis compte les parts restantes.',
  };
}

export function genererLienDecimalCm1(seed: number, period: J03Cm1Period): J03Cm1DecimalLienItem {
  const s1 = nextSeed(seed);
  const s2 = nextSeed(s1);
  const den = period === 'P1' || period === 'P2' || period === 'P3' ? 10 : 100;
  const num = den === 10 ? (s2 % 29) + 1 : (s2 % 199) + 1;
  const entier = Math.trunc(num / den);
  const reste = num % den;
  const decStr =
    den === 10
      ? String(reste)
      : String(reste).padStart(2, '0').replace(/0+$/, '');
  const ecritureCanonique = decStr.length > 0 ? `${entier},${decStr}` : String(entier);

  return {
    atelier: 'livre_equivalences',
    period,
    seed,
    consigne: `Relie la fraction décimale ${num}/${den} à son écriture décimale à virgule (ex. 5/10 = 0,5 ou 0,50).`,
    fractionDecimale: { num, den },
    ecritureCanonique,
    aideAudio: 'Un dixième s’écrit au premier rang après la virgule, un centième au deuxième rang après la virgule.',
  };
}

/**
 * Évalue une écriture décimale (ou fractionnaire) en CM1.
 * Accepte 0,5 et 0,50 (et 1,2 / 1,20) via arithmétique exacte.
 */
export function evaluerEcritureDecimaleCm1(
  saisie: string,
  attendu: FractionExacte,
): J03Cm1EvalDecimal {
  const parsed = parseQuantiteExacte(saisie);
  if (!parsed) {
    return {
      exact: false,
      erreur: 'format_invalide',
      message: 'Format non reconnu. Écris un nombre avec une virgule (ex. 0,5 ou 1,25) ou une fraction (ex. 5/10).',
    };
  }
  if (fractionsEgales(parsed, attendu)) {
    return {
      exact: true,
      message: `Bravo ! ${saisie.trim()} représente bien la même quantité exacte que ${attendu.num}/${attendu.den}.`,
    };
  }
  if (
    attendu.den === 100 &&
    attendu.num % 10 !== 0 &&
    fractionsEgales(parsed, { num: Math.trunc(attendu.num / 100) * 10 + (attendu.num % 10), den: 10 })
  ) {
    return {
      exact: false,
      erreur: 'confusion_dixieme_centieme',
      message: 'Attention : ne confonds pas les dixièmes et les centièmes (ex. 5/100 = 0,05 et non 0,5).',
    };
  }
  return {
    exact: false,
    erreur: 'valeur_incorrecte',
    message: `La valeur ${saisie.trim()} ne correspond pas à ${attendu.num}/${attendu.den}. Vérifie la place de la virgule.`,
  };
}

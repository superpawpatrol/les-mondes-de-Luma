import {
  type FractionExacte,
  type GaletteDecoupe,
  evaluerTablePartagesCe1,
  fractionsEgales,
} from './tableDesPartages.js';

export type J03Ce1Period = 'P1' | 'P2' | 'P3' | 'P4' | 'P5';
export type J03Ce1Atelier = 'table_partages' | 'ruban_mesure' | 'livre_equivalences';

export interface J03Ce1TableItem {
  atelier: 'table_partages';
  period: J03Ce1Period;
  seed: number;
  consigne: string;
  cible: FractionExacte;
  decoupeProposee: GaletteDecoupe;
  estPiegePartsInegales: boolean;
  aideAudio: string;
}

export interface J03Ce1RubanItem {
  atelier: 'ruban_mesure';
  period: J03Ce1Period;
  seed: number;
  consigne: string;
  uniteRef: number;
  /** Nombre de bandes égales nécessaires pour reconstituer 1 unité. */
  denominateur: number;
  /** Nombre de bandes déjà posées. */
  bandesPosees: number;
  /** Nombre de bandes manquantes pour atteindre exactement 1 unité. */
  bandesManquantes: number;
  aideAudio: string;
}

export interface J03Ce1LivreItem {
  atelier: 'livre_equivalences';
  period: J03Ce1Period;
  seed: number;
  consigne: string;
  cible: FractionExacte;
  nomVerbal: string;
  /** Choix uniques proposés à l'élève (ex. "3/4", "1/4", "4/4"). */
  choix: string[];
  reponseAttendue: string;
  aideAudio: string;
}

function nextSeed(seed: number): number {
  return (Math.imul(seed, 1664525) + 1013904223) >>> 0;
}

export function denominateursPourPeriodeCe1(period: J03Ce1Period): number[] {
  switch (period) {
    case 'P1':
    case 'P2':
      return [2, 4];
    case 'P3':
    case 'P4':
      return [2, 3, 4];
    case 'P5':
      return [2, 3, 4, 8];
  }
}

export function nomFractionCe1(f: FractionExacte): string {
  const numNoms: Record<number, string> = {
    1: 'un',
    2: 'deux',
    3: 'trois',
    4: 'quatre',
    5: 'cinq',
    6: 'six',
    7: 'sept',
    8: 'huit',
  };
  const denSing: Record<number, string> = { 2: 'demi', 3: 'tiers', 4: 'quart', 8: 'huitième' };
  const denPlur: Record<number, string> = { 2: 'demis', 3: 'tiers', 4: 'quarts', 8: 'huitièmes' };
  const n = numNoms[f.num] ?? String(f.num);
  const d = f.num > 1 ? (denPlur[f.den] ?? `${f.den}èmes`) : (denSing[f.den] ?? `${f.den}ème`);
  return `${n} ${d}`;
}

export function genererTablePartagesCe1(seed: number, period: J03Ce1Period): J03Ce1TableItem {
  const s1 = nextSeed(seed);
  const s2 = nextSeed(s1);
  const dens = denominateursPourPeriodeCe1(period);
  const den = dens[s1 % dens.length]!;
  const num = (s2 % den) + 1;
  const cible: FractionExacte = { num, den };
  const estPiege = den === 4 && (s2 & 1) === 1;

  const partTaille = Math.trunc(240 / den);
  const taillesParts = estPiege
    ? [40, 60, 60, 80]
    : Array.from({ length: den }, () => partTaille);

  return {
    atelier: 'table_partages',
    period,
    seed,
    consigne: estPiege
      ? `Attention : cette galette est mal coupée. Découpe-la en ${den} parts égales puis prends ${nomFractionCe1(cible)} (${num}/${den}).`
      : `Découpe la galette en ${den} parts égales puis prends ${nomFractionCe1(cible)} (${num}/${den}).`,
    cible,
    decoupeProposee: {
      uniteRef: 240,
      taillesParts,
      partsSelectionnees: [],
    },
    estPiegePartsInegales: estPiege,
    aideAudio: 'Vérifie d’abord que toutes les parts ont exactement la même taille, puis compte le nombre de parts demandées.',
  };
}

export function genererRubanMesureCe1(seed: number, period: J03Ce1Period): J03Ce1RubanItem {
  const s1 = nextSeed(seed);
  const s2 = nextSeed(s1);
  const dens = denominateursPourPeriodeCe1(period);
  const den = dens[s1 % dens.length]!;
  const posees = (s2 % (den - 1)) + 1;
  const manquantes = den - posees;

  return {
    atelier: 'ruban_mesure',
    period,
    seed,
    consigne: `Le ruban est partagé en ${den} bandes égales. ${posees} bande(s) sont déjà posées : combien faut-il en ajouter pour reconstituer 1 unité entière (${den}/${den}) ?`,
    uniteRef: 240,
    denominateur: den,
    bandesPosees: posees,
    bandesManquantes: manquantes,
    aideAudio: 'Superpose tes bandes égales sur la bande-unité pour voir combien il en manque jusqu’au bout.',
  };
}

export function genererLivreEquivalencesCe1(seed: number, period: J03Ce1Period): J03Ce1LivreItem {
  const s1 = nextSeed(seed);
  const s2 = nextSeed(s1);
  const dens = denominateursPourPeriodeCe1(period);
  const den = dens[s1 % dens.length]!;
  const num = (s2 % den) + 1;
  const cible: FractionExacte = { num, den };
  const reponseAttendue = `${num}/${den}`;
  const nomVerbal = nomFractionCe1(cible);

  const candidats = new Set<string>([reponseAttendue]);
  const distracteurs: FractionExacte[] = [
    { num: num === den ? 1 : den, den },
    { num: Math.max(1, num - 1), den },
    { num: Math.min(den, num + 1), den },
    { num: 1, den: den === 2 ? 4 : 2 },
  ];
  for (const d of distracteurs) {
    if (candidats.size >= 3) break;
    if (!fractionsEgales(d, cible)) {
      candidats.add(`${d.num}/${d.den}`);
    }
  }

  return {
    atelier: 'livre_equivalences',
    period,
    seed,
    consigne: `Dans le livre de recettes, quelle écriture correspond à « ${nomVerbal} » ?`,
    cible,
    nomVerbal,
    choix: Array.from(candidats).sort(),
    reponseAttendue,
    aideAudio: 'Écoute bien le nombre de parts prises en premier, puis le nom de la taille des parts.',
  };
}

export function verifierReponseTableCe1(item: J03Ce1TableItem, decoupeJoueur: GaletteDecoupe) {
  return evaluerTablePartagesCe1(decoupeJoueur, item.cible, item.decoupeProposee.uniteRef);
}

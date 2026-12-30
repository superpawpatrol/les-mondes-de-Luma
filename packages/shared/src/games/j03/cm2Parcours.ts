import {
  type FractionExacte,
  fractionsEgales,
  parseQuantiteExacte,
} from './tableDesPartages.js';

export type J03Cm2Period = 'P1' | 'P2' | 'P3' | 'P4' | 'P5';

export interface J03Cm2ComparaisonDecimauxItem {
  atelier: 'ruban_mesure';
  period: J03Cm2Period;
  seed: number;
  consigne: string;
  uniteRef: number;
  ecritureA: string;
  ecritureB: string;
  valeurA: FractionExacte;
  valeurB: FractionExacte;
  relationAttendue: '<' | '=' | '>';
  estPiegePartieDecimale: boolean;
  aideAudio: string;
}

export interface J03Cm2RecetteEquivalencesItem {
  atelier: 'livre_equivalences';
  period: J03Cm2Period;
  seed: number;
  consigne: string;
  quantiteExacte: FractionExacte;
  ecrituresEquivalentes: string[];
  intrus: string;
  aideAudio: string;
}

export interface J03Passerelle6eQuotientItem {
  id: 'PAS-CM2-6E-MA-FRA';
  horsBilan: true;
  exempleGuide: string;
  consigneAutonome: string;
  nbGalettes: number;
  nbPersonnages: number;
  quotientAttendu: FractionExacte;
  aideAudio: string;
}

export interface J03Cm2EvalComparaison {
  exact: boolean;
  erreur?: 'comparaison_partie_decimale_comme_entier' | 'relation_incorrecte';
  message: string;
}

function nextSeed(seed: number): number {
  return (Math.imul(seed, 1664525) + 1013904223) >>> 0;
}

export function comparerFractionsExactes(a: FractionExacte, b: FractionExacte): '<' | '=' | '>' {
  const diff = a.num * b.den - b.num * a.den;
  if (diff === 0) return '=';
  return diff < 0 ? '<' : '>';
}

export function genererComparaisonDecimauxCm2(seed: number, period: J03Cm2Period): J03Cm2ComparaisonDecimauxItem {
  const s1 = nextSeed(seed);
  const cas: Array<{ a: string; b: string; piege: boolean }> = [
    { a: '0,5', b: '0,50', piege: false },
    { a: '0,5', b: '0,45', piege: true },
    { a: '1,2', b: '1,18', piege: true },
    { a: '1,20', b: '1,2', piege: false },
    { a: '2,3', b: '2,25', piege: true },
    { a: '0,75', b: '0,8', piege: true },
    { a: '3,05', b: '3,5', piege: true },
  ];
  const choisi = cas[s1 % cas.length]!;
  const valeurA = parseQuantiteExacte(choisi.a)!;
  const valeurB = parseQuantiteExacte(choisi.b)!;
  const relationAttendue = comparerFractionsExactes(valeurA, valeurB);

  return {
    atelier: 'ruban_mesure',
    period,
    seed,
    consigne: `Sur la même unité de référence, compare ${choisi.a} et ${choisi.b} (<, = ou >).`,
    uniteRef: 1000,
    ecritureA: choisi.a,
    ecritureB: choisi.b,
    valeurA,
    valeurB,
    relationAttendue,
    estPiegePartieDecimale: choisi.piege,
    aideAudio: 'Compare d’abord la partie entière, puis les dixièmes, puis les centièmes. Rappel : 0,5 = 0,50.',
  };
}

export function evaluerComparaisonCm2(
  choix: '<' | '=' | '>',
  item: J03Cm2ComparaisonDecimauxItem,
): J03Cm2EvalComparaison {
  if (choix === item.relationAttendue) {
    return {
      exact: true,
      message: `Bravo ! ${item.ecritureA} ${item.relationAttendue} ${item.ecritureB} est exact.`,
    };
  }
  if (item.estPiegePartieDecimale) {
    return {
      exact: false,
      erreur: 'comparaison_partie_decimale_comme_entier',
      message: `Attention : ne compare pas les chiffres après la virgule comme des entiers ! Aligne les dixièmes et les centièmes (ex. 0,5 = 0,50 > 0,45).`,
    };
  }
  return {
    exact: false,
    erreur: 'relation_incorrecte',
    message: `Vérifie sur la bande-unité : ${item.ecritureA} et ${item.ecritureB} n’ont pas cette relation.`,
  };
}

export function genererRecetteEquivalencesCm2(seed: number, period: J03Cm2Period): J03Cm2RecetteEquivalencesItem {
  const s1 = nextSeed(seed);
  const recettes: Array<{ q: FractionExacte; eqs: string[]; intrus: string }> = [
    { q: { num: 1, den: 2 }, eqs: ['1/2', '5/10', '50/100', '0,5', '0,50'], intrus: '0,05' },
    { q: { num: 3, den: 4 }, eqs: ['3/4', '75/100', '0,75'], intrus: '0,34' },
    { q: { num: 5, den: 4 }, eqs: ['5/4', '1 + 1/4', '1,25'], intrus: '1,4' },
    { q: { num: 6, den: 5 }, eqs: ['6/5', '12/10', '1,2', '1,20'], intrus: '1,02' },
  ];
  const r = recettes[s1 % recettes.length]!;
  return {
    atelier: 'livre_equivalences',
    period,
    seed,
    consigne: `Dans cette recette, relie toutes les écritures qui représentent exactement la même quantité que ${r.eqs[0]}, et écarte l’intrus.`,
    quantiteExacte: r.q,
    ecrituresEquivalentes: [...r.eqs],
    intrus: r.intrus,
    aideAudio: 'Transforme chaque écriture en dixièmes ou centièmes sur la même unité pour repérer celles qui sont égales.',
  };
}

export function buildJ03Passerelle6eQuotient(seed = 1): J03Passerelle6eQuotientItem {
  const s1 = nextSeed(seed);
  const partages: Array<[number, number]> = [
    [3, 4],
    [2, 5],
    [5, 4],
    [7, 4],
  ];
  const [nbGalettes, nbPersonnages] = partages[s1 % partages.length]!;
  return {
    id: 'PAS-CM2-6E-MA-FRA',
    horsBilan: true,
    exempleGuide: 'Exemple guidé : partager équitablement 3 galettes entre 4 personnages donne 3/4 de galette chacun, car 4 × 3/4 = 3.',
    consigneAutonome: `Partage équitablement ${nbGalettes} galettes de même taille entre ${nbPersonnages} personnages. Quelle fraction de galette reçoit chaque personnage ?`,
    nbGalettes,
    nbPersonnages,
    quotientAttendu: { num: nbGalettes, den: nbPersonnages },
    aideAudio: 'Chaque galette est partagée en autant de parts égales qu’il y a de personnages, puis chacun prend une part de chaque galette.',
  };
}

export function verifierQuotientPasserelle6e(saisie: string, item: J03Passerelle6eQuotientItem): boolean {
  const parsed = parseQuantiteExacte(saisie);
  if (!parsed) return false;
  return fractionsEgales(parsed, item.quotientAttendu);
}

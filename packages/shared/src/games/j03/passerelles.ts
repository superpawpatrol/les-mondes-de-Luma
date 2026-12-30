import type { ClasseArrivee, ClasseDepart, EtatBilanClasse } from '../j01/passerelles.js';
import { fractionsEgales, parseQuantiteExacte } from './tableDesPartages.js';

export interface J03PasserelleSpec {
  id: string;
  depart: ClasseDepart;
  arrivee: ClasseArrivee;
  boArrivee: string;
  nouveauteUnique: string;
  manipulationGuidee: string;
  essaiInedit: string;
  reponseAttendue: string;
  retourLibre: true;
  horsBilan: true;
}

export interface J03ResultatPasserelle {
  passerelleId: string;
  exact: boolean;
  message: string;
  /** Toujours vrai : le bilan de la classe courante n'est jamais modifié. */
  bilanClasseInchange: true;
  horsBilan: true;
}

export const J03_PASSERELLES: readonly J03PasserelleSpec[] = [
  {
    id: 'PAS-CP-CE1-MA-FRA',
    depart: 'CP',
    arrivee: 'CE1',
    boArrivee: 'BO n° 41 du 31 octobre 2024 (en vigueur 2026-2027 et 2027-2028)',
    nouveauteUnique: 'Former trois quarts (3/4) d’une galette coupée en 4 parts égales et reconnaître l’unité 4/4.',
    manipulationGuidee: 'Une galette est coupée en 4 parts exactement égales. Prends 3 parts : tu obtiens 3/4.',
    essaiInedit: 'Quelle fraction représente 3 parts égales prises sur une galette coupée en 4 parts égales ?',
    reponseAttendue: '3/4',
    retourLibre: true,
    horsBilan: true,
  },
  {
    id: 'PAS-CE1-CE2-MA-FRA',
    depart: 'CE1',
    arrivee: 'CE2',
    boArrivee: 'BO n° 41 du 31 octobre 2024 (en vigueur 2026-2027 et 2027-2028)',
    nouveauteUnique: 'Placer une fraction simple sur une graduation en comptant les intervalles depuis zéro.',
    manipulationGuidee: 'L’unité est partagée en 4 intervalles égaux : après 3 intervalles depuis 0, tu es à 3/4.',
    essaiInedit: 'Sur une bande partagée en 8 intervalles égaux, quelle fraction correspond au 5e intervalle depuis 0 ?',
    reponseAttendue: '5/8',
    retourLibre: true,
    horsBilan: true,
  },
  {
    id: 'PAS-CE2-CM1-MA-FRA',
    depart: 'CE2',
    arrivee: 'CM1',
    boArrivee: 'BO n° 16 du 17 avril 2025 (en vigueur 2026-2027 et 2027-2028)',
    nouveauteUnique: 'Relier les dixièmes à l’écriture décimale à virgule (5/10 = 0,5).',
    manipulationGuidee: 'Une unité vaut 10 dixièmes : 5/10 s’écrit 0,5 (ou 0,50).',
    essaiInedit: 'Écris sous forme décimale à virgule la fraction 7/10.',
    reponseAttendue: '0,7',
    retourLibre: true,
    horsBilan: true,
  },
  {
    id: 'PAS-CM1-CM2-MA-FRA',
    depart: 'CM1',
    arrivee: 'CM2',
    boArrivee: 'BO n° 16 du 17 avril 2025 (nouveau en CM2 2026-2027, reconduit 2027-2028)',
    nouveauteUnique: 'Relier plusieurs écritures équivalentes d’une même quantité dans une recette (3/4 = 0,75).',
    manipulationGuidee: 'Dans une recette, 1/2 = 5/10 = 50/100 = 0,5 = 0,50.',
    essaiInedit: 'Écris sous forme décimale la quantité 3/4 (75/100).',
    reponseAttendue: '0,75',
    retourLibre: true,
    horsBilan: true,
  },
  {
    id: 'PAS-CM2-6E-MA-FRA',
    depart: 'CM2',
    arrivee: '6e',
    boArrivee: 'BO n° 16 du 17 avril 2025 (en vigueur 2026-2027 et 2027-2028)',
    nouveauteUnique: 'Interpréter une fraction comme quotient dans un partage guidé (3 galettes pour 4 → 3/4).',
    manipulationGuidee: 'Partager 3 galettes égales entre 4 personnages donne 3/4 de galette chacun, car 4 × 3/4 = 3.',
    essaiInedit: 'On partage équitablement 5 galettes entre 4 personnages. Quelle fraction de galette reçoit chacun ?',
    reponseAttendue: '5/4',
    retourLibre: true,
    horsBilan: true,
  },
] as const;

export function executerPasserelleJ03(
  passerelle: J03PasserelleSpec,
  saisie: string,
  bilanAvant: Readonly<EtatBilanClasse>,
): { resultat: J03ResultatPasserelle; bilanApres: EtatBilanClasse } {
  const parsedSaisie = parseQuantiteExacte(saisie);
  const parsedAttendu = parseQuantiteExacte(passerelle.reponseAttendue);
  const exact = Boolean(parsedSaisie && parsedAttendu && fractionsEgales(parsedSaisie, parsedAttendu));

  return {
    resultat: {
      passerelleId: passerelle.id,
      exact,
      message: exact
        ? `Bravo ! Tu as réussi la découverte « En route vers ${passerelle.arrivee} » (hors bilan ${passerelle.depart}).`
        : `Pas encore : reprends la manipulation guidée, puis réessaie ou reviens librement en ${passerelle.depart}.`,
      bilanClasseInchange: true,
      horsBilan: true,
    },
    bilanApres: { ...bilanAvant },
  };
}

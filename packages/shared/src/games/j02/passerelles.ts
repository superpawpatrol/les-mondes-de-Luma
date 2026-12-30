import type { ClasseArrivee, ClasseDepart, EtatBilanClasse } from '../j01/passerelles.js';

export interface J02PasserelleSpec {
  id: string;
  depart: ClasseDepart;
  arrivee: ClasseArrivee;
  boArrivee2027: string;
  nouveauteUnique: string;
  manipulationGuidee: string;
  essaiInedit: string;
  reponseAttendue: number;
  retourImmediatReussite: string;
  retourImmediatAide: string;
  horsBilan: true;
  retourLibreClasse: ClasseDepart;
}

export interface J02ResultatPasserelle {
  passerelleId: string;
  horsBilan: true;
  reussi: boolean;
  feedback: string;
  bilanClasseInchange: EtatBilanClasse;
  retourVers: ClasseDepart;
}

export const J02_PASSERELLES: readonly J02PasserelleSpec[] = [
  {
    id: 'PAS-CP-CE1-MA-CAL',
    depart: 'CP',
    arrivee: 'CE1',
    boArrivee2027: 'BO n° 41 du 31 octobre 2024 (CE1)',
    nouveauteUnique: 'Décomposer une addition avec retenue (38 + 25 = 38 + 20 + 5 = 40 + 23)',
    manipulationGuidee: 'Exemple guidé : pour 38 + 25, on ajoute 20 à 38 (58), puis 5 (63) ; ou on fait 40 + 23 = 63.',
    essaiInedit: 'Calcule 47 + 26 en décomposant comme tu préfères.',
    reponseAttendue: 73,
    retourImmediatReussite: 'Bravo ! 47 + 20 + 6 = 73 (et 50 + 23 = 73 fonctionne aussi).',
    retourImmediatAide: 'Essaie 47 + 20 = 67, puis ajoute 6 pour trouver 73.',
    horsBilan: true,
    retourLibreClasse: 'CP',
  },
  {
    id: 'PAS-CE1-CE2-MA-CAL',
    depart: 'CE1',
    arrivee: 'CE2',
    boArrivee2027: 'BO n° 41 du 31 octobre 2024 (CE2)',
    nouveauteUnique: 'Mobiliser les tables de multiplication dans les deux sens (direct et inverse)',
    manipulationGuidee: 'Exemple guidé : 7 × 8 = 56, donc dans 56 il y a 8 fois 7 (56 = 7 × 8).',
    essaiInedit: 'Trouve le facteur manquant : 42 = 6 × ?',
    reponseAttendue: 7,
    retourImmediatReussite: 'Exact ! 6 × 7 = 42, tu sais lire la table dans les deux sens.',
    retourImmediatAide: 'Cherche dans la table de 6 ce qui donne 42 : 6 × 7 = 42.',
    horsBilan: true,
    retourLibreClasse: 'CE1',
  },
  {
    id: 'PAS-CE2-CM1-MA-CAL',
    depart: 'CE2',
    arrivee: 'CM1',
    boArrivee2027: 'BO n° 16 du 17 avril 2025 (CM1)',
    nouveauteUnique: 'Préparer des lots par division euclidienne (r < d) et vérifier par opération inverse',
    manipulationGuidee: 'Exemple guidé : avec 50 pièces en lots de 7, on fait 7 lots et il reste 1 pièce (7 × 7 + 1 = 50, et 1 < 7).',
    essaiInedit: 'Avec 58 pièces en lots de 8, combien de lots complets peux-tu former ? (Donne le quotient)',
    reponseAttendue: 7,
    retourImmediatReussite: 'Bravo ! 8 × 7 + 2 = 58 et le reste 2 est bien inférieur à 8.',
    retourImmediatAide: '8 × 7 = 56 ; il reste 2 pièces (2 < 8), donc on obtient 7 lots complets.',
    horsBilan: true,
    retourLibreClasse: 'CE2',
  },
  {
    id: 'PAS-CM1-CM2-MA-CAL',
    depart: 'CM1',
    arrivee: 'CM2',
    boArrivee2027: 'BO n° 16 du 17 avril 2025 (CM2)',
    nouveauteUnique: 'Contrôler une opération avec des décimaux grâce à l’ordre de grandeur',
    manipulationGuidee: 'Exemple guidé : pour 14,8 + 5,1, l’ordre de grandeur est 15 + 5 = 20 (donc 199 est impossible).',
    essaiInedit: 'Calcule l’ordre de grandeur (entier) de 19,8 + 10,3.',
    reponseAttendue: 30,
    retourImmediatReussite: 'Parfait ! 20 + 10 = 30 : cet ordre de grandeur permet de repérer toute virgule mal placée.',
    retourImmediatAide: 'Arrondis 19,8 à 20 et 10,3 à 10, puis additionne : 20 + 10 = 30.',
    horsBilan: true,
    retourLibreClasse: 'CM1',
  },
  {
    id: 'PAS-CM2-6E-MA-CAL',
    depart: 'CM2',
    arrivee: '6e',
    boArrivee2027: 'BO n° 16 du 17 avril 2025 (6e)',
    nouveauteUnique: 'Choisir une procédure de calcul avec des décimaux dans un problème inédit',
    manipulationGuidee: 'Exemple guidé : 4 pièces à 3,50 € avec 1,00 € de remise → 4 × 3,50 = 14,00 € puis 14,00 - 1,00 = 13,00 €.',
    essaiInedit: 'Un automate coûte 4 capteurs à 2,50 € moins 1,50 € de remise. Quel est le coût total en euros ?',
    reponseAttendue: 8.5,
    retourImmediatReussite: 'Bravo ! 4 × 2,50 = 10,00 €, puis 10,00 - 1,50 = 8,50 €.',
    retourImmediatAide: 'Calcule d’abord 4 × 2,50 = 10, puis retire 1,50 pour obtenir 8,5.',
    horsBilan: true,
    retourLibreClasse: 'CM2',
  },
] as const;

export function executerPasserelleJ02(
  passerelleId: string,
  reponseEnfant: number,
  etatCourant: Readonly<EtatBilanClasse>,
): J02ResultatPasserelle {
  const spec = J02_PASSERELLES.find((p) => p.id === passerelleId);
  if (!spec) {
    throw new Error(`Passerelle J02 inconnue : ${passerelleId}`);
  }
  const reussi = Math.abs(reponseEnfant - spec.reponseAttendue) < 1e-9;

  return {
    passerelleId: spec.id,
    horsBilan: true,
    reussi,
    feedback: reussi ? spec.retourImmediatReussite : spec.retourImmediatAide,
    bilanClasseInchange: { ...etatCourant },
    retourVers: spec.retourLibreClasse,
  };
}

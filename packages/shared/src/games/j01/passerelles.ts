export type ClasseDepart = 'CP' | 'CE1' | 'CE2' | 'CM1' | 'CM2';
export type ClasseArrivee = 'CE1' | 'CE2' | 'CM1' | 'CM2' | '6e';

export interface PasserelleSpec {
  id: string;
  de: ClasseDepart;
  vers: ClasseArrivee;
  boDestination2027: string;
  nouveauteUnique: string;
  horsBilan: true;
  manipulationGuidee: string;
  essaiInedit: {
    consigne: string;
    reponseAttendue: number | '<' | '>';
    aideAudioFr: string;
  };
  retourImmediatOk: string;
  retourImmediatAide: string;
}

export interface EtatBilanClasse {
  niveauCourant: ClasseDepart;
  scoresClasse: Record<string, number>;
}

export interface ResultatPasserelle {
  passerelleId: string;
  horsBilan: true;
  reussi: boolean;
  retourImmediat: string;
  niveauCourantInchange: ClasseDepart;
  retourLibreAutorise: true;
}

export const J01_PASSERELLES: readonly PasserelleSpec[] = [
  {
    id: 'j01-pass-cp-ce1',
    de: 'CP',
    vers: 'CE1',
    boDestination2027: 'BO n° 41 du 31 octobre 2024 (Mathématiques Cycle 2 — CE1)',
    nouveauteUnique: 'Échanger 10 dizaines contre 1 centaine (100) et composer 243',
    horsBilan: true,
    manipulationGuidee: 'Regroupe 10 sacs de dix pour former 1 coffre de cent. Pour 243 : 2 coffres, 4 sacs et 3 cristaux.',
    essaiInedit: {
      consigne: 'Quel nombre obtient-on avec 3 coffres (centaines), 0 sac et 4 cristaux ?',
      reponseAttendue: 304,
      aideAudioFr: 'Trois coffres de cent et quatre cristaux, sans aucun sac de dix.',
    },
    retourImmediatOk: 'Bravo ! 3 coffres, 0 sac et 4 cristaux font bien 304. Tu peux revenir librement au parcours CP.',
    retourImmediatAide: 'Pense au zéro des dizaines : 3 centaines, 0 dizaine, 4 unités s’écrit 304.',
  },
  {
    id: 'j01-pass-ce1-ce2',
    de: 'CE1',
    vers: 'CE2',
    boDestination2027: 'BO n° 41 du 31 octobre 2024 (Mathématiques Cycle 2 — CE2)',
    nouveauteUnique: 'Franchir 1 000 (10 centaines = 1 millier) et écrire 4 050',
    horsBilan: true,
    manipulationGuidee: '10 coffres de cent forment 1 caisse de mille (1 000). Exemple : 4 caisses et 5 sacs = 4 050.',
    essaiInedit: {
      consigne: 'Écris en chiffres le nombre composé de 2 milliers, 0 centaine, 3 dizaines et 0 unité.',
      reponseAttendue: 2030,
      aideAudioFr: 'Deux milliers et trois dizaines, avec zéro centaine et zéro unité.',
    },
    retourImmediatOk: 'Parfait ! 2 030 franchit le millier avec un zéro aux centaines. Tu restes sur ton parcours CE1.',
    retourImmediatAide: 'Écris 4 chiffres : 2 pour les milliers, 0 pour les centaines, 3 pour les dizaines et 0 pour les unités (2 030).',
  },
  {
    id: 'j01-pass-ce2-cm1',
    de: 'CE2',
    vers: 'CM1',
    boDestination2027: 'BO n° 16 du 17 avril 2025 (Mathématiques Cycle 3 — CM1)',
    nouveauteUnique: 'Lire et écrire un nombre à 6 chiffres par classes (exemple : 405 070)',
    horsBilan: true,
    manipulationGuidee: 'Sépare la classe des milliers et celle des unités simples : 405 milliers et 070 unités = 405 070.',
    essaiInedit: {
      consigne: 'Écris en chiffres : 302 milliers et 40 unités.',
      reponseAttendue: 302040,
      aideAudioFr: 'Trois cent deux milliers et quarante unités, en gardant trois chiffres dans la classe des unités.',
    },
    retourImmediatOk: 'Bravo ! 302 040 respecte les deux classes de 3 chiffres. Retour libre au CE2.',
    retourImmediatAide: 'La classe des unités simples s’écrit toujours sur 3 chiffres : 040, donc 302 040.',
  },
  {
    id: 'j01-pass-cm1-cm2',
    de: 'CM1',
    vers: 'CM2',
    boDestination2027: 'BO n° 16 du 17 avril 2025 (Mathématiques Cycle 3 — CM2)',
    nouveauteUnique: 'Découvrir la classe des millions pour comparer deux populations fictives de ports',
    horsBilan: true,
    manipulationGuidee: '1 000 milliers font 1 million (1 000 000). Exemple : 12 040 005 > 9 850 000.',
    essaiInedit: {
      consigne: 'Compare Port-Étoile (8 900 000) et Port-Brise (11 200 000) avec < ou >.',
      reponseAttendue: '<',
      aideAudioFr: 'Compare d’abord le nombre de millions : huit millions face à onze millions.',
    },
    retourImmediatOk: 'Exact ! 8 900 000 < 11 200 000. Ce résultat reste séparé de ton bilan CM1.',
    retourImmediatAide: '8 millions est plus petit que 11 millions, donc on choisit <.',
  },
  {
    id: 'j01-pass-cm2-6e',
    de: 'CM2',
    vers: '6e',
    boDestination2027: 'BO n° 16 du 17 avril 2025 (Mathématiques Cycle 3 — 6e)',
    nouveauteUnique: 'Introduire le milliard (1 000 millions = 1 000 000 000) sur une carte de populations fictives',
    horsBilan: true,
    manipulationGuidee: '1 000 millions forment 1 milliard : 1 000 000 000 (4 classes : milliards, millions, milliers, unités).',
    essaiInedit: {
      consigne: 'Écris en chiffres : 2 milliards (en utilisant 10 chiffres).',
      reponseAttendue: 2000000000,
      aideAudioFr: 'Deux milliards, c’est deux suivi de neuf zéros.',
    },
    retourImmediatOk: 'Bravo ! 2 000 000 000 ouvre la classe des milliards. Ton bilan CM2 reste inchangé.',
    retourImmediatAide: 'Un milliard s’écrit avec 9 zéros derrière le 1 ; deux milliards s’écrit 2 000 000 000.',
  },
] as const;

export function executerPasserelle(
  etatBilan: Readonly<EtatBilanClasse>,
  passerelleId: string,
  reponse: number | '<' | '>'
): ResultatPasserelle {
  const spec = J01_PASSERELLES.find((p) => p.id === passerelleId);
  if (!spec) {
    throw new Error(`Passerelle inconnue: ${passerelleId}`);
  }
  const reussi = reponse === spec.essaiInedit.reponseAttendue;
  return {
    passerelleId: spec.id,
    horsBilan: true,
    reussi,
    retourImmediat: reussi ? spec.retourImmediatOk : spec.retourImmediatAide,
    niveauCourantInchange: etatBilan.niveauCourant,
    retourLibreAutorise: true,
  };
}

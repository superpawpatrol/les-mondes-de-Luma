import { normaliserPoints, type PointGrille } from './planPerdu.js';

export type AtelierJ04Cm1 =
  | 'le-plan-perdu'
  | 'les-miroirs-du-palais'
  | 'le-chantier-sur-papier';

export type RelationDroites = 'paralleles' | 'perpendiculaires';

export interface DroiteVecteur {
  point: PointGrille;
  dx: number;
  dy: number;
}

export interface DefiJ04Cm1 {
  id: string;
  graine: number;
  competenceId: 'MA-CM1-GEO-01';
  atelier: AtelierJ04Cm1;
  periode: 'P1-P2' | 'P3' | 'P4-P5';
  phase: 'exemple_guide' | 'pratique' | 'transfert';
  titre: string;
  consigne: string;
  aideTexte: string;
  aideAudioTexte: string;
  fichePapierAssociee: string;
  /** Pour Le plan perdu : parallèles / perpendiculaires en orientations variées */
  relationAttendue?: RelationDroites;
  droiteReference?: DroiteVecteur;
  pointPassage?: PointGrille;
  /** Pour Les miroirs du palais : symétrie par rapport à un axe oblique y = x */
  modelePoints?: readonly PointGrille[];
  solutionsPointsValides?: readonly (readonly PointGrille[])[];
  /** Pour Le chantier sur papier : patrons valides du cube (plusieurs patrons acceptés) */
  patronsValidesIds?: readonly string[];
  patronInvalideExempleId?: string;
}

export interface ResultatEvaluationCm1 {
  valide: boolean;
  codeDiagnostic:
    | 'reussite'
    | 'fausse_parallele'
    | 'non_perpendiculaire'
    | 'axe_oblique_mal_applique'
    | 'faces_superposees'
    | 'erreur_reponse';
  message: string;
  indice: string;
  ecranValide: boolean;
  maniementInstrumentsPapierValide: false;
}

function lcg(seed: number): () => number {
  let state = (Math.abs(Math.trunc(seed)) % 2147483647) || 1;
  return () => {
    state = (state * 48271) % 2147483647;
    return state;
  };
}

export function sontParalleles(d1: DroiteVecteur, d2: DroiteVecteur): boolean {
  if ((d1.dx === 0 && d1.dy === 0) || (d2.dx === 0 && d2.dy === 0)) return false;
  return d1.dx * d2.dy - d1.dy * d2.dx === 0;
}

export function sontPerpendiculaires(d1: DroiteVecteur, d2: DroiteVecteur): boolean {
  if ((d1.dx === 0 && d1.dy === 0) || (d2.dx === 0 && d2.dy === 0)) return false;
  return d1.dx * d2.dx + d1.dy * d2.dy === 0;
}

export function symetriqueAxeObliqueYX(p: PointGrille): PointGrille {
  return { x: p.y, y: p.x };
}

/** Exemples de patrons valides du cube parmi les 11 patrons existants */
export const PATRONS_CUBE_VALIDES: readonly string[] = [
  'cube-croix-1-4-1',
  'cube-T-1-4-1',
  'cube-escalier-2-2-2',
  'cube-Z-1-4-1',
];

export function genererDefiJ04Cm1(
  atelier: AtelierJ04Cm1,
  graine: number,
  phase: DefiJ04Cm1['phase'] = 'pratique',
): DefiJ04Cm1 {
  const next = lcg(graine);

  if (atelier === 'le-plan-perdu') {
    const relationAttendue: RelationDroites =
      next() % 2 === 0 ? 'paralleles' : 'perpendiculaires';
    const vecteurs: readonly { dx: number; dy: number }[] = [
      { dx: 2, dy: 1 },
      { dx: 1, dy: 2 },
      { dx: 1, dy: 1 },
      { dx: 3, dy: 1 },
    ];
    const v = vecteurs[next() % vecteurs.length]!;
    const droiteReference: DroiteVecteur = { point: { x: 1, y: 1 }, dx: v.dx, dy: v.dy };
    const pointPassage: PointGrille = { x: 2, y: 4 };

    return {
      id: `j04-cm1-droites-${graine}`,
      graine,
      competenceId: 'MA-CM1-GEO-01',
      atelier,
      periode: 'P1-P2',
      phase,
      titre: `Le plan perdu — Tracer des droites ${relationAttendue}`,
      consigne: `La droite de référence est inclinée (vecteur ${v.dx}, ${v.dy}). Trace une droite ${relationAttendue === 'paralleles' ? 'parallèle' : 'perpendiculaire'} passant par le point (${pointPassage.x}, ${pointPassage.y}).`,
      aideTexte:
        relationAttendue === 'paralleles'
          ? 'Deux droites parallèles gardent toujours exactement le même écartement (même pente).'
          : 'Deux droites perpendiculaires se coupent en formant un angle droit (vérifie à l’équerre).',
      aideAudioTexte:
        relationAttendue === 'paralleles'
          ? 'Vérifie que l’écartement entre les deux droites reste constant.'
          : 'Utilise l’équerre pour vérifier l’angle droit au point de croisement.',
      fichePapierAssociee: 'docs/fiches/j04-cm1-fiche-manipulation.md',
      relationAttendue,
      droiteReference,
      pointPassage,
    };
  }

  if (atelier === 'les-miroirs-du-palais') {
    const off = next() % 2;
    const modele: PointGrille[] = [
      { x: 1 + off, y: 4 },
      { x: 2 + off, y: 5 },
      { x: 1 + off, y: 6 },
    ];
    return {
      id: `j04-cm1-sym-oblique-${graine}`,
      graine,
      competenceId: 'MA-CM1-GEO-01',
      atelier,
      periode: 'P3',
      phase,
      titre: 'Les miroirs du palais — Symétrie par rapport à un axe oblique',
      consigne:
        'L’axe du miroir est la diagonale oblique (y = x). Place les 3 sommets symétriques.',
      aideTexte:
        'Le segment qui relie un point et son symétrique est perpendiculaire à l’axe oblique.',
      aideAudioTexte:
        'Attention : l’axe est penché en diagonale. Ne glisse pas horizontalement les points.',
      fichePapierAssociee: 'docs/fiches/j04-cm1-fiche-manipulation.md',
      modelePoints: modele,
      solutionsPointsValides: [modele.map(symetriqueAxeObliqueYX)],
    };
  }

  // Atelier 3 : Le chantier sur papier — Étude de patrons du cube (plusieurs patrons valides)
  return {
    id: `j04-cm1-patrons-${graine}`,
    graine,
    competenceId: 'MA-CM1-GEO-01',
    atelier,
    periode: 'P4-P5',
    phase,
    titre: 'Le chantier sur papier — Étudier des patrons du cube',
    consigne:
      'Choisis un patron valide qui permet de plier un cube complet sans faces superposées (plusieurs patrons différents sont valides).',
    aideTexte:
      'Un cube a 6 faces carrées ; vérifie mentalement qu’aucune face ne retombe sur une autre au pliage.',
    aideAudioTexte:
      'Imagine le pliage des 6 carrés : chaque face doit fermer un côté différent du cube.',
    fichePapierAssociee: 'docs/fiches/j04-cm1-fiche-manipulation.md',
    patronsValidesIds: PATRONS_CUBE_VALIDES,
    patronInvalideExempleId: 'cube-invalide-U-superpose',
  };
}

export function creerParcoursCompletJ04Cm1(graineBase: number): DefiJ04Cm1[] {
  return [
    genererDefiJ04Cm1('le-plan-perdu', graineBase, 'exemple_guide'),
    genererDefiJ04Cm1('les-miroirs-du-palais', graineBase + 10, 'pratique'),
    genererDefiJ04Cm1('le-chantier-sur-papier', graineBase + 20, 'pratique'),
    genererDefiJ04Cm1('le-plan-perdu', graineBase + 31, 'transfert'),
    genererDefiJ04Cm1('le-chantier-sur-papier', graineBase + 40, 'transfert'),
  ];
}

export function evaluerDefiJ04Cm1(
  defi: DefiJ04Cm1,
  reponse: DroiteVecteur | readonly PointGrille[] | string,
): ResultatEvaluationCm1 {
  if (defi.atelier === 'le-plan-perdu' && defi.droiteReference && defi.relationAttendue) {
    if (typeof reponse === 'string' || Array.isArray(reponse)) {
      return {
        valide: false,
        codeDiagnostic: 'erreur_reponse',
        message: 'Trace une droite définie par un point et une direction.',
        indice: defi.aideTexte,
        ecranValide: false,
        maniementInstrumentsPapierValide: false,
      };
    }
    const d = reponse as DroiteVecteur;
    const ok =
      defi.relationAttendue === 'paralleles'
        ? sontParalleles(defi.droiteReference, d)
        : sontPerpendiculaires(defi.droiteReference, d);

    if (ok) {
      return {
        valide: true,
        codeDiagnostic: 'reussite',
        message: `Droites ${defi.relationAttendue} validées à l’écran !`,
        indice: 'Reproduis ce tracé sur papier uni avec règle et équerre (fiche CM1).',
        ecranValide: true,
        maniementInstrumentsPapierValide: false,
      };
    }
    return {
      valide: false,
      codeDiagnostic:
        defi.relationAttendue === 'paralleles' ? 'fausse_parallele' : 'non_perpendiculaire',
      message:
        defi.relationAttendue === 'paralleles'
          ? 'Ces deux droites finiraient par se couper : l’écartement n’est pas constant.'
          : 'L’angle formé par ces deux droites n’est pas un angle droit.',
      indice: defi.aideTexte,
      ecranValide: false,
      maniementInstrumentsPapierValide: false,
    };
  }

  if (defi.atelier === 'les-miroirs-du-palais' && defi.solutionsPointsValides) {
    if (!Array.isArray(reponse)) {
      return {
        valide: false,
        codeDiagnostic: 'erreur_reponse',
        message: 'Place les 3 sommets symétriques.',
        indice: defi.aideTexte,
        ecranValide: false,
        maniementInstrumentsPapierValide: false,
      };
    }
    const norm = normaliserPoints(reponse);
    if (defi.solutionsPointsValides.some((s) => normaliserPoints(s) === norm)) {
      return {
        valide: true,
        codeDiagnostic: 'reussite',
        message: 'Symétrie par rapport à l’axe oblique réussie !',
        indice: 'Vérifie par pliage sur la fiche papier CM1.',
        ecranValide: true,
        maniementInstrumentsPapierValide: false,
      };
    }
    return {
      valide: false,
      codeDiagnostic: 'axe_oblique_mal_applique',
      message: 'Attention : l’axe est oblique, le symétrique ne s’obtient pas en glissant horizontalement.',
      indice: defi.aideTexte,
      ecranValide: false,
      maniementInstrumentsPapierValide: false,
    };
  }

  if (defi.atelier === 'le-chantier-sur-papier' && defi.patronsValidesIds) {
    if (typeof reponse === 'string' && defi.patronsValidesIds.includes(reponse)) {
      return {
        valide: true,
        codeDiagnostic: 'reussite',
        message: 'Patron valide ! Ce patron permet bien de former un cube.',
        indice: 'Découpe et plie ce patron en vrai sur la fiche papier CM1.',
        ecranValide: true,
        maniementInstrumentsPapierValide: false,
      };
    }
    return {
      valide: false,
      codeDiagnostic: 'faces_superposees',
      message: 'Ce patron est impossible : deux faces se superposent au pliage.',
      indice: defi.aideTexte,
      ecranValide: false,
      maniementInstrumentsPapierValide: false,
    };
  }

  return {
    valide: false,
    codeDiagnostic: 'erreur_reponse',
    message: 'Essaie encore.',
    indice: defi.aideTexte,
    ecranValide: false,
    maniementInstrumentsPapierValide: false,
  };
}

import {
  estAngleDroit,
  normaliserPoints,
  symetriqueAxeVertical,
  type PointGrille,
} from './planPerdu.js';

export type AtelierJ04Ce1 =
  | 'le-plan-perdu'
  | 'les-miroirs-du-palais'
  | 'le-chantier-sur-papier';

export type PeriodeCe1 = 'P1-P2' | 'P3' | 'P4-P5';

export interface DefiJ04Ce1 {
  id: string;
  graine: number;
  competenceId: 'MA-CE1-GEO-01';
  atelier: AtelierJ04Ce1;
  periode: PeriodeCe1;
  phase: 'exemple_guide' | 'pratique' | 'transfert';
  titre: string;
  consigne: string;
  aideTexte: string;
  aideAudioTexte: string;
  fichePapierAssociee: string;
  orientationDegres: number;
  grilleLargeur: number;
  grilleHauteur: number;
  modelePoints: readonly PointGrille[];
  /** Accepte plusieurs constructions valides */
  solutionsValides: readonly (readonly PointGrille[])[];
  axeSymetrieX?: number;
  solideFacesAttendues?: { nom: string; facesPlanes: number; facesCourbes: number };
}

export interface ResultatEvaluationCe1 {
  valide: boolean;
  codeDiagnostic:
    | 'reussite'
    | 'decalage_quadrillage'
    | 'orientation_inhabituelle_ignoree'
    | 'confusion_translation_symetrie'
    | 'confusion_face_plane_courbe'
    | 'nombre_points_incomplet';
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

export function genererDefiJ04Ce1(
  atelier: AtelierJ04Ce1,
  graine: number,
  phase: DefiJ04Ce1['phase'] = 'pratique',
): DefiJ04Ce1 {
  const next = lcg(graine);

  if (atelier === 'le-plan-perdu') {
    const dx = next() % 2;
    const dy = next() % 2;
    const modele: PointGrille[] = [
      { x: 1 + dx, y: 1 + dy },
      { x: 3 + dx, y: 1 + dy },
      { x: 2 + dx, y: 3 + dy },
    ];
    const decaleValide: PointGrille[] = modele.map((p) => ({ x: p.x + 1, y: p.y }));

    return {
      id: `j04-ce1-plan-${graine}`,
      graine,
      competenceId: 'MA-CE1-GEO-01',
      atelier,
      periode: 'P1-P2',
      phase,
      titre: 'Le plan perdu — Reproduire une façade sur quadrillage',
      consigne:
        'Reproduis les 3 sommets de la façade sur le quadrillage (un décalage propre de 1 colonne vers la droite est aussi accepté).',
      aideTexte: 'Repère chaque sommet en comptant les nœuds horizontalement puis verticalement.',
      aideAudioTexte:
        'Compte les croisements du quadrillage pour placer chaque sommet de la façade au bon endroit.',
      fichePapierAssociee: 'docs/fiches/j04-ce1-fiche-manipulation.md',
      orientationDegres: 0,
      grilleLargeur: 7,
      grilleHauteur: 6,
      modelePoints: modele,
      solutionsValides: [modele, decaleValide],
    };
  }

  if (atelier === 'les-miroirs-du-palais') {
    const estSymetrie = next() % 2 === 0;
    if (!estSymetrie) {
      const offX = next() % 2;
      const a: PointGrille = { x: 1 + offX, y: 2 };
      const c: PointGrille = { x: 3 + offX, y: 4 };
      const s1: PointGrille = { x: 3 + offX, y: 2 };
      const s2: PointGrille = { x: 1 + offX, y: 4 };
      return {
        id: `j04-ce1-angle-${graine}`,
        graine,
        competenceId: 'MA-CE1-GEO-01',
        atelier,
        periode: 'P3',
        phase,
        titre: 'Les miroirs du palais — Angle droit en orientation inhabituelle',
        consigne:
          'La figure est tournée à 45°. Place un sommet qui forme un angle droit avec les deux points bleus.',
        aideTexte:
          'Deux solutions existent : de part et d’autre du segment incliné. Vérifie avec le gabarit d’équerre.',
        aideAudioTexte:
          'Même tournée, la figure possède un angle droit que tu peux vérifier avec ton gabarit.',
        fichePapierAssociee: 'docs/fiches/j04-ce1-fiche-manipulation.md',
        orientationDegres: 45,
        grilleLargeur: 6,
        grilleHauteur: 6,
        modelePoints: [a, c],
        solutionsValides: [[s1], [s2]],
      };
    }

    const axeX = 3;
    const y1 = 1 + (next() % 2);
    const y2 = 3 + (next() % 2);
    const modele: PointGrille[] = [
      { x: 1, y: y1 },
      { x: 2, y: y2 },
    ];
    return {
      id: `j04-ce1-sym-${graine}`,
      graine,
      competenceId: 'MA-CE1-GEO-01',
      atelier,
      periode: 'P4-P5',
      phase,
      titre: 'Les miroirs du palais — Symétrie par pliage',
      consigne:
        'Place les 2 points symétriques par rapport à l’axe bleu, comme si tu pliais la feuille.',
      aideTexte:
        'Chaque point symétrique se trouve à la même distance de l’axe bleu, de l’autre côté.',
      aideAudioTexte:
        'Plie mentalement la feuille sur l’axe bleu : un point proche de l’axe reste proche de l’axe.',
      fichePapierAssociee: 'docs/fiches/j04-ce1-fiche-manipulation.md',
      orientationDegres: 0,
      grilleLargeur: 7,
      grilleHauteur: 6,
      axeSymetrieX: axeX,
      modelePoints: modele,
      solutionsValides: [modele.map((p) => symetriqueAxeVertical(p, axeX))],
    };
  }

  // Atelier 3 : Le chantier sur papier (réinvestissement solides usuels + lien fiche papier)
  const solides = [
    { nom: 'cube', facesPlanes: 6, facesCourbes: 0 },
    { nom: 'pavé droit', facesPlanes: 6, facesCourbes: 0 },
    { nom: 'cylindre', facesPlanes: 2, facesCourbes: 1 },
    { nom: 'boule', facesPlanes: 0, facesCourbes: 1 },
  ];
  const choisi = solides[next() % solides.length]!;
  return {
    id: `j04-ce1-chantier-${graine}`,
    graine,
    competenceId: 'MA-CE1-GEO-01',
    atelier,
    periode: 'P4-P5',
    phase,
    titre: 'Le chantier sur papier — Faces planes et faces courbes',
    consigne: `Observe le solide « ${choisi.nom} » : place le point correspondant à (${choisi.facesPlanes} faces planes, ${choisi.facesCourbes} face(s) courbe(s)), puis confirme par manipulation réelle.`,
    aideTexte: 'Une face plane peut glisser à plat sur la table ; une face courbe peut rouler.',
    aideAudioTexte:
      'Demande-toi quelles faces du solide sont plates et lesquelles sont arrondies.',
    fichePapierAssociee: 'docs/fiches/j04-ce1-fiche-manipulation.md',
    orientationDegres: 0,
    grilleLargeur: 7,
    grilleHauteur: 3,
    modelePoints: [],
    solutionsValides: [[{ x: choisi.facesPlanes, y: choisi.facesCourbes }]],
    solideFacesAttendues: choisi,
  };
}

export function creerParcoursCompletJ04Ce1(graineBase: number): DefiJ04Ce1[] {
  return [
    genererDefiJ04Ce1('le-plan-perdu', graineBase, 'exemple_guide'),
    genererDefiJ04Ce1('les-miroirs-du-palais', graineBase + 10, 'pratique'),
    genererDefiJ04Ce1('les-miroirs-du-palais', graineBase + 11, 'pratique'),
    genererDefiJ04Ce1('le-chantier-sur-papier', graineBase + 20, 'transfert'),
    genererDefiJ04Ce1('le-plan-perdu', graineBase + 30, 'transfert'),
  ];
}

export function evaluerDefiJ04Ce1(
  defi: DefiJ04Ce1,
  reponsePoints: readonly PointGrille[],
): ResultatEvaluationCe1 {
  const attendu = defi.solutionsValides[0]?.length ?? 0;
  if (reponsePoints.length !== attendu) {
    return {
      valide: false,
      codeDiagnostic: 'nombre_points_incomplet',
      message: `Place exactement ${attendu} point(s) pour valider ce défi.`,
      indice: defi.aideTexte,
      ecranValide: false,
      maniementInstrumentsPapierValide: false,
    };
  }

  const norm = normaliserPoints(reponsePoints);
  if (defi.solutionsValides.some((s) => normaliserPoints(s) === norm)) {
    return {
      valide: true,
      codeDiagnostic: 'reussite',
      message: 'Bravo ! Construction validée à l’écran.',
      indice: 'Pour valider le geste réel (pliage ou gabarit), utilise la fiche papier CE1.',
      ecranValide: true,
      maniementInstrumentsPapierValide: false,
    };
  }

  if (defi.atelier === 'les-miroirs-du-palais' && defi.axeSymetrieX !== undefined) {
    const trans = defi.modelePoints.map((p) => ({ x: p.x + 3, y: p.y }));
    if (normaliserPoints(trans) === norm) {
      return {
        valide: false,
        codeDiagnostic: 'confusion_translation_symetrie',
        message: 'Attention : tu as glissé les points au lieu de les plier par rapport à l’axe.',
        indice: defi.aideTexte,
        ecranValide: false,
        maniementInstrumentsPapierValide: false,
      };
    }
  }

  if (defi.atelier === 'les-miroirs-du-palais' && defi.orientationDegres === 45) {
    const [a, c] = defi.modelePoints;
    const candidat = reponsePoints[0];
    if (a && c && candidat && !estAngleDroit(a, candidat, c)) {
      return {
        valide: false,
        codeDiagnostic: 'orientation_inhabituelle_ignoree',
        message: 'Ce sommet ne forme pas un angle droit.',
        indice: defi.aideTexte,
        ecranValide: false,
        maniementInstrumentsPapierValide: false,
      };
    }
  }

  if (defi.atelier === 'le-chantier-sur-papier') {
    return {
      valide: false,
      codeDiagnostic: 'confusion_face_plane_courbe',
      message: 'Vérifie le nombre de faces planes et de faces courbes de ce solide.',
      indice: defi.aideTexte,
      ecranValide: false,
      maniementInstrumentsPapierValide: false,
    };
  }

  return {
    valide: false,
    codeDiagnostic: 'decalage_quadrillage',
    message: 'Un sommet est décalé sur le quadrillage.',
    indice: defi.aideTexte,
    ecranValide: false,
    maniementInstrumentsPapierValide: false,
  };
}

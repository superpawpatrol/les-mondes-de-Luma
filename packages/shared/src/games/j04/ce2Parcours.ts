import { normaliserPoints, symetriqueAxeVertical, type PointGrille } from './planPerdu.js';

export type AtelierJ04Ce2 =
  | 'le-plan-perdu'
  | 'les-miroirs-du-palais'
  | 'le-chantier-sur-papier';

export type FigureCe2 = 'carre' | 'rectangle' | 'losange' | 'triangle_rectangle' | 'cercle';
export type SolideCe2 = 'cube' | 'pave_droit' | 'prisme_droit' | 'pyramide' | 'cylindre';

export interface DefiJ04Ce2 {
  id: string;
  graine: number;
  competenceId: 'MA-CE2-GEO-01';
  atelier: AtelierJ04Ce2;
  periode: 'P1-P2' | 'P3' | 'P4-P5';
  phase: 'exemple_guide' | 'pratique' | 'transfert';
  titre: string;
  consigne: string;
  aideTexte: string;
  aideAudioTexte: string;
  fichePapierAssociee: string;
  /** Pour Le plan perdu : décrire une figure à un partenaire (jeu du portrait) */
  figureCible?: FigureCe2;
  orientationDegres?: number;
  indicesMessage?: readonly string[];
  descriptionsValides?: readonly string[];
  /** Pour Les miroirs du palais : symétrie axiale sur quadrillage */
  axeSymetrieX?: number;
  modelePoints?: readonly PointGrille[];
  solutionsPointsValides?: readonly (readonly PointGrille[])[];
  /** Pour Le chantier sur papier : reconnaître un solide à partir de ses faces */
  descriptionFaces?: string;
  solideAttendu?: SolideCe2;
}

export interface ResultatEvaluationCe2 {
  valide: boolean;
  codeDiagnostic:
    | 'reussite'
    | 'description_ambigue'
    | 'confusion_translation_symetrie'
    | 'confusion_faces_solide'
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

export function genererDefiJ04Ce2(
  atelier: AtelierJ04Ce2,
  graine: number,
  phase: DefiJ04Ce2['phase'] = 'pratique',
): DefiJ04Ce2 {
  const next = lcg(graine);

  if (atelier === 'le-plan-perdu') {
    const catalogue: {
      figure: FigureCe2;
      orientation: number;
      indices: string[];
      descriptionsValides: string[];
    }[] = [
      {
        figure: 'carre',
        orientation: 45,
        indices: ['4 côtés égaux', '4 angles droits'],
        descriptionsValides: [
          '4 côtés égaux et 4 angles droits',
          'quadrilatère à 4 angles droits et 4 côtés de même longueur',
        ],
      },
      {
        figure: 'rectangle',
        orientation: 30,
        indices: ['4 angles droits', 'côtés opposés égaux'],
        descriptionsValides: [
          '4 angles droits et côtés opposés égaux',
          'quadrilatère à 4 angles droits',
        ],
      },
      {
        figure: 'triangle_rectangle',
        orientation: 60,
        indices: ['3 côtés', '1 angle droit'],
        descriptionsValides: ['3 côtés et 1 angle droit', 'triangle avec un angle droit'],
      },
      {
        figure: 'losange',
        orientation: 0,
        indices: ['4 côtés égaux', 'sans angle droit obligatoire'],
        descriptionsValides: [
          '4 côtés égaux sans angle droit',
          'quadrilatère à 4 côtés de même longueur',
        ],
      },
      {
        figure: 'cercle',
        orientation: 0,
        indices: ['un centre', 'un rayon constant'],
        descriptionsValides: [
          'ensemble des points à même distance du centre',
          'figure définie par son centre et son rayon',
        ],
      },
    ];
    const item = catalogue[next() % catalogue.length]!;

    return {
      id: `j04-ce2-portrait-${graine}`,
      graine,
      competenceId: 'MA-CE2-GEO-01',
      atelier,
      periode: 'P3',
      phase,
      titre: 'Le plan perdu — Décrire une figure à un partenaire',
      consigne: `Écris ou choisis le message géométrique exact pour faire reconstruire ce « ${item.figure} » (orienté à ${item.orientation}°) sans ambiguïté.`,
      aideTexte:
        'Précise le nombre de côtés, les égalités de longueurs et les angles droits (ou centre et rayon pour un cercle).',
      aideAudioTexte:
        'Pour qu’un partenaire reconstruise la bonne figure sans la voir, donne ses propriétés géométriques précises.',
      fichePapierAssociee: 'docs/fiches/j04-ce2-fiche-manipulation.md',
      figureCible: item.figure,
      orientationDegres: item.orientation,
      indicesMessage: item.indices,
      descriptionsValides: item.descriptionsValides,
    };
  }

  if (atelier === 'les-miroirs-du-palais') {
    const axeX = 4;
    const y1 = 1 + (next() % 2);
    const y2 = 3 + (next() % 2);
    const y3 = 5;
    const modele: PointGrille[] = [
      { x: 1, y: y1 },
      { x: 3, y: y2 },
      { x: 2, y: y3 },
    ];
    return {
      id: `j04-ce2-sym-${graine}`,
      graine,
      competenceId: 'MA-CE2-GEO-01',
      atelier,
      periode: 'P4-P5',
      phase,
      titre: 'Les miroirs du palais — Symétrie axiale sur quadrillage',
      consigne:
        'Complète la figure symétrique en plaçant les 3 sommets miroirs par rapport à l’axe vertical bleu.',
      aideTexte:
        'Compte le nombre de carreaux entre chaque sommet et l’axe bleu, puis reporte la même distance de l’autre côté.',
      aideAudioTexte:
        'Mesure la distance de chaque sommet jusqu’à l’axe bleu et reporte-la exactement de l’autre côté.',
      fichePapierAssociee: 'docs/fiches/j04-ce2-fiche-manipulation.md',
      axeSymetrieX: axeX,
      modelePoints: modele,
      solutionsPointsValides: [modele.map((p) => symetriqueAxeVertical(p, axeX))],
    };
  }

  // Atelier 3 : Le chantier sur papier — Reconnaître des solides à partir de leurs faces
  const solidesFaces: { solide: SolideCe2; faces: string }[] = [
    { solide: 'cube', faces: '6 faces carrées identiques' },
    { solide: 'pave_droit', faces: '6 faces rectangulaires (dont éventuellement 2 carrées)' },
    { solide: 'pyramide', faces: '1 face carrée et 4 faces triangulaires' },
    { solide: 'prisme_droit', faces: '2 faces triangulaires et 3 faces rectangulaires' },
    { solide: 'cylindre', faces: '2 faces planes circulaires (disques) et 1 surface courbe' },
  ];
  const choisi = solidesFaces[next() % solidesFaces.length]!;
  return {
    id: `j04-ce2-solide-${graine}`,
    graine,
    competenceId: 'MA-CE2-GEO-01',
    atelier,
    periode: 'P4-P5',
    phase,
    titre: 'Le chantier sur papier — Reconnaître un solide à partir de ses faces',
    consigne: `Quel solide possède : ${choisi.faces} ?`,
    aideTexte: 'Observe la forme et le nombre de chaque empreinte de face.',
    aideAudioTexte:
      'Imagine les empreintes que laisseraient toutes les faces du solide sur une feuille.',
    fichePapierAssociee: 'docs/fiches/j04-ce2-fiche-manipulation.md',
    descriptionFaces: choisi.faces,
    solideAttendu: choisi.solide,
  };
}

export function creerParcoursCompletJ04Ce2(graineBase: number): DefiJ04Ce2[] {
  return [
    genererDefiJ04Ce2('le-plan-perdu', graineBase, 'exemple_guide'),
    genererDefiJ04Ce2('les-miroirs-du-palais', graineBase + 10, 'pratique'),
    genererDefiJ04Ce2('le-chantier-sur-papier', graineBase + 20, 'pratique'),
    genererDefiJ04Ce2('le-plan-perdu', graineBase + 30, 'transfert'),
    genererDefiJ04Ce2('le-chantier-sur-papier', graineBase + 40, 'transfert'),
  ];
}

export function evaluerDefiJ04Ce2(
  defi: DefiJ04Ce2,
  reponse: string | readonly PointGrille[],
): ResultatEvaluationCe2 {
  if (defi.atelier === 'le-plan-perdu' && defi.descriptionsValides) {
    if (typeof reponse !== 'string') {
      return {
        valide: false,
        codeDiagnostic: 'description_ambigue',
        message: 'Choisis ou rédige un message texte pour ton partenaire.',
        indice: defi.aideTexte,
        ecranValide: false,
        maniementInstrumentsPapierValide: false,
      };
    }
    const clean = reponse.trim().toLowerCase();
    const ok = defi.descriptionsValides.some((d) => d.toLowerCase() === clean);
    if (ok) {
      return {
        valide: true,
        codeDiagnostic: 'reussite',
        message: 'Message précis ! Ton partenaire a reconstruit la bonne figure.',
        indice: 'Teste aussi ce jeu du portrait à l’oral avec un adulte (fiche CE2).',
        ecranValide: true,
        maniementInstrumentsPapierValide: false,
      };
    }
    return {
      valide: false,
      codeDiagnostic: 'description_ambigue',
      message: 'Ton message est trop imprécis : plusieurs figures différentes correspondent.',
      indice: defi.aideTexte,
      ecranValide: false,
      maniementInstrumentsPapierValide: false,
    };
  }

  if (
    defi.atelier === 'les-miroirs-du-palais' &&
    defi.solutionsPointsValides &&
    defi.modelePoints &&
    defi.axeSymetrieX !== undefined
  ) {
    if (typeof reponse === 'string') {
      return {
        valide: false,
        codeDiagnostic: 'erreur_reponse',
        message: 'Place les 3 sommets symétriques sur le quadrillage.',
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
        message: 'Symétrie exacte ! Le miroir du palais est restauré.',
        indice: 'Confirme le tracé sur papier quadrillé avec une règle.',
        ecranValide: true,
        maniementInstrumentsPapierValide: false,
      };
    }
    const translation = defi.modelePoints.map((p) => ({ x: p.x + 4, y: p.y }));
    if (normaliserPoints(translation) === norm) {
      return {
        valide: false,
        codeDiagnostic: 'confusion_translation_symetrie',
        message: 'Tu as translaté la figure au lieu de la renverser par symétrie.',
        indice: defi.aideTexte,
        ecranValide: false,
        maniementInstrumentsPapierValide: false,
      };
    }
    return {
      valide: false,
      codeDiagnostic: 'erreur_reponse',
      message: 'Vérifie la distance de chaque sommet à l’axe bleu.',
      indice: defi.aideTexte,
      ecranValide: false,
      maniementInstrumentsPapierValide: false,
    };
  }

  if (defi.atelier === 'le-chantier-sur-papier' && defi.solideAttendu) {
    if (reponse === defi.solideAttendu) {
      return {
        valide: true,
        codeDiagnostic: 'reussite',
        message: 'Bravo ! Tu as identifié le solide à partir de ses faces.',
        indice: 'Réalise les empreintes des faces sur papier (fiche CE2).',
        ecranValide: true,
        maniementInstrumentsPapierValide: false,
      };
    }
    return {
      valide: false,
      codeDiagnostic: 'confusion_faces_solide',
      message: 'Ce solide n’a pas exactement ces faces.',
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

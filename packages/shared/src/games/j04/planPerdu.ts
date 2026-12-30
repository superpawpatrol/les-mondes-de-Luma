export type NiveauJ04 = 'CP' | 'CE1' | 'CE2' | 'CM1' | 'CM2' | '6e';

export interface PointGrille {
  x: number;
  y: number;
}

export interface SegmentGrille {
  a: PointGrille;
  b: PointGrille;
}

export type ModeAtelierPlanPerdu =
  | 'reproduction_facade'
  | 'angle_droit_oriente'
  | 'symetrie_pliage';

export interface DefiPlanPerduCe1 {
  id: string;
  graine: number;
  competenceId: 'MA-CE1-GEO-01';
  atelier: 'le-plan-perdu';
  phase: 'demonstration' | 'action' | 'transfert';
  mode: ModeAtelierPlanPerdu;
  titre: string;
  consigne: string;
  aideTexte: string;
  aideAudioTexte: string;
  fichePapierAssociee: string;
  zoomAutorise: readonly number[];
  grilleLargeur: number;
  grilleHauteur: number;
  orientationDegres: number;
  modelePoints: readonly PointGrille[];
  /** Ensembles de points acceptés (accepte plusieurs constructions valides) */
  solutionsValides: readonly (readonly PointGrille[])[];
  /** Axe de symétrie optionnel (x = axeVertical) */
  axeSymetrieX?: number;
  /** Sommet d'angle droit attendu si mode === 'angle_droit_oriente' */
  angleDroitSommet?: PointGrille;
}

export interface ResultatEvaluationPlanPerdu {
  valide: boolean;
  codeDiagnostic:
    | 'reussite'
    | 'orientation_inhabituelle_ignoree'
    | 'confusion_translation_symetrie'
    | 'decalage_quadrillage'
    | 'nombre_points_incomplet';
  message: string;
  indice: string;
  ecranValide: boolean;
  /** Règle prioritaire : une réussite à l'écran ne valide jamais le maniement réel des instruments */
  maniementInstrumentsPapierValide: false;
}

export interface EtatMondePalaisCristal {
  ailesReconstruites: number;
  zoomPourcent: number;
  modeCalme: boolean;
  suiviAutorise: boolean;
  modeAccompagne: boolean;
  derniereRepriseSansDonneesSensibles: {
    defiIndex: number;
    defiId: string;
    ailesReconstruites: number;
  };
}

export function normaliserPoints(points: readonly PointGrille[]): string {
  return [...points]
    .map((p) => `${Math.round(p.x)},${Math.round(p.y)}`)
    .sort()
    .join('|');
}

export function estAngleDroit(a: PointGrille, sommet: PointGrille, c: PointGrille): boolean {
  const vx1 = a.x - sommet.x;
  const vy1 = a.y - sommet.y;
  const vx2 = c.x - sommet.x;
  const vy2 = c.y - sommet.y;
  const norm1 = vx1 * vx1 + vy1 * vy1;
  const norm2 = vx2 * vx2 + vy2 * vy2;
  if (norm1 === 0 || norm2 === 0) return false;
  return vx1 * vx2 + vy1 * vy2 === 0;
}

export function symetriqueAxeVertical(p: PointGrille, axeX: number): PointGrille {
  return { x: 2 * axeX - p.x, y: p.y };
}

export function creerMissionCe1PlanPerdu(graine: number): DefiPlanPerduCe1[] {
  const offset = Math.abs(Math.trunc(graine)) % 2;

  const demo: DefiPlanPerduCe1 = {
    id: `j04-ce1-demo-${graine}`,
    graine,
    competenceId: 'MA-CE1-GEO-01',
    atelier: 'le-plan-perdu',
    phase: 'demonstration',
    mode: 'reproduction_facade',
    titre: 'Démonstration — La façade de cristal',
    consigne:
      'Observe les 3 sommets lumineux du modèle à gauche. Reproduis exactement les mêmes 3 sommets sur le quadrillage de droite.',
    aideTexte: 'Compte les nœuds à partir du bord gauche, puis de bas en haut.',
    aideAudioTexte:
      'Pour reproduire la façade, compte les croisements du quadrillage en partant du coin en bas à gauche.',
    fichePapierAssociee: 'Fiche CE1 — Pliage et gabarit d’angle droit sur papier quadrillé',
    zoomAutorise: [100, 150, 200],
    grilleLargeur: 6,
    grilleHauteur: 6,
    orientationDegres: 0,
    modelePoints: [
      { x: 1, y: 1 },
      { x: 3, y: 1 },
      { x: 2, y: 3 },
    ],
    solutionsValides: [
      [
        { x: 1, y: 1 },
        { x: 3, y: 1 },
        { x: 2, y: 3 },
      ],
      [
        { x: 2, y: 1 },
        { x: 4, y: 1 },
        { x: 3, y: 3 },
      ],
    ],
  };

  const actionAngleDroit: DefiPlanPerduCe1 = {
    id: `j04-ce1-angle-${graine}`,
    graine: graine + 1,
    competenceId: 'MA-CE1-GEO-01',
    atelier: 'le-plan-perdu',
    phase: 'action',
    mode: 'angle_droit_oriente',
    titre: 'Action — L’angle droit tourné',
    consigne:
      'Cette pierre de cristal est posée en biais (tournée de 45°). Place le sommet qui forme un angle droit avec les deux points déjà posés.',
    aideTexte:
      'Un angle droit reste un angle droit même quand la figure est tournée. Vérifie avec le gabarit d’équerre.',
    aideAudioTexte:
      'Même tournée en biais, une équerre permet de vérifier si deux segments forment un angle droit.',
    fichePapierAssociee: 'Fiche CE1 — Fabriquer et utiliser un gabarit d’angle droit par pliage',
    zoomAutorise: [100, 150, 200],
    grilleLargeur: 6,
    grilleHauteur: 6,
    orientationDegres: 45,
    modelePoints: [
      { x: 1 + offset, y: 2 },
      { x: 3 + offset, y: 4 },
    ],
    // Deux constructions valides : sommet au-dessus ou au-dessous de la diagonale
    solutionsValides: [
      [{ x: 3 + offset, y: 2 }],
      [{ x: 1 + offset, y: 4 }],
    ],
    angleDroitSommet: { x: 3 + offset, y: 2 },
  };

  const transfertSymetrie: DefiPlanPerduCe1 = {
    id: `j04-ce1-sym-${graine}`,
    graine: graine + 2,
    competenceId: 'MA-CE1-GEO-01',
    atelier: 'le-plan-perdu',
    phase: 'transfert',
    mode: 'symetrie_pliage',
    titre: 'Transfert — Le miroir par pliage',
    consigne:
      'L’axe bleu représente le pli du palais. Place les 2 points symétriques de ceux de gauche comme si tu pliais la feuille sur l’axe.',
    aideTexte:
      'Un point symétrique est à la même distance de l’axe, de l’autre côté, sur la même ligne horizontale.',
    aideAudioTexte:
      'Imagine que tu plies le plan le long de la ligne bleue : chaque point vient se poser à la même distance de l’autre côté.',
    fichePapierAssociee: 'Fiche CE1 — Chercher un axe de symétrie par pliage réel sur papier',
    zoomAutorise: [100, 150, 200],
    grilleLargeur: 7,
    grilleHauteur: 6,
    orientationDegres: 0,
    axeSymetrieX: 3,
    modelePoints: [
      { x: 1, y: 2 },
      { x: 2, y: 4 },
    ],
    solutionsValides: [
      [
        symetriqueAxeVertical({ x: 1, y: 2 }, 3),
        symetriqueAxeVertical({ x: 2, y: 4 }, 3),
      ],
    ],
  };

  return [demo, actionAngleDroit, transfertSymetrie];
}

export function evaluerReponsePlanPerdu(
  defi: DefiPlanPerduCe1,
  reponsePoints: readonly PointGrille[],
): ResultatEvaluationPlanPerdu {
  const attenduCount = defi.solutionsValides[0]?.length ?? 0;
  if (reponsePoints.length !== attenduCount) {
    return {
      valide: false,
      codeDiagnostic: 'nombre_points_incomplet',
      message: `Il faut placer exactement ${attenduCount} point(s) sur le quadrillage.`,
      indice: defi.aideTexte,
      ecranValide: false,
      maniementInstrumentsPapierValide: false,
    };
  }

  const normReponse = normaliserPoints(reponsePoints);
  const estValide = defi.solutionsValides.some(
    (sol) => normaliserPoints(sol) === normReponse,
  );

  if (estValide) {
    return {
      valide: true,
      codeDiagnostic: 'reussite',
      message: 'Construction validée à l’écran ! Une aile du palais de cristal s’illumine.',
      indice:
        'Pense à confirmer le pliage ou le gabarit d’angle droit sur la fiche papier associée.',
      ecranValide: true,
      maniementInstrumentsPapierValide: false,
    };
  }

  if (defi.mode === 'symetrie_pliage' && defi.axeSymetrieX !== undefined) {
    // Détection de l'erreur typique : translation simple au lieu de symétrie par pliage
    const translationSimple = defi.modelePoints.map((p) => ({
      x: p.x + 3,
      y: p.y,
    }));
    if (normaliserPoints(translationSimple) === normReponse) {
      return {
        valide: false,
        codeDiagnostic: 'confusion_translation_symetrie',
        message: 'Tu as glissé la figure au lieu de la retourner par pliage.',
        indice:
          'Le point le plus proche de l’axe bleu doit rester le plus proche de l’axe de l’autre côté.',
        ecranValide: false,
        maniementInstrumentsPapierValide: false,
      };
    }
  }

  if (defi.mode === 'angle_droit_oriente') {
    return {
      valide: false,
      codeDiagnostic: 'orientation_inhabituelle_ignoree',
      message: 'Ce sommet ne forme pas un angle droit avec les deux points donnés.',
      indice: defi.aideTexte,
      ecranValide: false,
      maniementInstrumentsPapierValide: false,
    };
  }

  return {
    valide: false,
    codeDiagnostic: 'decalage_quadrillage',
    message: 'Un ou plusieurs sommets sont décalés sur le quadrillage.',
    indice: defi.aideTexte,
    ecranValide: false,
    maniementInstrumentsPapierValide: false,
  };
}

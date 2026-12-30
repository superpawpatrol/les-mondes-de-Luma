import type { PointGrille } from './planPerdu.js';

export type AtelierJ04Cp =
  | 'le-plan-perdu'
  | 'les-miroirs-du-palais'
  | 'le-chantier-sur-papier';

export type DirectionPas = 'haut' | 'bas' | 'droite' | 'gauche';
export type FormePlaneCp = 'carre' | 'rectangle' | 'triangle' | 'disque';
export type SolideCp = 'cube' | 'pave_droit' | 'boule' | 'cylindre' | 'cone' | 'pyramide';

export interface DefiJ04Cp {
  id: string;
  graine: number;
  competenceId: 'MA-CP-GEO-01';
  atelier: AtelierJ04Cp;
  periode: 'P1-P2' | 'P3-P4' | 'P5';
  phase: 'exemple_guide' | 'pratique' | 'transfert';
  titre: string;
  consigneOrale: string;
  aideAudioTexte: string;
  fichePapierAssociee: string;
  /** Pour Le plan perdu : parcours quadrillé */
  depart?: PointGrille;
  pas?: readonly DirectionPas[];
  arriveeAttendue?: PointGrille;
  /** Pour Les miroirs du palais : tri de formes en orientation inhabituelle */
  formeAttendue?: FormePlaneCp;
  orientationDegres?: number;
  choixFormes?: readonly FormePlaneCp[];
  /** Pour Le chantier sur papier : reconnaissance de solides manipulés */
  solideAttendu?: SolideCp;
  choixSolides?: readonly SolideCp[];
}

export interface ResultatEvaluationCp {
  valide: boolean;
  codeDiagnostic:
    | 'reussite'
    | 'inversion_droite_gauche'
    | 'rejet_carre_tourne'
    | 'confusion_plan_solide'
    | 'erreur_parcours'
    | 'erreur_choix';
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

export function appliquerParcoursCp(
  depart: PointGrille,
  pas: readonly DirectionPas[],
): PointGrille {
  return pas.reduce<PointGrille>(
    (pos, dir) => {
      if (dir === 'droite') return { x: pos.x + 1, y: pos.y };
      if (dir === 'gauche') return { x: pos.x - 1, y: pos.y };
      if (dir === 'haut') return { x: pos.x, y: pos.y + 1 };
      return { x: pos.x, y: pos.y - 1 };
    },
    { ...depart },
  );
}

export function genererDefiJ04Cp(
  atelier: AtelierJ04Cp,
  graine: number,
  phase: DefiJ04Cp['phase'] = 'pratique',
): DefiJ04Cp {
  const next = lcg(graine);

  if (atelier === 'le-plan-perdu') {
    const depart: PointGrille = { x: 1 + (next() % 2), y: 1 + (next() % 2) };
    const sequences: readonly (readonly DirectionPas[])[] = [
      ['droite', 'droite', 'haut'],
      ['haut', 'droite', 'haut'],
      ['droite', 'haut', 'droite'],
      ['haut', 'haut', 'droite'],
    ];
    const pas = sequences[next() % sequences.length]!;
    const arriveeAttendue = appliquerParcoursCp(depart, pas);

    return {
      id: `j04-cp-parcours-${graine}`,
      graine,
      competenceId: 'MA-CP-GEO-01',
      atelier,
      periode: 'P3-P4',
      phase,
      titre: 'Le plan perdu — Suivre un parcours quadrillé',
      consigneOrale: `Pars de la case lumineuse et suis les flèches : ${pas.join(', ')}.`,
      aideAudioTexte: 'Avance une case après l’autre dans le sens de chaque flèche.',
      fichePapierAssociee: 'docs/fiches/j04-cp-fiche-manipulation.md',
      depart,
      pas,
      arriveeAttendue,
    };
  }

  if (atelier === 'les-miroirs-du-palais') {
    const formes: readonly FormePlaneCp[] = ['carre', 'rectangle', 'triangle', 'disque'];
    const formeAttendue = formes[next() % formes.length]!;
    const orientations = [0, 30, 45, 60];
    const orientationDegres = orientations[next() % orientations.length]!;

    return {
      id: `j04-cp-formes-${graine}`,
      graine,
      competenceId: 'MA-CP-GEO-01',
      atelier,
      periode: 'P1-P2',
      phase,
      titre: 'Les miroirs du palais — Trier des formes tournées',
      consigneOrale: `Trouve la famille de cette pierre de cristal même si elle est tournée (${orientationDegres}°).`,
      aideAudioTexte:
        'Un carré reste un carré même posé sur une pointe : il a 4 côtés égaux et 4 coins carrés.',
      fichePapierAssociee: 'docs/fiches/j04-cp-fiche-manipulation.md',
      formeAttendue,
      orientationDegres,
      choixFormes: formes,
    };
  }

  // Atelier 3 : Le chantier sur papier (solides manipulés)
  const solides: readonly SolideCp[] = ['cube', 'pave_droit', 'boule', 'cylindre'];
  const solideAttendu = solides[next() % solides.length]!;
  return {
    id: `j04-cp-solides-${graine}`,
    graine,
    competenceId: 'MA-CP-GEO-01',
    atelier,
    periode: 'P3-P4',
    phase,
    titre: 'Le chantier sur papier — Reconnaître un solide manipulé',
    consigneOrale:
      'Observe cet objet du palais en volume et associe-le à sa famille de solide, puis touche un vrai objet identique.',
    aideAudioTexte:
      'Regarde si l’objet a des faces plates, s’il roule comme une balle ou s’il ressemble à un dé.',
    fichePapierAssociee: 'docs/fiches/j04-cp-fiche-manipulation.md',
    solideAttendu,
    choixSolides: solides,
  };
}

export function creerParcoursCompletJ04Cp(graineBase: number): DefiJ04Cp[] {
  return [
    genererDefiJ04Cp('le-plan-perdu', graineBase, 'exemple_guide'),
    genererDefiJ04Cp('les-miroirs-du-palais', graineBase + 10, 'pratique'),
    genererDefiJ04Cp('les-miroirs-du-palais', graineBase + 11, 'pratique'),
    genererDefiJ04Cp('le-chantier-sur-papier', graineBase + 20, 'transfert'),
    genererDefiJ04Cp('le-plan-perdu', graineBase + 30, 'transfert'),
  ];
}

export function evaluerDefiJ04Cp(
  defi: DefiJ04Cp,
  reponse: PointGrille | FormePlaneCp | SolideCp,
): ResultatEvaluationCp {
  if (defi.atelier === 'le-plan-perdu' && defi.arriveeAttendue && defi.depart && defi.pas) {
    if (typeof reponse === 'string') {
      return {
        valide: false,
        codeDiagnostic: 'erreur_parcours',
        message: 'Choisis une case d’arrivée sur le quadrillage.',
        indice: defi.aideAudioTexte,
        ecranValide: false,
        maniementInstrumentsPapierValide: false,
      };
    }
    if (reponse.x === defi.arriveeAttendue.x && reponse.y === defi.arriveeAttendue.y) {
      return {
        valide: true,
        codeDiagnostic: 'reussite',
        message: 'Bravo ! Tu as suivi le parcours jusqu’à la bonne case.',
        indice: 'Tu peux aussi jouer ce parcours avec un pion sur le quadrillage papier.',
        ecranValide: true,
        maniementInstrumentsPapierValide: false,
      };
    }
    // Détection inversion droite / gauche
    const pasInverses: DirectionPas[] = defi.pas.map((d) =>
      d === 'droite' ? 'gauche' : d === 'gauche' ? 'droite' : d,
    );
    const arriveeInversee = appliquerParcoursCp(defi.depart, pasInverses);
    if (reponse.x === arriveeInversee.x && reponse.y === arriveeInversee.y) {
      return {
        valide: false,
        codeDiagnostic: 'inversion_droite_gauche',
        message: 'Tu es parti du mauvais côté (droite/gauche).',
        indice: 'Regarde bien la pointe de chaque flèche avant d’avancer d’une case.',
        ecranValide: false,
        maniementInstrumentsPapierValide: false,
      };
    }
    return {
      valide: false,
      codeDiagnostic: 'erreur_parcours',
      message: 'Ce n’est pas encore la bonne case d’arrivée.',
      indice: defi.aideAudioTexte,
      ecranValide: false,
      maniementInstrumentsPapierValide: false,
    };
  }

  if (defi.atelier === 'les-miroirs-du-palais' && defi.formeAttendue) {
    if (reponse === defi.formeAttendue) {
      return {
        valide: true,
        codeDiagnostic: 'reussite',
        message: 'Bravo ! Tu as reconnu la forme même tournée.',
        indice: 'Tourne une forme découpée en papier : elle garde toujours son nom.',
        ecranValide: true,
        maniementInstrumentsPapierValide: false,
      };
    }
    if (defi.formeAttendue === 'carre' && (defi.orientationDegres ?? 0) > 0) {
      return {
        valide: false,
        codeDiagnostic: 'rejet_carre_tourne',
        message: 'Attention : cette forme est bien un carré, même posé sur une pointe !',
        indice: defi.aideAudioTexte,
        ecranValide: false,
        maniementInstrumentsPapierValide: false,
      };
    }
    return {
      valide: false,
      codeDiagnostic: 'erreur_choix',
      message: 'Observe bien le nombre de côtés et les coins de la forme.',
      indice: defi.aideAudioTexte,
      ecranValide: false,
      maniementInstrumentsPapierValide: false,
    };
  }

  if (defi.atelier === 'le-chantier-sur-papier' && defi.solideAttendu) {
    if (reponse === defi.solideAttendu) {
      return {
        valide: true,
        codeDiagnostic: 'reussite',
        message: 'Bravo ! Tu as reconnu ce solide.',
        indice: 'Confirme en manipulant un vrai objet de la même famille sur la table.',
        ecranValide: true,
        maniementInstrumentsPapierValide: false,
      };
    }
    return {
      valide: false,
      codeDiagnostic: 'confusion_plan_solide',
      message: 'Observe bien les faces de ce solide en volume.',
      indice: defi.aideAudioTexte,
      ecranValide: false,
      maniementInstrumentsPapierValide: false,
    };
  }

  return {
    valide: false,
    codeDiagnostic: 'erreur_choix',
    message: 'Essaie encore.',
    indice: defi.aideAudioTexte,
    ecranValide: false,
    maniementInstrumentsPapierValide: false,
  };
}

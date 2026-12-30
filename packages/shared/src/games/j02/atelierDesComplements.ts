export type ProcedureJ02 =
  | 'decomposition_additive'
  | 'compensation'
  | 'retrait_etapes'
  | 'rangees_multiplication'
  | 'partage_equitable'
  | 'calcul_pose_papier'
  | 'autre_valide'
  | 'non_identifiee';

export type ErreurJ02 =
  | 'retenue_oubliee'
  | 'soustraction_inversee'
  | 'passage_dizaine_errone'
  | 'reste_superieur_au_diviseur'
  | 'division_par_zero_interdite'
  | 'resultat_inexact';

export type J02StepKind =
  | 'demonstration'
  | 'addition_decomposition'
  | 'soustraction_retrait'
  | 'rangees_partage'
  | 'transfert';

export interface J02StepSpec {
  id: string;
  kind: J02StepKind;
  titre: string;
  consigne: string;
  expression: string;
  a: number;
  b: number;
  operateur: '+' | '-' | 'x' | '/';
  resultatAttendu: number;
  resteAttendu?: number;
  strategiesExemples: Array<{
    label: string;
    expression: string;
    procedure: ProcedureJ02;
    transformations: string[];
  }>;
  aideIllustree: string;
  aideAudio: string;
  versionAccompagnee: string;
}

export interface J02Reponse {
  valeur?: number;
  expression?: string;
  quotient?: number;
  reste?: number;
  diviseur?: number;
  procedureChoisie?: ProcedureJ02;
}

export interface J02Evaluation {
  exact: boolean;
  procedureObservee: ProcedureJ02;
  transformations: string[];
  erreurDetectee?: ErreurJ02;
  message: string;
  indice?: string;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function buildJ02Ce1Mission(seed = 202): J02StepSpec[] {
  const rng = mulberry32(seed);
  const transfertA = 46 + Math.floor(rng() * 12); // 46..57
  const transfertB = 25 + Math.floor(rng() * 14); // 25..38
  const transfertRes = transfertA + transfertB;
  const tDiz = Math.floor(transfertB / 10) * 10;
  const tUni = transfertB % 10;
  const comp = (10 - (transfertA % 10)) % 10;

  return [
    {
      id: 'j02-ce1-demo',
      kind: 'demonstration',
      titre: 'Démonstration • Réparer le premier automate (38 + 25)',
      consigne:
        'Observe comment Luma calcule 38 + 25 avec deux stratégies aussi justes l’une que l’autre, puis valide pour lancer l’automate.',
      expression: '38 + 25',
      a: 38,
      b: 25,
      operateur: '+',
      resultatAttendu: 63,
      strategiesExemples: [
        {
          label: 'Décomposer 25 en 20 + 5',
          expression: '38 + 20 + 5',
          procedure: 'decomposition_additive',
          transformations: ['38 + 25', '38 + 20 + 5', '58 + 5', '63'],
        },
        {
          label: 'Compléter 38 à 40',
          expression: '40 + 23',
          procedure: 'compensation',
          transformations: ['38 + 25', '(38 + 2) + (25 - 2)', '40 + 23', '63'],
        },
      ],
      aideIllustree:
        'On peut ajouter d’abord les dizaines (38 + 20 = 58) puis les unités (58 + 5 = 63), OU compléter 38 à 40 (+2) et retirer 2 à 25 (40 + 23 = 63).',
      aideAudio:
        'Pour réparer cet automate, observe les deux chemins : soit tu ajoutes d’abord les dizaines puis les unités, soit tu complètes le premier nombre à la dizaine suivante.',
      versionAccompagnee:
        'Sur papier ou ardoise, demandez à l’enfant d’entourer les dizaines et de tracer l’arbre à calcul pour 38 + 25.',
    },
    {
      id: 'j02-ce1-add',
      kind: 'addition_decomposition',
      titre: 'Action • Calculer 38 + 25 par décomposition',
      consigne:
        'Choisis une stratégie (38 + 20 + 5, 40 + 23 ou ta propre décomposition) et indique le résultat pour activer les engrenages.',
      expression: '38 + 25',
      a: 38,
      b: 25,
      operateur: '+',
      resultatAttendu: 63,
      strategiesExemples: [
        {
          label: '38 + 20 + 5',
          expression: '38 + 20 + 5',
          procedure: 'decomposition_additive',
          transformations: ['38 + 25', '38 + 20 + 5', '58 + 5', '63'],
        },
        {
          label: '40 + 23',
          expression: '40 + 23',
          procedure: 'compensation',
          transformations: ['38 + 25', '40 + 23', '63'],
        },
      ],
      aideIllustree:
        'Attention au passage de la dizaine : 8 + 5 = 13, ce qui crée 1 nouvelle dizaine (retenue). 30 + 20 + 13 = 63.',
      aideAudio:
        'Vérifie bien les unités : quand leur somme dépasse dix, une nouvelle dizaine apparaît. Tu peux choisir le chemin qui t’aide le mieux.',
      versionAccompagnee:
        'Atelier calcul posé sur papier : aligner 38 et 25 en colonnes dizaines/unités, noter la retenue +1 en haut des dizaines.',
    },
    {
      id: 'j02-ce1-sub',
      kind: 'soustraction_retrait',
      titre: 'Difficulté plausible • Retirer 17 à 42',
      consigne:
        'L’automate a 42 boulons en réserve et doit en retirer 17. Choisis une stratégie de retrait par étapes et trouve combien il en reste.',
      expression: '42 - 17',
      a: 42,
      b: 17,
      operateur: '-',
      resultatAttendu: 25,
      strategiesExemples: [
        {
          label: 'Retirer 10 puis 7',
          expression: '42 - 10 - 7',
          procedure: 'retrait_etapes',
          transformations: ['42 - 17', '42 - 10 = 32', '32 - 7 = 25'],
        },
        {
          label: 'Retirer 12 puis 5',
          expression: '42 - 12 - 5',
          procedure: 'compensation',
          transformations: ['42 - 17', '42 - 12 = 30', '30 - 5 = 25'],
        },
      ],
      aideIllustree:
        'On ne peut pas inverser 2 - 7 en 7 - 2 ! Retire d’abord 10 (42 - 10 = 32), puis retire 2 pour arriver à 30, puis encore 5.',
      aideAudio:
        'Pour retirer dix-sept, commence par enlever une dizaine, puis enlève les unités en passant par la dizaine juste en dessous.',
      versionAccompagnee:
        'Manipulez 4 paquets de 10 jetons et 2 jetons seuls : cassez 1 paquet de 10 pour pouvoir retirer 7 unités.',
    },
    {
      id: 'j02-ce1-mul',
      kind: 'rangees_partage',
      titre: 'Action • Quatre rangées de cinq et partage de jetons',
      consigne:
        'Constitue 4 rangées de 5 jetons (4 × 5) pour calibrer le moteur. Combien de jetons au total ?',
      expression: '4 × 5',
      a: 4,
      b: 5,
      operateur: 'x',
      resultatAttendu: 20,
      strategiesExemples: [
        {
          label: '4 rangées de 5 (5 + 5 + 5 + 5)',
          expression: '5 + 5 + 5 + 5',
          procedure: 'rangees_multiplication',
          transformations: ['4 × 5', '5 + 5 + 5 + 5', '10 + 10', '20'],
        },
        {
          label: 'Partage inverse (20 ÷ 4 = 5)',
          expression: '20 / 4',
          procedure: 'partage_equitable',
          transformations: ['4 rangées × 5 jetons = 20', 'Partage : 20 ÷ 4 = 5 (reste 0)'],
        },
      ],
      aideIllustree:
        'Compte de 5 en 5 quatre fois : 5, 10, 15, 20. Si on partage 20 jetons en 4 groupes égaux, chaque groupe reçoit 5 jetons (reste 0).',
      aideAudio:
        'Imagine quatre rangées identiques de cinq jetons chacune. Tu peux compter de cinq en cinq.',
      versionAccompagnee:
        'Disposez de vrais jetons en 4 rangées de 5 sur la table, puis demandez à l’enfant de partager ces 20 jetons en 4 tas égaux.',
    },
    {
      id: 'j02-ce1-transfert',
      kind: 'transfert',
      titre: `Transfert • Nouvel automate (${transfertA} + ${transfertB})`,
      consigne: `Un nouvel automate arrive avec ${transfertA} + ${transfertB}. Utilise librement la stratégie de ton choix pour le réparer.`,
      expression: `${transfertA} + ${transfertB}`,
      a: transfertA,
      b: transfertB,
      operateur: '+',
      resultatAttendu: transfertRes,
      strategiesExemples: [
        {
          label: `${transfertA} + ${tDiz} + ${tUni}`,
          expression: `${transfertA} + ${tDiz} + ${tUni}`,
          procedure: 'decomposition_additive',
          transformations: [
            `${transfertA} + ${transfertB}`,
            `${transfertA} + ${tDiz} + ${tUni}`,
            `${transfertA + tDiz} + ${tUni}`,
            `${transfertRes}`,
          ],
        },
        {
          label: `${transfertA + comp} + ${transfertB - comp}`,
          expression: `${transfertA + comp} + ${transfertB - comp}`,
          procedure: 'compensation',
          transformations: [
            `${transfertA} + ${transfertB}`,
            `${transfertA + comp} + ${transfertB - comp}`,
            `${transfertRes}`,
          ],
        },
      ],
      aideIllustree:
        'Choisis ta stratégie préférée : décomposer le second nombre en dizaines + unités, ou compléter le premier à la dizaine supérieure.',
      aideAudio:
        'Tu connais maintenant plusieurs stratégies. Choisis celle qui te semble la plus simple et vérifie le passage de dizaine.',
      versionAccompagnee:
        'Demandez à l’enfant d’expliquer à voix haute sa stratégie avant de vérifier en posant l’opération sur papier.',
    },
  ];
}

function normalizeExpr(expr: string): string {
  return expr.replace(/\s+/g, '').replace(/×/g, '*').replace(/÷/g, '/');
}

function evalSimpleAdditiveExpr(expr: string): number | null {
  const clean = normalizeExpr(expr);
  if (!/^[0-9+\-]+$/.test(clean)) return null;
  const tokens = clean.match(/[+-]?\d+/g);
  if (!tokens) return null;
  return tokens.reduce((acc, t) => acc + Number.parseInt(t, 10), 0);
}

export function verifierDivisionEuclidienne(
  dividende: number,
  diviseur: number,
  quotient: number,
  reste: number,
): J02Evaluation {
  if (diviseur === 0) {
    return {
      exact: false,
      procedureObservee: 'partage_equitable',
      transformations: [`${dividende} ÷ 0 → impossible`],
      erreurDetectee: 'division_par_zero_interdite',
      message: 'Division par zéro exclue.',
      indice: 'On ne peut jamais partager en 0 groupe : le diviseur doit être strictement supérieur à 0.',
    };
  }
  if (reste < 0 || reste >= diviseur) {
    return {
      exact: false,
      procedureObservee: 'partage_equitable',
      transformations: [`${dividende} = ${diviseur} × ${quotient} + ${reste} (reste ≥ diviseur)`],
      erreurDetectee: 'reste_superieur_au_diviseur',
      message: 'Le reste doit être strictement inférieur au diviseur.',
      indice: `Avec un reste de ${reste} pour un diviseur de ${diviseur}, tu peux encore former au moins un groupe complet.`,
    };
  }
  const exact = diviseur * quotient + reste === dividende;
  return {
    exact,
    procedureObservee: 'partage_equitable',
    transformations: [`${dividende} = ${diviseur} × ${quotient} + ${reste}`],
    ...(exact ? {} : { erreurDetectee: 'resultat_inexact' as const }),
    message: exact
      ? `Bravo ! ${dividende} = ${diviseur} × ${quotient} + ${reste} (avec ${reste} < ${diviseur}).`
      : `Vérifie le partage : ${diviseur} × ${quotient} + ${reste} = ${diviseur * quotient + reste}, ce n’est pas ${dividende}.`,
  };
}

export function evaluerStrategieJ02(step: J02StepSpec, reponse: J02Reponse): J02Evaluation {
  // Contrôle prioritaire : division par zéro ou reste invalide
  if (reponse.diviseur !== undefined) {
    return verifierDivisionEuclidienne(
      step.a,
      reponse.diviseur,
      reponse.quotient ?? 0,
      reponse.reste ?? 0,
    );
  }

  let procedureObservee: ProcedureJ02 = reponse.procedureChoisie ?? 'non_identifiee';
  let valeur = reponse.valeur;
  const transformations: string[] = [step.expression];

  if (reponse.expression && reponse.expression.trim().length > 0) {
    const clean = normalizeExpr(reponse.expression);
    transformations.push(reponse.expression.trim());

    // Reconnaissance explicite de 38 + 20 + 5 vs 40 + 23 (et analogues)
    const parts = clean.split('+');
    if (step.operateur === '+' && parts.length >= 3) {
      procedureObservee = 'decomposition_additive';
    } else if (
      step.operateur === '+' &&
      parts.length === 2 &&
      Number.parseInt(parts[0] ?? '0', 10) % 10 === 0 &&
      Number.parseInt(parts[0] ?? '0', 10) !== step.a
    ) {
      procedureObservee = 'compensation';
    } else if (step.operateur === '-' && clean.includes('-')) {
      procedureObservee = 'retrait_etapes';
    }

    const evaluated = evalSimpleAdditiveExpr(reponse.expression);
    if (evaluated !== null) {
      if (valeur === undefined) valeur = evaluated;
      transformations.push(`= ${evaluated}`);
    }
  }

  if (valeur === undefined || Number.isNaN(valeur)) {
    return {
      exact: false,
      procedureObservee,
      transformations,
      erreurDetectee: 'resultat_inexact',
      message: 'Indique un résultat ou une décomposition pour réparer l’automate.',
    };
  }

  const exact = valeur === step.resultatAttendu;
  if (exact) {
    if (procedureObservee === 'non_identifiee') {
      procedureObservee =
        step.operateur === 'x' ? 'rangees_multiplication' : 'autre_valide';
    }
    return {
      exact: true,
      procedureObservee,
      transformations: [...transformations, `Résultat validé : ${valeur}`],
      message: `Automate réparé ! Résultat exact (${valeur}) avec la stratégie : ${procedureObservee.replace(/_/g, ' ')}.`,
    };
  }

  // Diagnostics d'erreurs typiques CE1
  if (step.operateur === '+') {
    const sansRetenue =
      (Math.floor(step.a / 10) + Math.floor(step.b / 10)) * 10 + ((step.a % 10) + (step.b % 10)) % 10;
    if (valeur === sansRetenue && (step.a % 10) + (step.b % 10) >= 10) {
      return {
        exact: false,
        procedureObservee,
        transformations,
        erreurDetectee: 'retenue_oubliee',
        message: `Presque ! Tu as trouvé ${valeur}, mais il manque la retenue du passage de dizaine.`,
        indice: `${step.a % 10} + ${step.b % 10} = ${(step.a % 10) + (step.b % 10)} : n’oublie pas d’ajouter 1 dizaine.`,
      };
    }
    if (Math.abs(valeur - step.resultatAttendu) === 1 || Math.abs(valeur - step.resultatAttendu) === 10) {
      return {
        exact: false,
        procedureObservee,
        transformations,
        erreurDetectee: 'passage_dizaine_errone',
        message: `Tu es tout proche (${valeur}). Vérifie ton passage de dizaine.`,
        indice: step.aideIllustree,
      };
    }
  }

  if (step.operateur === '-') {
    const inversee =
      (Math.floor(step.a / 10) - Math.floor(step.b / 10)) * 10 +
      Math.abs((step.a % 10) - (step.b % 10));
    if (valeur === inversee && step.a % 10 < step.b % 10) {
      return {
        exact: false,
        procedureObservee,
        transformations,
        erreurDetectee: 'soustraction_inversee',
        message: `Attention (${valeur}) : on ne peut pas inverser les unités dans une soustraction.`,
        indice: `Retire d’abord ${Math.floor(step.b / 10) * 10} à ${step.a}, puis retire ${step.b % 10}.`,
      };
    }
  }

  return {
    exact: false,
    procedureObservee,
    transformations,
    erreurDetectee: 'resultat_inexact',
    message: `Ce n’est pas encore ${valeur}. Essaie une autre étape ou consulte l’aide illustrée.`,
    indice: step.aideIllustree,
  };
}

import {
  type J02StepSpec,
  type ProcedureJ02,
} from './atelierDesComplements.js';

export type J02CpPeriod = 'P1' | 'P2' | 'P3' | 'P4' | 'P5';

export interface J02CpMoteurItem {
  id: string;
  period: J02CpPeriod;
  enonceAutomate: string;
  operation: string;
  propositionAutomate: number;
  resultatExact: number;
  automateARaison: boolean;
  explication: string;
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

export function maxForJ02CpPeriod(period: J02CpPeriod): number {
  switch (period) {
    case 'P1':
      return 10;
    case 'P2':
      return 20;
    case 'P3':
      return 59;
    case 'P4':
    case 'P5':
      return 100;
  }
}

export function buildJ02CpMission(seed = 101): J02StepSpec[] {
  const rng = mulberry32(seed);
  const tA = 7 + Math.floor(rng() * 3); // 7..9
  const tB = 4 + Math.floor(rng() * 5); // 4..8
  const tComp = 10 - tA;
  const tReste = tB - tComp;
  const tRes = tA + tB;

  return [
    {
      id: 'j02-cp-demo',
      kind: 'demonstration',
      titre: 'Démonstration • Former 10 (7 + 3)',
      consigne: 'Regarde Luma compléter la boîte de 10 : 7 jetons et 3 jetons font 10.',
      expression: '7 + 3',
      a: 7,
      b: 3,
      operateur: '+',
      resultatAttendu: 10,
      strategiesExemples: [
        {
          label: 'Compléter à 10 (7 + 3)',
          expression: '7 + 3',
          procedure: 'compensation',
          transformations: ['7 + 3', '10'],
        },
      ],
      aideIllustree: 'Une boîte pleine contient toujours 10 jetons. Avec 7 jetons, il manque 3 jetons pour faire 10.',
      aideAudio: 'Compte combien de jetons il faut ajouter à sept pour remplir la boîte de dix.',
      versionAccompagnee: 'Sans exiger la lecture : utilisez une boîte à œufs de 10 alvéoles et des jetons réels.',
    },
    {
      id: 'j02-cp-passage-10',
      kind: 'addition_decomposition',
      titre: 'Action • Calculer 8 + 5 par complément à 10',
      consigne: 'Pour calculer 8 + 5, remplis d’abord 10 (8 + 2), puis ajoute les 3 jetons qui restent.',
      expression: '8 + 5',
      a: 8,
      b: 5,
      operateur: '+',
      resultatAttendu: 13,
      strategiesExemples: [
        {
          label: '8 + 2 + 3',
          expression: '8 + 2 + 3',
          procedure: 'decomposition_additive',
          transformations: ['8 + 5', '8 + 2 + 3', '10 + 3', '13'],
        },
        {
          label: '10 + 3',
          expression: '10 + 3',
          procedure: 'compensation',
          transformations: ['8 + 5', '10 + 3', '13'],
        },
      ],
      aideIllustree: '8 + 2 = 10, puis 10 + 3 = 13.',
      aideAudio: 'Prends deux jetons dans le cinq pour compléter huit jusqu’à dix, puis ajoute ce qui reste.',
      versionAccompagnee: 'Manipulez 8 jetons bleus et 5 jetons jaunes dans une boîte de 10 : 2 jaunes complètent la boîte, 3 restent à côté.',
    },
    {
      id: 'j02-cp-groupes',
      kind: 'rangees_partage',
      titre: 'Pratique • Explorer des groupes égaux (3 groupes de 2)',
      consigne: 'L’automate a besoin de 3 groupes de 2 piles. Combien de piles en tout ?',
      expression: '3 × 2',
      a: 3,
      b: 2,
      operateur: 'x',
      resultatAttendu: 6,
      strategiesExemples: [
        {
          label: '2 + 2 + 2',
          expression: '2 + 2 + 2',
          procedure: 'rangees_multiplication',
          transformations: ['3 groupes de 2', '2 + 2 + 2', '6'],
        },
      ],
      aideIllustree: 'Compte de 2 en 2 trois fois : 2, 4, 6.',
      aideAudio: 'Il y a trois petits groupes de deux. Compte de deux en deux.',
      versionAccompagnee: 'Formez 3 paires d’objets sur la table et faites compter de 2 en 2 à voix haute.',
    },
    {
      id: 'j02-cp-transfert',
      kind: 'transfert',
      titre: `Transfert • Passer par 10 (${tA} + ${tB})`,
      consigne: `Répare ce nouvel automate en calculant ${tA} + ${tB} avec le complément à 10.`,
      expression: `${tA} + ${tB}`,
      a: tA,
      b: tB,
      operateur: '+',
      resultatAttendu: tRes,
      strategiesExemples: [
        {
          label: `${tA} + ${tComp} + ${tReste}`,
          expression: `${tA} + ${tComp} + ${tReste}`,
          procedure: 'decomposition_additive',
          transformations: [`${tA} + ${tB}`, `${tA} + ${tComp} + ${tReste}`, `10 + ${tReste}`, `${tRes}`],
        },
      ],
      aideIllustree: `Complète d’abord ${tA} à 10 (+${tComp}), puis ajoute ${tReste}.`,
      aideAudio: 'Remplis d’abord ta boîte de dix, puis ajoute les jetons qui restent.',
      versionAccompagnee: 'Laissez l’enfant expliquer oralement comment il a rempli la boîte de 10.',
    },
  ];
}

export function genererAtelierComplementsCp(
  seed: number,
  period: J02CpPeriod = 'P2',
): J02StepSpec {
  const rng = mulberry32(seed);
  const maxVal = maxForJ02CpPeriod(period);

  if (period === 'P1') {
    const a = 1 + Math.floor(rng() * 9); // 1..9
    const b = 10 - a;
    return {
      id: `j02-cp-comp-p1-${seed}`,
      kind: 'addition_decomposition',
      titre: `Atelier des compléments (P1) • Former 10 avec ${a}`,
      consigne: `Combien font ${a} + ${b} ?`,
      expression: `${a} + ${b}`,
      a,
      b,
      operateur: '+',
      resultatAttendu: 10,
      strategiesExemples: [
        {
          label: `${a} + ${b} = 10`,
          expression: `${a} + ${b}`,
          procedure: 'compensation',
          transformations: [`${a} + ${b}`, '10'],
        },
      ],
      aideIllustree: `Complète la boîte de 10 à partir de ${a}.`,
      aideAudio: 'Remplis la boîte de dix.',
      versionAccompagnee: 'Utilisez une boîte de 10 jetons.',
    };
  }

  if (period === 'P2') {
    const a = 6 + Math.floor(rng() * 4); // 6..9
    const minB = 11 - a; // 2..5
    const b = minB + Math.floor(rng() * (10 - minB)); // minB..9
    const comp = 10 - a;
    const reste = b - comp;
    const res = a + b;
    return {
      id: `j02-cp-comp-p2-${seed}`,
      kind: 'addition_decomposition',
      titre: `Atelier des compléments (P2) • ${a} + ${b}`,
      consigne: `Calcule ${a} + ${b} en passant par 10.`,
      expression: `${a} + ${b}`,
      a,
      b,
      operateur: '+',
      resultatAttendu: res,
      strategiesExemples: [
        {
          label: `${a} + ${comp} + ${reste}`,
          expression: `${a} + ${comp} + ${reste}`,
          procedure: 'decomposition_additive',
          transformations: [`${a} + ${b}`, `${a} + ${comp} + ${reste}`, `10 + ${reste}`, `${res}`],
        },
      ],
      aideIllustree: `Fais d’abord ${a} + ${comp} = 10, puis ajoute ${reste}.`,
      aideAudio: 'Passe d’abord par dix, puis ajoute ce qui reste.',
      versionAccompagnee: 'Manipulez deux boîtes de 10 jetons.',
    };
  }

  const maxA = period === 'P3' ? 34 : 55;
  const a = 12 + Math.floor(rng() * (maxA - 11));
  const maxB = Math.min(period === 'P3' ? 20 : 35, maxVal - a);
  const b = 5 + Math.floor(rng() * Math.max(1, maxB - 4));
  const res = a + b;
  const bDiz = Math.floor(b / 10) * 10;
  const bUni = b % 10;

  return {
    id: `j02-cp-comp-${period.toLowerCase()}-${seed}`,
    kind: 'addition_decomposition',
    titre: `Atelier des compléments (${period}) • ${a} + ${b}`,
    consigne: `Calcule ${a} + ${b} avec un arbre à calcul.`,
    expression: `${a} + ${b}`,
    a,
    b,
    operateur: '+',
    resultatAttendu: res,
    strategiesExemples: [
      {
        label: `${a} + ${bDiz} + ${bUni}`,
        expression: `${a} + ${bDiz} + ${bUni}`,
        procedure: 'decomposition_additive',
        transformations: [`${a} + ${b}`, `${a} + ${bDiz} + ${bUni}`, `${res}`],
      },
    ],
    aideIllustree: `Ajoute d’abord les dizaines, puis les unités.`,
    aideAudio: 'Ajoute les dizaines ensemble, puis les unités.',
    versionAccompagnee: 'Tracez un arbre à calcul sur ardoise avec l’enfant.',
  };
}

export function genererForgeGroupesCp(
  seed: number,
  period: J02CpPeriod = 'P4',
): J02StepSpec {
  const rng = mulberry32(seed + 3000);
  const nbGroupes = [2, 3, 4][Math.floor(rng() * 3)]!;
  const taille = [2, 3, 5][Math.floor(rng() * 3)]!;
  const res = nbGroupes * taille;

  return {
    id: `j02-cp-forge-${seed}`,
    kind: 'rangees_partage',
    titre: `Forge des opérations (${period}) • ${nbGroupes} groupes de ${taille}`,
    consigne: `Combien font ${nbGroupes} groupes égaux de ${taille} jetons ?`,
    expression: `${nbGroupes} × ${taille}`,
    a: nbGroupes,
    b: taille,
    operateur: 'x',
    resultatAttendu: res,
    strategiesExemples: [
      {
        label: Array.from({ length: nbGroupes }, () => String(taille)).join(' + '),
        expression: Array.from({ length: nbGroupes }, () => String(taille)).join(' + '),
        procedure: 'rangees_multiplication' as ProcedureJ02,
        transformations: [`${nbGroupes} groupes de ${taille}`, `${res}`],
      },
    ],
    aideIllustree: `Additionne ${taille}, ${nbGroupes} fois.`,
    aideAudio: 'Compte chaque groupe égal pour trouver le total.',
    versionAccompagnee: 'Formez les groupes égaux avec de vrais objets.',
  };
}

export function genererMoteurVerifierCp(
  seed: number,
  period: J02CpPeriod = 'P3',
): J02CpMoteurItem {
  const rng = mulberry32(seed + 4000);
  const a = 6 + Math.floor(rng() * 4); // 6..9
  const b = 5 + Math.floor(rng() * 5); // 5..9
  const exact = a + b;
  const automateARaison = rng() < 0.5;
  const proposition = automateARaison ? exact : exact - 1;

  return {
    id: `j02-cp-moteur-${seed}`,
    period,
    enonceAutomate: `L’automate dit que ${a} + ${b} = ${proposition}. Est-ce juste ?`,
    operation: `${a} + ${b}`,
    propositionAutomate: proposition,
    resultatExact: exact,
    automateARaison,
    explication: automateARaison
      ? `Oui, ${a} + ${b} = ${exact}.`
      : `Non, ${a} + ${b} = ${exact} (et non ${proposition}).`,
  };
}

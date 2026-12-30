export interface Cargo {
  coffres: number;
  sacs: number;
  cristaux: number;
}

export type DecompositionMode = 'libre' | 'canonique';

export interface EvaluationResult {
  valide: boolean;
  valeurTotale: number;
  code: 'ok_libre' | 'ok_canonique' | 'regroupement_requis' | 'valeur_incorrecte';
  message: string;
  indice?: string;
}

export type J01StepId =
  | 'demo'
  | 'action_libre'
  | 'difficulte_canonique'
  | 'zero_intercale'
  | 'transfert';

export interface J01StepSpec {
  id: J01StepId;
  titre: string;
  consigne: string;
  aideAudio: string;
  aideIllustree: string;
  cible: number;
  mode: DecompositionMode;
  cargoInitial: Cargo;
  versionAccompagnee: string;
}

export interface J01ResumeState {
  version: 1;
  missionId: 'j01-ce1-un-coffre-dix-sacs';
  stepIndex: number;
  cargo: Cargo;
  phareAllume: boolean;
  modeAccompagne: boolean;
  suiviAutorise: boolean;
  seed: number;
}

export function cargoValue(cargo: Cargo): number {
  return cargo.coffres * 100 + cargo.sacs * 10 + cargo.cristaux;
}

export function toCanonical(n: number): Cargo {
  const safe = Math.max(0, Math.floor(n));
  const coffres = Math.floor(safe / 100);
  const reste = safe % 100;
  const sacs = Math.floor(reste / 10);
  const cristaux = reste % 10;
  return { coffres, sacs, cristaux };
}

export function isCanonical(cargo: Cargo): boolean {
  return cargo.sacs < 10 && cargo.cristaux < 10 && cargo.coffres >= 0 && cargo.sacs >= 0 && cargo.cristaux >= 0;
}

export function regrouperCristauxEnSac(cargo: Cargo): Cargo {
  if (cargo.cristaux < 10) return { ...cargo };
  return { coffres: cargo.coffres, sacs: cargo.sacs + 1, cristaux: cargo.cristaux - 10 };
}

export function regrouperSacsEnCoffre(cargo: Cargo): Cargo {
  if (cargo.sacs < 10) return { ...cargo };
  return { coffres: cargo.coffres + 1, sacs: cargo.sacs - 10, cristaux: cargo.cristaux };
}

export function casserCoffreEnSacs(cargo: Cargo): Cargo {
  if (cargo.coffres < 1) return { ...cargo };
  return { coffres: cargo.coffres - 1, sacs: cargo.sacs + 10, cristaux: cargo.cristaux };
}

export function casserSacEnCristaux(cargo: Cargo): Cargo {
  if (cargo.sacs < 1) return { ...cargo };
  return { coffres: cargo.coffres, sacs: cargo.sacs - 1, cristaux: cargo.cristaux + 10 };
}

export function evaluerCargaison(
  cargo: Cargo,
  cible: number,
  mode: DecompositionMode
): EvaluationResult {
  const valeurTotale = cargoValue(cargo);

  if (valeurTotale !== cible) {
    const ecart = cible - valeurTotale;
    const indice =
      cible === 304 && valeurTotale === 34
        ? 'Attention au zéro intercalé : dans 304, le 3 représente 3 coffres (centaines) et il y a 0 sac (dizaine).'
        : ecart > 0
          ? `Il manque encore ${ecart} cristaux (ou l'équivalent en sacs et coffres).`
          : `Il y a ${Math.abs(ecart)} cristaux en trop dans la cargaison.`;
    return {
      valide: false,
      valeurTotale,
      code: 'valeur_incorrecte',
      message: `Ta cargaison vaut ${valeurTotale}, mais le phare attend ${cible}.`,
      indice,
    };
  }

  if (mode === 'libre') {
    return {
      valide: true,
      valeurTotale,
      code: 'ok_libre',
      message: `Bravo ! Ta cargaison vaut bien ${cible} (décomposition libre acceptée).`,
    };
  }

  if (!isCanonical(cargo)) {
    const canon = toCanonical(cible);
    const details: string[] = [];
    if (cargo.sacs >= 10) {
      const nbCoffres = Math.floor(cargo.sacs / 10);
      details.push(`${nbCoffres * 10} sacs peuvent être regroupés en ${nbCoffres} coffre(s)`);
    }
    if (cargo.cristaux >= 10) {
      const nbSacs = Math.floor(cargo.cristaux / 10);
      details.push(`${nbSacs * 10} cristaux peuvent être regroupés en ${nbSacs} sac(s)`);
    }
    return {
      valide: false,
      valeurTotale,
      code: 'regroupement_requis',
      message: `La valeur est bien ${cible}, mais en écriture canonique il faut regrouper au maximum : ${details.join(' et ')}.`,
      indice: `En regroupant par 10, tu obtiens ${canon.coffres} coffre(s), ${canon.sacs} sac(s) et ${canon.cristaux} cristal(aux).`,
    };
  }

  return {
    valide: true,
    valeurTotale,
    code: 'ok_canonique',
    message: `Parfait ! Écriture canonique validée pour ${cible}.`,
  };
}

export function buildCe1Mission(seed = 42): J01StepSpec[] {
  const transferTargets = [508, 420, 603, 1000];
  const transfertCible = transferTargets[Math.abs(seed) % transferTargets.length] ?? 508;

  return [
    {
      id: 'demo',
      titre: 'Démonstration — Un coffre, dix sacs',
      consigne: 'Observe : 10 sacs de dizaines s’échangent contre 1 coffre de centaine. Clique sur « Regrouper 10 sacs → 1 coffre » pour voir la transformation.',
      aideAudio: 'Dix sacs valent exactement un coffre. Utilise le bouton regrouper pour transformer dix sacs en un coffre.',
      aideIllustree: '10 sacs = 100 cristaux = 1 coffre.',
      cible: 100,
      mode: 'canonique',
      cargoInitial: { coffres: 0, sacs: 10, cristaux: 0 },
      versionAccompagnee: 'Manipuler 10 paquets de 10 bûchettes ou jetons avec un adulte pour former une centaine.',
    },
    {
      id: 'action_libre',
      titre: 'Mission 1 — Livrer 243 (décomposition libre)',
      consigne: 'Compose une cargaison de 243 pour le phare. Toutes les façons justes sont acceptées (par exemple 24 sacs et 3 cristaux).',
      aideAudio: 'Tu peux composer le nombre comme tu le souhaites, avec des coffres, des sacs et des cristaux.',
      aideIllustree: 'Exemple : 24 sacs (240) + 3 cristaux = 243, ou 2 coffres + 4 sacs + 3 cristaux.',
      cible: 243,
      mode: 'libre',
      cargoInitial: { coffres: 0, sacs: 0, cristaux: 0 },
      versionAccompagnee: 'Sur ardoise, écrire deux décompositions différentes de 243 avec un adulte.',
    },
    {
      id: 'difficulte_canonique',
      titre: 'Mission 2 — Regrouper 24 sacs et 3 cristaux',
      consigne: 'La cale contient 24 sacs et 3 cristaux. Regroupe les sacs par 10 pour obtenir l’écriture canonique de 243.',
      aideAudio: 'Regroupe dix sacs pour former un coffre, autant de fois que possible.',
      aideIllustree: '24 sacs = 20 sacs + 4 sacs = 2 coffres + 4 sacs.',
      cible: 243,
      mode: 'canonique',
      cargoInitial: { coffres: 0, sacs: 24, cristaux: 3 },
      versionAccompagnee: 'Vérifier à voix haute pourquoi le chiffre des dizaines est 4 mais le nombre de dizaines est 24.',
    },
    {
      id: 'zero_intercale',
      titre: 'Mission 3 — Le zéro intercalé : 304',
      consigne: 'Prépare exactement 304 en écriture canonique. Attention à la colonne des sacs !',
      aideAudio: 'Regarde bien chaque chiffre du nombre : centaines, dizaines, unités.',
      aideIllustree: '304 = 3 coffres, 0 sac, 4 cristaux (ne pas confondre avec 34).',
      cible: 304,
      mode: 'canonique',
      cargoInitial: { coffres: 0, sacs: 0, cristaux: 0 },
      versionAccompagnee: 'Dicter 304, 405 et 100 sur ardoise avec un adulte.',
    },
    {
      id: 'transfert',
      titre: `Mission 4 — Transfert : livrer ${transfertCible}`,
      consigne: `Rallume le phare en livrant ${transfertCible} en écriture canonique.`,
      aideAudio: 'Utilise ce que tu viens d’apprendre pour préparer cette nouvelle cargaison.',
      aideIllustree: 'Regroupe toujours par 10 : 10 cristaux = 1 sac, 10 sacs = 1 coffre.',
      cible: transfertCible,
      mode: 'canonique',
      cargoInitial: { coffres: 0, sacs: 0, cristaux: 0 },
      versionAccompagnee: 'Lire le nombre à voix haute et le placer sur une bande numérique papier jusqu’à 1 000.',
    },
  ];
}

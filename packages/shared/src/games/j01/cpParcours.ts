import { createSeededRng, nombreEnLettresFr } from './ce1Parcours.js';
import { evaluerCargaison, type Cargo, type DecompositionMode, type J01StepSpec } from './unCoffreDixSacs.js';

export type CpPeriod = 'P1' | 'P2' | 'P3_P5';

export interface CpEcritureItem {
  id: string;
  periode: CpPeriod;
  atelier: 'phare_des_ecritures';
  variante: 'oral_vers_chiffres' | 'dizaines_unites' | 'zone_60_99';
  nombre: number;
  consigneOrale: string;
  exempleGuide: string;
  reponseAttendue: number;
  erreurFrequente: { valeur: number; explication: string };
}

export interface CpPisteItem {
  id: string;
  periode: CpPeriod;
  atelier: 'riviere_graduee';
  variante: 'comparer' | 'ranger' | 'piste_graduee';
  consigneOrale: string;
  exempleGuide: string;
  nombres: number[];
  debut?: number;
  fin?: number;
  pas?: number;
  cible?: number;
  reponseAttendue: '<' | '>' | '=' | number[] | number;
  erreurFrequente: string;
}

export function maxForCpPeriod(periode: CpPeriod): number {
  if (periode === 'P1') return 30;
  if (periode === 'P2') return 59;
  return 100;
}

export function buildCpMission(seed = 17): J01StepSpec[] {
  const targets = [68, 75, 84, 92];
  const transfertCible = targets[Math.abs(seed) % targets.length] ?? 68;

  return [
    {
      id: 'demo',
      titre: 'CP • Découverte — 10 cristaux font 1 sac',
      consigne: 'Regroupe 10 cristaux pour former 1 sac de dizaine.',
      aideAudio: 'Dix cristaux forment exactement un sac. Appuie sur le bouton pour regrouper dix cristaux en un sac.',
      aideIllustree: '10 cristaux = 1 sac (10).',
      cible: 10,
      mode: 'canonique',
      cargoInitial: { coffres: 0, sacs: 0, cristaux: 10 },
      versionAccompagnee: 'Compter 10 jetons à voix haute avec un adulte et les mettre dans une boîte ou un sac.',
    },
    {
      id: 'action_libre',
      titre: 'CP • Mission 1 — Constituer 47 (libre)',
      consigne: 'Prépare 47 cristaux pour le phare. Toutes les façons justes sont acceptées.',
      aideAudio: 'Tu peux utiliser des sacs de dix et des cristaux pour fabriquer le nombre.',
      aideIllustree: '47, c’est 4 sacs et 7 cristaux (ou 3 sacs et 17 cristaux).',
      cible: 47,
      mode: 'libre',
      cargoInitial: { coffres: 0, sacs: 0, cristaux: 0 },
      versionAccompagnee: 'Fabriquer 47 sur la table avec des paquets de 10 et des jetons seuls.',
    },
    {
      id: 'difficulte_canonique',
      titre: 'CP • Mission 2 — Regrouper pour faire 47',
      consigne: 'Il y a 2 sacs et 27 cristaux. Regroupe les cristaux par 10 pour avoir le moins d’objets possible.',
      aideAudio: 'Regroupe dix cristaux pour faire un sac, autant de fois que tu peux.',
      aideIllustree: '27 cristaux = 2 sacs et 7 cristaux. En tout : 4 sacs et 7 cristaux.',
      cible: 47,
      mode: 'canonique',
      cargoInitial: { coffres: 0, sacs: 2, cristaux: 27 },
      versionAccompagnee: 'Vérifier à l’oral pourquoi 47 s’écrit avec 4 dizaines et 7 unités.',
    },
    {
      id: 'zero_intercale',
      titre: 'CP • Mission 3 — Atteindre 100 (un coffre)',
      consigne: 'Tu as 10 sacs. Échange 10 sacs contre 1 coffre pour atteindre 100.',
      aideAudio: 'Dix sacs de dix valent cent, c’est un grand coffre.',
      aideIllustree: '10 sacs = 100 = 1 coffre.',
      cible: 100,
      mode: 'canonique',
      cargoInitial: { coffres: 0, sacs: 10, cristaux: 0 },
      versionAccompagnee: 'Compter de 10 en 10 jusqu’à 100 avec un adulte.',
    },
    {
      id: 'transfert',
      titre: `CP • Transfert — Constituer ${transfertCible}`,
      consigne: `Prépare ${transfertCible} avec des sacs et des cristaux (écriture canonique).`,
      aideAudio: 'Utilise les sacs de dix et les cristaux pour préparer cette nouvelle cargaison.',
      aideIllustree: 'Regroupe chaque fois que tu as 10 cristaux.',
      cible: transfertCible,
      mode: 'canonique',
      cargoInitial: { coffres: 0, sacs: 0, cristaux: 0 },
      versionAccompagnee: 'Dire le nombre à voix haute et le montrer sur la piste numérique jusqu’à 100.',
    },
  ];
}

export function genererItemCpPhareEcritures(seed: number, periode: CpPeriod = 'P3_P5'): CpEcritureItem {
  const rng = createSeededRng(seed);
  const max = maxForCpPeriod(periode);
  const pick = Math.floor(rng() * 3);

  if (pick === 0 && periode === 'P3_P5') {
    const nombre = 60 + Math.floor(rng() * 40);
    const piege = nombre >= 80 ? nombre - 10 : nombre - 10;
    return {
      id: `cp-phare-6099-${seed}`,
      periode,
      atelier: 'phare_des_ecritures',
      variante: 'zone_60_99',
      nombre,
      consigneOrale: `Écoute et écris en chiffres : « ${nombreEnLettresFr(nombre)} ».`,
      exempleGuide: 'Exemple : soixante-quatorze s’écrit 74 (7 dizaines et 4 unités).',
      reponseAttendue: nombre,
      erreurFrequente: {
        valeur: piege,
        explication: `Dans « ${nombreEnLettresFr(nombre)} », écoute bien la suite après soixante ou quatre-vingt pour trouver le bon nombre de dizaines.`,
      },
    };
  }

  if (pick === 1) {
    const nombre = Math.floor(rng() * (max + 1));
    const d = Math.floor(nombre / 10);
    const u = nombre % 10;
    return {
      id: `cp-phare-du-${seed}`,
      periode,
      atelier: 'phare_des_ecritures',
      variante: 'dizaines_unites',
      nombre,
      consigneOrale: `Quel nombre correspond à ${d} sac(s) de dix et ${u} cristal(aux) ?`,
      exempleGuide: 'Exemple : 4 sacs et 7 cristaux font 47.',
      reponseAttendue: nombre,
      erreurFrequente: {
        valeur: u * 10 + d,
        explication: `Le chiffre des dizaines (${d}) se place à gauche et celui des unités (${u}) à droite.`,
      },
    };
  }

  const nombre = Math.floor(rng() * (max + 1));
  return {
    id: `cp-phare-oral-${seed}`,
    periode,
    atelier: 'phare_des_ecritures',
    variante: 'oral_vers_chiffres',
    nombre,
    consigneOrale: `Écris en chiffres : « ${nombreEnLettresFr(nombre)} ».`,
    exempleGuide: 'Exemple : quarante-sept s’écrit 47.',
    reponseAttendue: nombre,
    erreurFrequente: {
      valeur: Math.min(max, nombre + 1),
      explication: `Compte les dizaines puis les unités pour écrire ${nombre}.`,
    },
  };
}

export function genererItemCpPisteGraduee(seed: number, periode: CpPeriod = 'P3_P5'): CpPisteItem {
  const rng = createSeededRng(seed);
  const max = maxForCpPeriod(periode);
  const pick = Math.floor(rng() * 3);

  if (pick === 0) {
    const a = Math.floor(rng() * (max + 1));
    const b = Math.floor(rng() * (max + 1));
    const signe: '<' | '>' | '=' = a < b ? '<' : a > b ? '>' : '=';
    return {
      id: `cp-piste-cmp-${seed}`,
      periode,
      atelier: 'riviere_graduee',
      variante: 'comparer',
      consigneOrale: `Compare ${a} et ${b}.`,
      exempleGuide: 'Exemple : 38 < 47 car 3 dizaines est plus petit que 4 dizaines.',
      nombres: [a, b],
      reponseAttendue: signe,
      erreurFrequente: 'Regarde d’abord le nombre de dizaines (les sacs), puis les unités.',
    };
  }

  if (pick === 1) {
    const set = new Set<number>();
    while (set.size < 4) {
      set.add(Math.floor(rng() * (max + 1)));
    }
    const nombres = Array.from(set);
    const tries = [...nombres].sort((x, y) => x - y);
    return {
      id: `cp-piste-rng-${seed}`,
      periode,
      atelier: 'riviere_graduee',
      variante: 'ranger',
      consigneOrale: `Range ces 4 nombres du plus petit au plus grand : ${nombres.join(', ')}.`,
      exempleGuide: 'Exemple : 12 < 35 < 47 < 80.',
      nombres,
      reponseAttendue: tries,
      erreurFrequente: 'Commence par le nombre qui a le moins de dizaines.',
    };
  }

  const pas = periode === 'P1' ? 5 : 10;
  const maxSteps = Math.floor(max / pas);
  const debutSteps = Math.floor(rng() * Math.max(1, maxSteps - 3));
  const debut = debutSteps * pas;
  const fin = Math.min(max, debut + 4 * pas);
  const offset = 1 + Math.floor(rng() * Math.max(1, Math.floor((fin - debut) / pas)));
  const cible = debut + offset * pas;

  return {
    id: `cp-piste-grad-${seed}`,
    periode,
    atelier: 'riviere_graduee',
    variante: 'piste_graduee',
    consigneOrale: `Place le bateau sur ${cible} sur la piste de ${debut} à ${fin} (pas de ${pas}).`,
    exempleGuide: `Chaque repère avance de ${pas}.`,
    nombres: [debut, fin],
    debut,
    fin,
    pas,
    cible,
    reponseAttendue: cible,
    erreurFrequente: `Compte de ${pas} en ${pas} à partir de ${debut}.`,
  };
}

export function verifierDecompositionCp(cargo: Cargo, cible: number, mode: DecompositionMode) {
  return evaluerCargaison(cargo, cible, mode);
}

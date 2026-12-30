import { evaluerCargaison, toCanonical, type Cargo, type DecompositionMode } from './unCoffreDixSacs.js';

export type Ce1Period = 'P1' | 'P2_P3' | 'P4_P5';
export type Ce1Atelier = 'un_coffre_dix_sacs' | 'phare_des_ecritures' | 'riviere_graduee';

export interface Ce1EcritureItem {
  id: string;
  periode: Ce1Period;
  atelier: 'phare_des_ecritures';
  variante: 'lettres_vers_chiffres' | 'zero_intercale' | 'chiffre_vs_nombre_dizaines';
  nombre: number;
  consigne: string;
  exempleGuide: string;
  reponseAttendue: number;
  erreurFrequente: { valeur: number; explication: string };
}

export interface Ce1RiviereItem {
  id: string;
  periode: Ce1Period;
  atelier: 'riviere_graduee';
  variante: 'comparer' | 'ranger' | 'graduer';
  consigne: string;
  exempleGuide: string;
  nombres: number[];
  pas?: number;
  debut?: number;
  fin?: number;
  cible?: number;
  reponseAttendue: number[] | '<' | '>' | '=' | number;
  erreurFrequente: string;
}

export function createSeededRng(seed: number): () => number {
  let state = (seed >>> 0) || 1;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

export function maxForPeriod(periode: Ce1Period): number {
  if (periode === 'P1') return 200;
  if (periode === 'P2_P3') return 500;
  return 1000;
}

export function nombreEnLettresFr(n: number): string {
  if (n === 0) return 'zéro';
  if (n === 1000) return 'mille';
  const unites = [
    '', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf',
    'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf',
  ];
  const dizaines = ['', '', 'vingt', 'trente', 'quarante', 'cinquante', 'soixante', 'soixante', 'quatre-vingt', 'quatre-vingt'];

  const c = Math.floor(n / 100);
  const r = n % 100;
  const parts: string[] = [];

  if (c === 1) parts.push('cent');
  else if (c > 1) parts.push(`${unites[c] ?? ''}-cent${r === 0 ? 's' : ''}`);

  if (r > 0) {
    if (r < 20) {
      parts.push(unites[r] ?? '');
    } else {
      const d = Math.floor(r / 10);
      const u = r % 10;
      const diz = dizaines[d] ?? '';
      const uni = unites[u] ?? '';
      if (d === 7 || d === 9) {
        const sub = 10 + u;
        parts.push(d === 7 && u === 1 ? 'soixante-et-onze' : `${diz}-${unites[sub] ?? ''}`);
      } else if (d === 8) {
        parts.push(u === 0 ? 'quatre-vingts' : `quatre-vingt-${uni}`);
      } else {
        parts.push(u === 0 ? diz : u === 1 ? `${diz}-et-un` : `${diz}-${uni}`);
      }
    }
  }
  return parts.join('-');
}

export function genererItemPhareEcritures(seed: number, periode: Ce1Period = 'P4_P5'): Ce1EcritureItem {
  const rng = createSeededRng(seed);
  const max = maxForPeriod(periode);
  const pick = Math.floor(rng() * 3);

  if (pick === 0) {
    // Zéro intercalé (101..909)
    const maxC = Math.max(1, Math.min(9, Math.floor((max - 1) / 100)));
    const c = 1 + Math.floor(rng() * maxC);
    const u = 1 + Math.floor(rng() * 9);
    const nombre = Math.min(max, c * 100 + u);
    const piege = c * 10 + u;
    return {
      id: `ce1-phare-zero-${seed}`,
      periode,
      atelier: 'phare_des_ecritures',
      variante: 'zero_intercale',
      nombre,
      consigne: `Écris en chiffres le nombre : « ${nombreEnLettresFr(nombre)} ».`,
      exempleGuide: 'Exemple : trois-cent-quatre s’écrit 304 (3 centaines, 0 dizaine, 4 unités).',
      reponseAttendue: nombre,
      erreurFrequente: {
        valeur: piege,
        explication: `Attention au zéro intercalé : ${piege} n’a pas de centaine, alors que ${nombre} a ${Math.floor(nombre / 100)} centaine(s) et 0 dizaine.`,
      },
    };
  }

  if (pick === 1) {
    // Chiffre des dizaines vs nombre de dizaines
    const nombre = 100 + Math.floor(rng() * Math.max(1, max - 100));
    const nbDizaines = Math.floor(nombre / 10);
    const chiffreDizaines = Math.floor((nombre % 100) / 10);
    return {
      id: `ce1-phare-diz-${seed}`,
      periode,
      atelier: 'phare_des_ecritures',
      variante: 'chiffre_vs_nombre_dizaines',
      nombre,
      consigne: `Dans ${nombre}, combien y a-t-il de dizaines en tout (nombre de sacs possibles) ?`,
      exempleGuide: 'Exemple : dans 243, le chiffre des dizaines est 4, mais le nombre total de dizaines est 24.',
      reponseAttendue: nbDizaines,
      erreurFrequente: {
        valeur: chiffreDizaines,
        explication: `${chiffreDizaines} est le chiffre des dizaines ; en comptant aussi les centaines (1 centaine = 10 dizaines), il y a ${nbDizaines} dizaines en tout.`,
      },
    };
  }

  // Lettres vers chiffres sur tout l'intervalle [0, max]
  const nombre = Math.floor(rng() * (max + 1));
  return {
    id: `ce1-phare-lit-${seed}`,
    periode,
    atelier: 'phare_des_ecritures',
    variante: 'lettres_vers_chiffres',
    nombre,
    consigne: `Écris en chiffres : « ${nombreEnLettresFr(nombre)} ».`,
    exempleGuide: 'Exemple : deux-cent-quarante-trois s’écrit 243.',
    reponseAttendue: nombre,
    erreurFrequente: {
      valeur: nombre + 10,
      explication: `Vérifie bien la position de chaque chiffre dans ${nombre} (centaines, dizaines, unités).`,
    },
  };
}

export function genererItemRiviereGraduee(seed: number, periode: Ce1Period = 'P4_P5'): Ce1RiviereItem {
  const rng = createSeededRng(seed);
  const max = maxForPeriod(periode);
  const pick = Math.floor(rng() * 3);

  if (pick === 0) {
    const a = Math.floor(rng() * (max + 1));
    const b = Math.floor(rng() * (max + 1));
    const signe: '<' | '>' | '=' = a < b ? '<' : a > b ? '>' : '=';
    return {
      id: `ce1-riviere-cmp-${seed}`,
      periode,
      atelier: 'riviere_graduee',
      variante: 'comparer',
      consigne: `Compare ${a} et ${b} avec <, > ou =.`,
      exempleGuide: 'Exemple : 98 < 102 car 102 a 3 chiffres (une centaine) et 98 n’en a que 2.',
      nombres: [a, b],
      reponseAttendue: signe,
      erreurFrequente: 'Compare d’abord le nombre de chiffres, puis les centaines, les dizaines et enfin les unités.',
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
      id: `ce1-riviere-rng-${seed}`,
      periode,
      atelier: 'riviere_graduee',
      variante: 'ranger',
      consigne: `Range ces 4 nombres du plus petit au plus grand : ${nombres.join(', ')}.`,
      exempleGuide: 'Exemple : 89 < 243 < 304 < 1 000.',
      nombres,
      reponseAttendue: tries,
      erreurFrequente: 'Vérifie que chaque nombre est strictement plus petit que le suivant.',
    };
  }

  // Demi-droite graduée (pas de 10, 50 ou 100)
  const pas = periode === 'P1' ? 10 : periode === 'P2_P3' ? 50 : 100;
  const maxSteps = Math.floor(max / pas);
  const debutSteps = Math.floor(rng() * Math.max(1, maxSteps - 5));
  const debut = debutSteps * pas;
  const fin = Math.min(max, debut + 5 * pas);
  const offset = 1 + Math.floor(rng() * Math.max(1, Math.floor((fin - debut) / pas)));
  const cible = debut + offset * pas;

  return {
    id: `ce1-riviere-grad-${seed}`,
    periode,
    atelier: 'riviere_graduee',
    variante: 'graduer',
    consigne: `Sur la rivière graduée de ${debut} à ${fin} (pas de ${pas}), place le repère sur ${cible}.`,
    exempleGuide: `Chaque grande graduation avance de ${pas}.`,
    nombres: [debut, fin],
    debut,
    fin,
    pas,
    cible,
    reponseAttendue: cible,
    erreurFrequente: `Compte bien de ${pas} en ${pas} à partir de ${debut}.`,
  };
}

export function verifierDecompositionCe1(cargo: Cargo, cible: number, mode: DecompositionMode) {
  return evaluerCargaison(cargo, cible, mode);
}

export { toCanonical };

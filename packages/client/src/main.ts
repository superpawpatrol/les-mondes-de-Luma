import Phaser from 'phaser';
import {
  buildCe1Mission,
  buildCpMission,
  buildJ02Ce1Mission,
  buildJ02CpMission,
  cargoValue,
  casserCoffreEnSacs,
  casserSacEnCristaux,
  evaluerCargaison,
  evaluerStrategieJ02,
  genererAtelierComplementsCe2,
  genererAtelierComplementsCm1,
  regrouperCristauxEnSac,
  regrouperSacsEnCoffre,
  type Cargo,
  type J01StepSpec,
  type J02StepSpec,
} from '@luma/shared';
import { J01UnCoffreDixSacsScene } from './scenes/J01UnCoffreDixSacsScene';
import { J02AtelierComplementsScene } from './scenes/J02AtelierComplementsScene';
import './styles.css';

type ScreenMode = 'accueil' | 'jeu';
type GameId = 'J01' | 'J02';
type DomainFilter = 'all' | 'nombres' | 'mots' | 'sciences' | 'arts';

interface ClasseInfo {
  code: 'CP' | 'CE1' | 'CE2' | 'CM1' | 'CM2';
  resume: string;
  seed: number;
}

interface CatalogGame {
  id: string;
  title: string;
  icon: string;
  domain: Exclude<DomainFilter, 'all'>;
  cluster: 'nord_ouest' | 'centre' | 'nord_est' | 'sud_ouest' | 'sud_est';
  playable?: GameId;
}

const CLASSES: ClasseInfo[] = [
  { code: 'CP', resume: "Entiers jusqu'à 100", seed: 47 },
  { code: 'CE1', resume: "Entiers jusqu'à 1 000", seed: 42 },
  { code: 'CE2', resume: "Entiers jusqu'à 10 000", seed: 52 },
  { code: 'CM1', resume: 'Grands entiers & lots', seed: 62 },
  { code: 'CM2', resume: 'Décimaux & estimation', seed: 72 },
];

const CATALOG_22: CatalogGame[] = [
  // Archipel Nord-Ouest : Mots & Langage
  { id: 'J06', title: 'Les Détectives de Minuit', icon: '🔍', domain: 'mots', cluster: 'nord_ouest' },
  { id: 'J07', title: 'La Forêt des Syllabes', icon: '🌳', domain: 'mots', cluster: 'nord_ouest' },
  { id: 'J08', title: 'Le Château des Mots', icon: '🏰', domain: 'mots', cluster: 'nord_ouest' },
  { id: 'J18', title: 'Le Port des Langues', icon: '⛵', domain: 'mots', cluster: 'nord_ouest' },

  // Île Centrale : Sciences & Découvertes
  { id: 'J09', title: 'Les Gardiens du Temps', icon: '⏳', domain: 'sciences', cluster: 'centre' },
  { id: 'J10', title: 'L’Académie des Explorateurs', icon: '🎈', domain: 'sciences', cluster: 'centre' },
  { id: 'J11', title: 'L’Observatoire des Nuages', icon: '🔭', domain: 'sciences', cluster: 'centre' },
  { id: 'J12', title: 'La Gazette des Lucioles', icon: '✨', domain: 'sciences', cluster: 'centre' },
  { id: 'J13', title: 'Le Laboratoire des Saisons', icon: '🌿', domain: 'sciences', cluster: 'centre' },

  // Archipel Nord-Est : Arts & Mouvement
  { id: 'J19', title: 'Le Musée des Couleurs', icon: '🎨', domain: 'arts', cluster: 'nord_est' },
  { id: 'J20', title: 'L’Orchestre des Échos', icon: '🎵', domain: 'arts', cluster: 'nord_est' },
  { id: 'J21', title: 'La Caravane en Mouvement', icon: '🏕️', domain: 'arts', cluster: 'nord_est' },
  { id: 'J22', title: 'La Fabrique des Automates', icon: '🤖', domain: 'arts', cluster: 'nord_est' },

  // Archipel Sud-Ouest : Nombres & Calculs (J01 & J02 jouables !)
  { id: 'J01', title: 'L’Archipel des Nombres', icon: '🏝️', domain: 'nombres', cluster: 'sud_ouest', playable: 'J01' },
  { id: 'J02', title: 'Le Royaume des Calculs', icon: '⚙️', domain: 'nombres', cluster: 'sud_ouest', playable: 'J02' },
  { id: 'J03', title: 'La Pâtisserie des Fractions', icon: '🥧', domain: 'nombres', cluster: 'sud_ouest' },
  { id: 'J04', title: 'Les Architectes du Cristal', icon: '💎', domain: 'nombres', cluster: 'sud_ouest' },
  { id: 'J05', title: 'Le Comptoir des Mesures', icon: '⚖️', domain: 'nombres', cluster: 'sud_ouest' },

  // Archipel Sud-Est : Histoire, Géo & EMC
  { id: 'J14', title: 'Les Archives du Sablier', icon: '📜', domain: 'sciences', cluster: 'sud_est' },
  { id: 'J15', title: 'Les Cartographes du Vent', icon: '🧭', domain: 'sciences', cluster: 'sud_est' },
  { id: 'J16', title: 'Le Conseil des Îles', icon: '🏛️', domain: 'sciences', cluster: 'sud_est' },
  { id: 'J17', title: 'Le Jardin des Liens', icon: '🌱', domain: 'sciences', cluster: 'sud_est' },
];

const CLUSTERS: Array<{ key: CatalogGame['cluster']; label: string }> = [
  { key: 'nord_ouest', label: 'Mots & Langage' },
  { key: 'centre', label: 'Sciences & Découvertes' },
  { key: 'nord_est', label: 'Arts & Mouvement' },
  { key: 'sud_ouest', label: 'Nombres & Calculs' },
  { key: 'sud_est', label: 'Histoire, Géo & EMC' },
];

const LUMA_SVG = `
<svg class="luma-avatar" width="66" height="66" viewBox="0 0 80 80" aria-hidden="true">
  <defs>
    <radialGradient id="lumaGold" cx="40%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#fff7ae"/>
      <stop offset="55%" stop-color="#fde047"/>
      <stop offset="100%" stop-color="#f59e0b"/>
    </radialGradient>
  </defs>
  <path d="M10 22 L12 17 L14 22 L19 24 L14 26 L12 31 L10 26 L5 24 Z" fill="#fef08a"/>
  <circle cx="69" cy="24" r="2.6" fill="#fef08a"/>
  <path d="M40 16 C44 16 46 27 50 29 C54 31 65 29 67 33 C69 37 60 44 59 48 C58 52 63 63 59 66 C55 69 46 61 40 61 C34 61 25 69 21 66 C17 63 22 52 21 48 C20 44 11 37 13 33 C15 29 26 31 30 29 C34 27 36 16 40 16 Z"
        fill="url(#lumaGold)" stroke="#b45309" stroke-width="2.6" stroke-linejoin="round"/>
  <ellipse cx="40" cy="18" rx="18" ry="8.5" fill="#ffffff" stroke="#1e3a5f" stroke-width="2.5"/>
  <path d="M24 19 Q40 25 56 19 L54 24 Q40 29 26 24 Z" fill="#1e3a5f"/>
  <circle cx="40" cy="16" r="3.4" fill="#facc15" stroke="#b45309" stroke-width="1"/>
  <ellipse cx="32" cy="40" rx="3.4" ry="4.2" fill="#1e293b"/>
  <circle cx="31" cy="38.5" r="1.3" fill="#ffffff"/>
  <ellipse cx="48" cy="40" rx="3.4" ry="4.2" fill="#1e293b"/>
  <circle cx="47" cy="38.5" r="1.3" fill="#ffffff"/>
  <ellipse cx="26" cy="45" rx="3.6" ry="2" fill="#fb7185" opacity="0.65"/>
  <ellipse cx="54" cy="45" rx="3.6" ry="2" fill="#fb7185" opacity="0.65"/>
  <path d="M35 46 Q40 51 45 46" fill="none" stroke="#92400e" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M28 56 Q40 62 52 56 L49 63 Q40 67 31 63 Z" fill="#ffffff" stroke="#1e3a5f" stroke-width="1.8"/>
  <path d="M34 57 Q40 63 46 57 L43 65 L40 61 L37 65 Z" fill="#ef4444" stroke="#991b1b" stroke-width="1.4"/>
</svg>`;

const COMPASS_SVG = `
<svg class="map-compass" width="82" height="82" viewBox="0 0 100 100" aria-hidden="true">
  <circle cx="50" cy="50" r="38" fill="rgba(255,250,238,0.5)" stroke="#7c532e" stroke-width="3"/>
  <polygon points="50,12 58,48 50,42 42,48" fill="#b45309"/>
  <polygon points="50,88 58,52 50,58 42,52" fill="#7c532e"/>
  <polygon points="12,50 48,42 42,50 48,58" fill="#7c532e"/>
  <polygon points="88,50 52,42 58,50 52,58" fill="#7c532e"/>
  <text x="50" y="9" text-anchor="middle" font-size="11" font-weight="bold" fill="#4e2b0d">N</text>
</svg>`;

function getJ01StepsForClass(cls: ClasseInfo): J01StepSpec[] {
  return cls.code === 'CP' ? buildCpMission(cls.seed) : buildCe1Mission(cls.seed);
}

function getJ02StepsForClass(cls: ClasseInfo): J02StepSpec[] {
  if (cls.code === 'CP') return buildJ02CpMission(cls.seed);
  if (cls.code === 'CE1') return buildJ02Ce1Mission(cls.seed);
  if (cls.code === 'CE2') {
    return [0, 1, 2, 3, 4].map((i) => genererAtelierComplementsCe2(cls.seed + i, 'P3'));
  }
  return [0, 1, 2, 3, 4].map((i) => genererAtelierComplementsCm1(cls.seed + i, 'P3'));
}

const app = document.getElementById('app')!;

app.innerHTML = `
  <div id="home-shell"></div>
  <div id="game-shell" class="is-hidden">
    <div id="hud-top"></div>
    <section class="scene-stage" aria-label="Scène de jeu Luma">
      <div id="phaser-root"></div>
      <button class="floating-help-btn" id="btn-help-top">💡 Aide illustrée</button>
    </section>
    <div id="hud-bottom"></div>
  </div>
`;

const homeShell = document.getElementById('home-shell')!;
const gameShell = document.getElementById('game-shell')!;
const hudTop = document.getElementById('hud-top')!;
const hudBottom = document.getElementById('hud-bottom')!;

let ecranActif: ScreenMode = 'accueil';
let jeuActif: GameId = 'J01';
let classeActive: ClasseInfo = CLASSES[1]!; // CE1 par défaut
let filtreDomaine: DomainFilter = 'all';
let sonActive = true;
let showParentInfo = false;
let showOptionsInfo = false;

// État J01
let j01Steps: J01StepSpec[] = getJ01StepsForClass(classeActive);
let j01Idx = 0;
let cargo: Cargo = { ...j01Steps[0]!.cargoInitial };
let phareAllume = false;

// État J02
let j02Steps: J02StepSpec[] = getJ02StepsForClass(classeActive);
let j02Idx = 0;
let j02Strategie = '';
let j02Reponse = '';
let j02AutomatesRepares = 0;
let j02AutomateActif = false;

// État partagé
let modeCalme = false;
let modeAccompagne = false;
let feedback = '';
let feedbackKind: 'ok' | 'err' | '' = '';
let showHelp = false;

let j01SceneRef: J01UnCoffreDixSacsScene | null = null;
let j02SceneRef: J02AtelierComplementsScene | null = null;
let phaserGame: Phaser.Game | null = null;

function currentJ01Step(): J01StepSpec {
  return j01Steps[j01Idx] ?? j01Steps[0]!;
}

function currentJ02Step(): J02StepSpec {
  return j02Steps[j02Idx] ?? j02Steps[0]!;
}

function syncScene(): void {
  if (jeuActif === 'J01') {
    j01SceneRef?.setStateFromDom(cargo, phareAllume, modeCalme);
  } else {
    const step = currentJ02Step();
    const strat = step.strategiesExemples.find((s) => s.expression === j02Strategie);
    const transformations = strat
      ? strat.transformations
      : j02Strategie
        ? [step.expression, j02Strategie]
        : [step.expression];
    j02SceneRef?.setStateFromDom({
      expression: step.expression,
      transformations,
      automatesRepares: j02AutomatesRepares,
      automateActif: j02AutomateActif,
      modeCalme,
    });
  }
}

function speak(text: string): void {
  if (!sonActive || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'fr-FR';
  window.speechSynthesis.speak(u);
}

function launchGame(gameId: GameId, cls?: ClasseInfo): void {
  if (cls) {
    classeActive = cls;
    j01Steps = getJ01StepsForClass(cls);
    j01Idx = 0;
    cargo = { ...currentJ01Step().cargoInitial };
    phareAllume = false;
    j02Steps = getJ02StepsForClass(cls);
    j02Idx = 0;
    j02Strategie = '';
    j02Reponse = '';
    j02AutomateActif = false;
  }
  ecranActif = 'jeu';
  jeuActif = gameId;
  feedback = '';
  feedbackKind = '';
  showHelp = false;

  if (phaserGame) {
    if (gameId === 'J02') {
      phaserGame.scene.stop('J01UnCoffreDixSacsScene');
      phaserGame.scene.start('J02AtelierComplementsScene');
    } else {
      phaserGame.scene.stop('J02AtelierComplementsScene');
      phaserGame.scene.start('J01UnCoffreDixSacsScene');
    }
  }
  render();
  setTimeout(syncScene, 50);
}

function goHome(): void {
  ecranActif = 'accueil';
  feedback = '';
  feedbackKind = '';
  showHelp = false;
  render();
}

function selectClass(cls: ClasseInfo): void {
  classeActive = cls;
  j01Steps = getJ01StepsForClass(cls);
  j01Idx = 0;
  cargo = { ...currentJ01Step().cargoInitial };
  phareAllume = false;

  j02Steps = getJ02StepsForClass(cls);
  j02Idx = 0;
  j02Strategie = '';
  j02Reponse = '';
  j02AutomateActif = false;

  feedback = '';
  feedbackKind = '';
  showHelp = false;
  render();
  if (ecranActif === 'jeu') syncScene();
}

function adjustCargo(field: keyof Cargo, delta: number): void {
  cargo = { ...cargo, [field]: Math.max(0, cargo[field] + delta) };
  feedback = '';
  feedbackKind = '';
  render();
  syncScene();
}

function doExchange(kind: 'c2b' | 'b2ch' | 'ch2b' | 'b2c'): void {
  const before = `${cargo.coffres}-${cargo.sacs}-${cargo.cristaux}`;
  if (kind === 'c2b') cargo = regrouperCristauxEnSac(cargo);
  if (kind === 'b2ch') cargo = regrouperSacsEnCoffre(cargo);
  if (kind === 'ch2b') cargo = casserCoffreEnSacs(cargo);
  if (kind === 'b2c') cargo = casserSacEnCristaux(cargo);
  const after = `${cargo.coffres}-${cargo.sacs}-${cargo.cristaux}`;
  if (before !== after) {
    feedback = '';
    feedbackKind = '';
    j01SceneRef?.playExchangeFeedback();
  } else {
    feedback = 'Échange impossible avec la cargaison actuelle.';
    feedbackKind = 'err';
  }
  render();
  syncScene();
}

function validateJ01(): void {
  const ch = currentJ01Step();
  const res = evaluerCargaison(cargo, ch.cible, ch.mode);
  if (res.valide) {
    phareAllume = true;
    feedback = res.message;
    feedbackKind = 'ok';
    if (j01Idx < j01Steps.length - 1) {
      setTimeout(() => {
        j01Idx += 1;
        cargo = { ...currentJ01Step().cargoInitial };
        phareAllume = false;
        feedback = '';
        feedbackKind = '';
        render();
        syncScene();
      }, 1100);
    }
  } else {
    feedback = res.indice ? `${res.message} ${res.indice}` : res.message;
    feedbackKind = 'err';
  }
  render();
  syncScene();
}

function validateJ02(): void {
  const step = currentJ02Step();
  const valeur = Number(j02Reponse.replace(',', '.').trim());
  if (!Number.isFinite(valeur) || j02Reponse.trim() === '') {
    feedback = 'Entre un nombre avant de valider.';
    feedbackKind = 'err';
    render();
    return;
  }

  const evalRes = evaluerStrategieJ02(step, {
    valeur,
    ...(j02Strategie ? { expression: j02Strategie } : {}),
  });

  if (evalRes.exact) {
    j02AutomateActif = true;
    j02AutomatesRepares += 1;
    feedback = `${evalRes.message} (Procédure observée : ${evalRes.procedureObservee})`;
    feedbackKind = 'ok';
    j02SceneRef?.playRepairFeedback();
    if (j02Idx < j02Steps.length - 1) {
      setTimeout(() => {
        j02Idx += 1;
        j02Strategie = '';
        j02Reponse = '';
        j02AutomateActif = false;
        feedback = '';
        feedbackKind = '';
        render();
        syncScene();
      }, 1200);
    }
  } else {
    feedback = `${evalRes.message}${evalRes.indice ? ` ${evalRes.indice}` : ''}`;
    feedbackKind = 'err';
  }
  render();
  syncScene();
}

document.getElementById('btn-help-top')?.addEventListener('click', () => {
  showHelp = !showHelp;
  render();
});

function renderHome(): void {
  const totalEtoiles = j01Idx + j02AutomatesRepares;
  const pct = Math.min(100, Math.round((totalEtoiles / 150) * 100));

  const visibleGames =
    filtreDomaine === 'all'
      ? CATALOG_22
      : CATALOG_22.filter((g) => g.domain === filtreDomaine);

  const clustersHtml = CLUSTERS.map((cl) => {
    const items = visibleGames.filter((g) => g.cluster === cl.key);
    if (items.length === 0) return '';
    return `
      <section class="island-cluster" aria-label="${cl.label}">
        <span class="cluster-label">${cl.label}</span>
        ${items
          .map((g) => {
            if (g.playable) {
              return `
                <div class="map-node playable">
                  <div class="node-head">
                    <span>${g.icon} ${g.id} · ${g.title}</span>
                    <span>⭐ ${classeActive.code}</span>
                  </div>
                  <button class="play-gold-btn" data-launch="${g.playable}">▶ JOUER</button>
                </div>
              `;
            }
            return `
              <div class="map-node locked" aria-disabled="true">
                <span>${g.icon} ${g.id} · ${g.title}</span>
                <span class="node-badge-soon">Bientôt</span>
              </div>
            `;
          })
          .join('')}
      </section>
    `;
  }).join('');

  homeShell.innerHTML = `
    <header class="home-topbar">
      <div class="profile-card" aria-label="Profil local anonyme">
        <div class="profile-badge" aria-hidden="true">🧭</div>
        <div class="profile-meta">
          <span class="profile-name">Aventurier Luma</span>
          <div class="profile-bar-wrap">
            <span>⭐</span>
            <div class="profile-track"><div class="profile-fill" style="width:${Math.max(6, pct)}%"></div></div>
            <span>${totalEtoiles} / 150</span>
          </div>
        </div>
      </div>

      <div class="home-emblem">
        ${LUMA_SVG}
        <div class="brand-logo" aria-label="Les Mondes de Luma">
          <span class="line1">LES MONDES</span>
          <span class="line2">
            <span class="de-word">DE</span>
            <span class="l-letter l-l">L</span><span class="l-letter l-u">U</span><span class="l-letter l-m">M</span><span class="l-letter l-a">A</span>
          </span>
        </div>
      </div>

      <div class="home-actions-top">
        <button class="parchment-btn" id="home-btn-trophees">🏆 Progrès (${totalEtoiles})</button>
        <button class="parchment-btn" id="home-btn-options">⚙️ Options</button>
      </div>
    </header>

    <main class="parchment-scroll" aria-label="La carte aux 22 jeux">
      <div class="map-header-stack">
        <div class="map-banner">LA CARTE AUX 22 JEUX · SÉLECTIONNE TON AVENTURE !</div>
        <div class="domain-tabs" role="tablist" aria-label="Filtrer par domaine">
          <button class="domain-tab ${filtreDomaine === 'all' ? 'active' : ''}" data-domain="all">Tous les jeux (22)</button>
          <button class="domain-tab ${filtreDomaine === 'nombres' ? 'active' : ''}" data-domain="nombres">Nombres & Calculs</button>
          <button class="domain-tab ${filtreDomaine === 'mots' ? 'active' : ''}" data-domain="mots">Mots & Langage</button>
          <button class="domain-tab ${filtreDomaine === 'sciences' ? 'active' : ''}" data-domain="sciences">Sciences & Découvertes</button>
          <button class="domain-tab ${filtreDomaine === 'arts' ? 'active' : ''}" data-domain="arts">Arts & Mouvement</button>
        </div>
      </div>

      ${showOptionsInfo ? `<div class="help-drawer" role="region" aria-label="Options d'accessibilité">
        <strong>Options & Accessibilité :</strong>
        <button class="mini-pill" id="opt-calme">😌 Mode calme : ${modeCalme ? 'Activé' : 'Désactivé'}</button>
        ${CLASSES.map((c) => `<button class="mini-pill" data-opt-cls="${c.code}" style="${c.code === classeActive.code ? 'background:#fde68a;font-weight:900;' : ''}">Classe ${c.code}</button>`).join('')}
      </div>` : ''}

      ${showParentInfo ? `<div class="help-drawer" role="region" aria-label="Informations parents">
        <strong>Aide / Parents :</strong> Profil local anonyme, 100 % hors ligne après installation, sans chronomètre ni pénalité.
        Actuellement jouables : <strong>J01 • L’Archipel des Nombres</strong> et <strong>J02 • Le Royaume des Calculs</strong> (CP à CM2 + passerelles).
      </div>` : ''}

      <div class="archipelago-map">
        <svg class="map-route-svg" viewBox="0 0 1200 500" preserveAspectRatio="none" aria-hidden="true">
          <path d="M180 390 Q240 240 300 180 T600 220 T960 150 T920 380" fill="none" stroke="#9f1239" stroke-width="4" stroke-dasharray="10 10" opacity="0.55"/>
        </svg>
        ${clustersHtml}
        ${COMPASS_SVG}
      </div>
    </main>

    <footer class="home-bottombar">
      <div class="home-bottom-group">
        <label for="home-class-select" class="parchment-btn" style="cursor:pointer;">
          🧭 Classe :
          <select id="home-class-select" style="font:inherit;font-weight:900;background:transparent;border:none;color:inherit;cursor:pointer;">
            ${CLASSES.map((c) => `<option value="${c.code}" ${c.code === classeActive.code ? 'selected' : ''}>${c.code}</option>`).join('')}
          </select>
        </label>
      </div>
      <div class="home-bottom-group">
        <button class="parchment-btn" id="home-btn-libre">🗺 Mode Libre (J01)</button>
        <button class="parchment-btn" id="home-btn-defis">✨ Défi Calculs (J02)</button>
      </div>
      <div class="home-bottom-group">
        <button class="parchment-btn" id="home-btn-son">🔊 Son : ${sonActive ? 'Activé' : 'Désactivé'}</button>
        <button class="parchment-btn" id="home-btn-parents">❓ Aide / Parents</button>
      </div>
    </footer>
  `;

  homeShell.querySelectorAll<HTMLButtonElement>('[data-domain]').forEach((btn) => {
    btn.addEventListener('click', () => {
      filtreDomaine = (btn.dataset.domain as DomainFilter) ?? 'all';
      render();
    });
  });

  homeShell.querySelectorAll<HTMLButtonElement>('[data-launch]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const g = btn.dataset.launch as GameId | undefined;
      if (g) launchGame(g, classeActive);
    });
  });

  homeShell.querySelectorAll<HTMLButtonElement>('[data-opt-cls]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const found = CLASSES.find((c) => c.code === btn.dataset.optCls);
      if (found) selectClass(found);
    });
  });

  const clsSelect = document.getElementById('home-class-select') as HTMLSelectElement | null;
  clsSelect?.addEventListener('change', () => {
    const found = CLASSES.find((c) => c.code === clsSelect.value);
    if (found) selectClass(found);
  });

  document.getElementById('home-btn-options')?.addEventListener('click', () => {
    showOptionsInfo = !showOptionsInfo;
    render();
  });
  document.getElementById('opt-calme')?.addEventListener('click', () => {
    modeCalme = !modeCalme;
    render();
  });
  document.getElementById('home-btn-libre')?.addEventListener('click', () => launchGame('J01', classeActive));
  document.getElementById('home-btn-defis')?.addEventListener('click', () => launchGame('J02', classeActive));
  document.getElementById('home-btn-son')?.addEventListener('click', () => {
    sonActive = !sonActive;
    render();
  });
  document.getElementById('home-btn-parents')?.addEventListener('click', () => {
    showParentInfo = !showParentInfo;
    render();
  });
}

function render(): void {
  document.body.classList.toggle('mode-calme', modeCalme);
  document.body.classList.toggle('home-screen', ecranActif === 'accueil');

  if (ecranActif === 'accueil') {
    homeShell.classList.remove('is-hidden');
    gameShell.classList.add('is-hidden');
    renderHome();
    return;
  }

  homeShell.classList.add('is-hidden');
  gameShell.classList.remove('is-hidden');

  const stepsLen = jeuActif === 'J01' ? j01Steps.length : j02Steps.length;
  const activeIdx = jeuActif === 'J01' ? j01Idx : j02Idx;
  const progressPct = Math.round(((activeIdx + 1) / stepsLen) * 100);
  const stars = '★'.repeat(activeIdx + 1) + '☆'.repeat(stepsLen - activeIdx - 1);

  hudTop.innerHTML = `
    <header class="topbar">
      <div class="brand-box">
        ${LUMA_SVG}
        <div class="brand-logo" aria-label="Les Mondes de Luma">
          <span class="line1">LES MONDES</span>
          <span class="line2">
            <span class="de-word">DE</span>
            <span class="l-letter l-l">L</span><span class="l-letter l-u">U</span><span class="l-letter l-m">M</span><span class="l-letter l-a">A</span>
          </span>
        </div>
      </div>

      <nav class="class-ribbon" aria-label="Choix du jeu et de la classe">
        <button class="class-tab" id="btn-home-top">🗺 Carte</button>
        <button class="class-tab ${jeuActif === 'J01' ? 'active' : ''}" data-game="J01" aria-pressed="${jeuActif === 'J01'}">
          <span>🏝 J01</span>
        </button>
        <button class="class-tab ${jeuActif === 'J02' ? 'active' : ''}" data-game="J02" aria-pressed="${jeuActif === 'J02'}">
          <span>⚙️ J02</span>
        </button>
        ${CLASSES.map((c) => {
          const active = c.code === classeActive.code;
          return `<button class="class-tab ${active ? 'active' : ''}" data-cls="${c.code}" aria-pressed="${active}">
            <span>${active ? '⭐ ' : '🏅 '}${c.code}</span>
          </button>`;
        }).join('')}
      </nav>

      <div class="mission-hud">
        <div class="mission-pill">
          <span class="m-title">${jeuActif} · Défi ${activeIdx + 1} / ${stepsLen}</span>
          <div class="mission-bar">
            <div class="mission-track"><div class="mission-fill" style="width:${progressPct}%"></div></div>
            <span class="mission-stars" aria-label="Progression">${stars}</span>
          </div>
        </div>
        <button class="btn-pause-top" id="btn-pause-top" aria-label="Mettre en pause">⏸</button>
      </div>
    </header>
  `;

  if (jeuActif === 'J01') {
    const ch = currentJ01Step();
    const total = cargoValue(cargo);
    hudBottom.innerHTML = `
      <section class="luma-dialogue" aria-live="polite">
        ${LUMA_SVG}
        <div class="speech-bubble">
          <h2>J01 · ${classeActive.code} · ${ch.titre}</h2>
          <p>${ch.consigne}</p>
          <p><strong>Cargaison actuelle :</strong> ${cargo.coffres} coffre${cargo.coffres > 1 ? 's' : ''}, ${cargo.sacs} sac${cargo.sacs > 1 ? 's' : ''}, ${cargo.cristaux} cristal${cargo.cristaux > 1 ? 'ux' : ''} (total : ${total}).</p>
        </div>
      </section>

      <main class="control-board">
        ${feedback ? `<div class="feedback-banner ${feedbackKind}" role="status">${feedback}</div>` : ''}
        ${showHelp ? `<div class="help-drawer">💡 <strong>Aide illustrée :</strong> ${ch.aideIllustree}</div>` : ''}
        ${modeAccompagne ? `<div class="help-drawer">👥 <strong>Version accompagnée (adulte) :</strong> ${ch.versionAccompagnee}</div>` : ''}

        <div class="board-row">
          <div class="pill-cluster">
            <button class="wood-btn" id="add-coffre">🧰 +1 Coffre (100)</button>
            <button class="wood-btn" id="sub-coffre" ${cargo.coffres === 0 ? 'disabled' : ''}>-1 Coffre</button>
          </div>
          <div class="pill-cluster">
            <button class="wood-btn" id="add-sac">💰 +1 Sac (10)</button>
            <button class="wood-btn" id="sub-sac" ${cargo.sacs === 0 ? 'disabled' : ''}>-1 Sac</button>
          </div>
          <div class="pill-cluster">
            <button class="wood-btn" id="add-cristal">💎 +1 Cristal (1)</button>
            <button class="wood-btn" id="sub-cristal" ${cargo.cristaux === 0 ? 'disabled' : ''}>-1 Cristal</button>
          </div>
        </div>

        <div class="board-row">
          <button class="wood-btn ${cargo.cristaux >= 10 ? 'gold-action' : ''}" id="ex-c2b" ${cargo.cristaux < 10 ? 'disabled' : ''}>✨ Regrouper 10 cristaux → 1 sac</button>
          <button class="wood-btn ${cargo.sacs >= 10 ? 'gold-action' : ''}" id="ex-b2ch" ${cargo.sacs < 10 ? 'disabled' : ''}>💰 Regrouper 10 sacs → 1 coffre</button>
          <button class="wood-btn" id="ex-ch2b" ${cargo.coffres < 1 ? 'disabled' : ''}>🧰 Casser 1 coffre → 10 sacs</button>
          <button class="wood-btn" id="ex-b2c" ${cargo.sacs < 1 ? 'disabled' : ''}>💰 Casser 1 sac → 10 cristaux</button>
        </div>

        <div class="board-row">
          <button class="validate-btn" id="btn-validate">✓ VALIDER LA CARGAISON</button>
          <button class="wood-btn" id="btn-help">💡 Aide illustrée</button>
          <button class="wood-btn" id="btn-tts">📖 Lire l'aide</button>
          <button class="wood-btn" id="btn-skip">⏭ Passer cette étape</button>
          <button class="wood-btn" id="btn-pause">⏸ Pause</button>
        </div>

        <footer class="board-footer">
          <span>J01 · Niveau <strong>${classeActive.code}</strong> (${classeActive.resume})</span>
          <div class="footer-pills">
            <button class="mini-pill" id="btn-calme">😌 Mode calme : ${modeCalme ? 'activé' : 'désactivé'}</button>
            <button class="mini-pill" id="btn-accompagnee">👥 Version accompagnée</button>
            <button class="mini-pill" id="btn-reset">🗺 Retour à la carte</button>
          </div>
        </footer>
      </main>
    `;

    document.getElementById('add-coffre')?.addEventListener('click', () => adjustCargo('coffres', 1));
    document.getElementById('sub-coffre')?.addEventListener('click', () => adjustCargo('coffres', -1));
    document.getElementById('add-sac')?.addEventListener('click', () => adjustCargo('sacs', 1));
    document.getElementById('sub-sac')?.addEventListener('click', () => adjustCargo('sacs', -1));
    document.getElementById('add-cristal')?.addEventListener('click', () => adjustCargo('cristaux', 1));
    document.getElementById('sub-cristal')?.addEventListener('click', () => adjustCargo('cristaux', -1));
    document.getElementById('ex-c2b')?.addEventListener('click', () => doExchange('c2b'));
    document.getElementById('ex-b2ch')?.addEventListener('click', () => doExchange('b2ch'));
    document.getElementById('ex-ch2b')?.addEventListener('click', () => doExchange('ch2b'));
    document.getElementById('ex-b2c')?.addEventListener('click', () => doExchange('b2c'));
    document.getElementById('btn-validate')?.addEventListener('click', validateJ01);
    document.getElementById('btn-tts')?.addEventListener('click', () => speak(ch.aideAudio));
    document.getElementById('btn-skip')?.addEventListener('click', () => {
      j01Idx = (j01Idx + 1) % j01Steps.length;
      cargo = { ...currentJ01Step().cargoInitial };
      phareAllume = false;
      feedback = '';
      feedbackKind = '';
      render();
      syncScene();
    });
  } else {
    const step = currentJ02Step();
    hudBottom.innerHTML = `
      <section class="luma-dialogue" aria-live="polite">
        ${LUMA_SVG}
        <div class="speech-bubble">
          <h2>J02 · ${classeActive.code} · ${step.titre}</h2>
          <p>${step.consigne}</p>
          <p><strong>Opération :</strong> ${step.expression} · <strong>Automates réparés :</strong> ${j02AutomatesRepares}</p>
        </div>
      </section>

      <main class="control-board">
        ${feedback ? `<div class="feedback-banner ${feedbackKind}" role="status">${feedback}</div>` : ''}
        ${showHelp ? `<div class="help-drawer">💡 <strong>Aide illustrée :</strong> ${step.aideIllustree}</div>` : ''}
        ${modeAccompagne ? `<div class="help-drawer">👥 <strong>Atelier calcul posé (adulte) :</strong> ${step.versionAccompagnee}</div>` : ''}

        <div class="board-row">
          ${step.strategiesExemples.map((s) => `<button class="wood-btn ${j02Strategie === s.expression ? 'gold-action' : ''}" data-strat="${s.expression}">⚙️ Stratégie : ${s.label}</button>`).join('')}
        </div>

        <div class="board-row">
          <label for="j02-answer-input"><strong>Ta réponse :</strong></label>
          <input id="j02-answer-input" type="text" inputmode="numeric" value="${j02Reponse}" placeholder="Résultat" style="font-size:20px;padding:8px 14px;border-radius:10px;border:2px solid #92400e;width:150px;" />
          <button class="validate-btn" id="btn-j02-validate">✓ RÉPARER L’AUTOMATE</button>
        </div>

        <div class="board-row">
          <button class="wood-btn" id="btn-help">💡 Aide illustrée</button>
          <button class="wood-btn" id="btn-tts">📖 Lire l'aide</button>
          <button class="wood-btn" id="btn-skip">⏭ Passer cette étape</button>
          <button class="wood-btn" id="btn-pause">⏸ Pause</button>
        </div>

        <footer class="board-footer">
          <span>J02 · Le Royaume des Calculs · Niveau <strong>${classeActive.code}</strong></span>
          <div class="footer-pills">
            <button class="mini-pill" id="btn-calme">😌 Mode calme : ${modeCalme ? 'activé' : 'désactivé'}</button>
            <button class="mini-pill" id="btn-accompagnee">👥 Calcul posé (adulte)</button>
            <button class="mini-pill" id="btn-reset">🗺 Retour à la carte</button>
          </div>
        </footer>
      </main>
    `;

    hudBottom.querySelectorAll<HTMLButtonElement>('[data-strat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        j02Strategie = btn.dataset.strat ?? '';
        render();
        syncScene();
      });
    });

    const ansInput = document.getElementById('j02-answer-input') as HTMLInputElement | null;
    ansInput?.addEventListener('input', (e) => {
      j02Reponse = (e.target as HTMLInputElement).value;
    });
    ansInput?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') validateJ02();
    });
    document.getElementById('btn-j02-validate')?.addEventListener('click', validateJ02);
    document.getElementById('btn-tts')?.addEventListener('click', () => speak(step.aideAudio));
    document.getElementById('btn-skip')?.addEventListener('click', () => {
      j02Idx = (j02Idx + 1) % j02Steps.length;
      j02Strategie = '';
      j02Reponse = '';
      j02AutomateActif = false;
      feedback = '';
      feedbackKind = '';
      render();
      syncScene();
    });
  }

  document.getElementById('btn-home-top')?.addEventListener('click', goHome);
  hudTop.querySelectorAll<HTMLButtonElement>('[data-game]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const g = btn.dataset.game as GameId | undefined;
      if (g) launchGame(g);
    });
  });

  hudTop.querySelectorAll<HTMLButtonElement>('[data-cls]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const found = CLASSES.find((c) => c.code === btn.dataset.cls);
      if (found) selectClass(found);
    });
  });

  document.getElementById('btn-help')?.addEventListener('click', () => {
    showHelp = !showHelp;
    render();
  });
  document.getElementById('btn-calme')?.addEventListener('click', () => {
    modeCalme = !modeCalme;
    render();
    syncScene();
  });
  document.getElementById('btn-accompagnee')?.addEventListener('click', () => {
    modeAccompagne = !modeAccompagne;
    render();
  });
  const onPause = () => {
    feedback = 'Partie mise en pause. Ta progression est conservée.';
    feedbackKind = 'ok';
    render();
  };
  document.getElementById('btn-pause')?.addEventListener('click', onPause);
  document.getElementById('btn-pause-top')?.addEventListener('click', onPause);
  document.getElementById('btn-reset')?.addEventListener('click', goHome);
}

render();

const j01Scene = new J01UnCoffreDixSacsScene();
const j02Scene = new J02AtelierComplementsScene();
const game = new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'phaser-root',
  width: 1800,
  height: 660,
  transparent: false,
  backgroundColor: '#5bc0f8',
  scale: {
    mode: Phaser.Scale.NONE,
  },
  audio: {
    noAudio: true,
  },
  scene: [j01Scene, j02Scene],
});

phaserGame = game;
game.events.once('ready', () => {
  j01SceneRef = j01Scene;
  j02SceneRef = j02Scene;
  syncScene();
});

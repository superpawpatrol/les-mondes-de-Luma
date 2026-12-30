import Phaser from 'phaser';
import {
  LUMA_CATALOG_22,
  buildCe1Mission,
  buildCpMission,
  buildJ02Ce1Mission,
  buildJ02CpMission,
  buildJ03Ce1Mission,
  cargoValue,
  casserCoffreEnSacs,
  casserSacEnCristaux,
  evaluerCargaison,
  evaluerStrategieJ02,
  evaluerTablePartagesCe1,
  genererAtelierComplementsCe2,
  genererAtelierComplementsCm1,
  regrouperCristauxEnSac,
  regrouperSacsEnCoffre,
  sontPartsEgales,
  type Cargo,
  type CatalogCluster,
  type CatalogDomain,
  type GaletteDecoupe,
  type J01StepSpec,
  type J02StepSpec,
  type J03StepSpec,
} from '@luma/shared';
import { J01UnCoffreDixSacsScene } from './scenes/J01UnCoffreDixSacsScene';
import { J02AtelierComplementsScene } from './scenes/J02AtelierComplementsScene';
import { J03TableDesPartagesScene } from './scenes/J03TableDesPartagesScene';
import './styles/luma-tokens.css';
import './styles.css';

type ScreenMode = 'accueil' | 'jeu';
type GameId = 'J01' | 'J02' | 'J03';
type DomainFilter = 'all' | CatalogDomain;

interface ClasseInfo {
  code: 'CP' | 'CE1' | 'CE2' | 'CM1' | 'CM2';
  resume: string;
  seed: number;
}

const CLASSES: ClasseInfo[] = [
  { code: 'CP', resume: "Entiers jusqu'à 100", seed: 47 },
  { code: 'CE1', resume: "Entiers jusqu'à 1 000", seed: 42 },
  { code: 'CE2', resume: "Entiers jusqu'à 10 000", seed: 52 },
  { code: 'CM1', resume: 'Grands entiers & lots', seed: 62 },
  { code: 'CM2', resume: 'Décimaux & estimation', seed: 72 },
];

const CLUSTERS: Array<{ key: CatalogCluster; label: string }> = [
  { key: 'nord_ouest', label: 'Mots & Langage' },
  { key: 'centre', label: 'Sciences & Découvertes' },
  { key: 'nord_est', label: 'Arts & Mouvement' },
  { key: 'sud_ouest', label: 'Nombres & Calculs' },
  { key: 'sud_est', label: 'Histoire, Géo & EMC' },
];

function renderSlotTray(
  label: string,
  count: number,
  icon: string,
  cellClass: 'tray-cell--chest' | 'tray-cell--sack' | 'tray-cell--crystal',
): string {
  const filled = Math.min(10, Math.max(0, count));
  const cells = Array.from({ length: 10 }, (_, idx) =>
    idx < filled
      ? `<div class="tray-cell ${cellClass}" aria-hidden="true">${icon}</div>`
      : `<div class="tray-cell luma-slot-tray__cell--ghost" aria-hidden="true"></div>`,
  ).join('');
  return `
    <div class="tray-card">
      <div class="tray-header">
        <span>${label}</span>
        <span class="luma-tabular">${count}</span>
      </div>
      <div class="luma-slot-tray" role="img" aria-label="${label} : ${count} sur plateau de 10 cases">
        ${cells}
      </div>
    </div>
  `;
}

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
let classeActive: ClasseInfo = CLASSES[1]!;
let filtreDomaine: DomainFilter = 'all';
let sonActive = true;
let showParentInfo = false;
let showOptionsInfo = false;

let j01Steps: J01StepSpec[] = getJ01StepsForClass(classeActive);
let j01Idx = 0;
let cargo: Cargo = { ...j01Steps[0]!.cargoInitial };
let phareAllume = false;

let j02Steps: J02StepSpec[] = getJ02StepsForClass(classeActive);
let j02Idx = 0;
let j02Strategie = '';
let j02Reponse = '';
let j02AutomatesRepares = 0;
let j02AutomateActif = false;

const j03Steps: J03StepSpec[] = buildJ03Ce1Mission();
let j03Idx = 0;
let j03Decoupe: GaletteDecoupe = {
  uniteRef: j03Steps[0]!.decoupeInitiale.uniteRef,
  taillesParts: [...j03Steps[0]!.decoupeInitiale.taillesParts],
  partsSelectionnees: [...j03Steps[0]!.decoupeInitiale.partsSelectionnees],
};
let j03GalettesServies = 0;

let modeCalme = false;
let modeAccompagne = false;
let feedback = '';
let feedbackKind: 'ok' | 'err' | '' = '';
let showHelp = false;

let j01SceneRef: J01UnCoffreDixSacsScene | null = null;
let j02SceneRef: J02AtelierComplementsScene | null = null;
let j03SceneRef: J03TableDesPartagesScene | null = null;
let phaserGame: Phaser.Game | null = null;

function currentJ01Step(): J01StepSpec {
  return j01Steps[j01Idx] ?? j01Steps[0]!;
}

function currentJ02Step(): J02StepSpec {
  return j02Steps[j02Idx] ?? j02Steps[0]!;
}

function currentJ03Step(): J03StepSpec {
  return j03Steps[j03Idx] ?? j03Steps[0]!;
}

function syncScene(): void {
  if (jeuActif === 'J01') {
    j01SceneRef?.setStateFromDom(cargo, phareAllume, modeCalme);
  } else if (jeuActif === 'J02') {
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
  } else {
    const step = currentJ03Step();
    j03SceneRef?.setStateFromDom({
      titre: `J03 • ${step.titre}`,
      taillesParts: j03Decoupe.taillesParts,
      partsSelectionnees: j03Decoupe.partsSelectionnees,
      galettesServies: j03GalettesServies,
      partsEgales: sontPartsEgales(j03Decoupe.taillesParts),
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

function launchGame(gameId: GameId): void {
  ecranActif = 'jeu';
  jeuActif = gameId;
  feedback = '';
  feedbackKind = '';
  showHelp = false;
  if (phaserGame) {
    phaserGame.scene.stop('J01UnCoffreDixSacsScene');
    phaserGame.scene.stop('J02AtelierComplementsScene');
    phaserGame.scene.stop('J03TableDesPartagesScene');
    if (gameId === 'J01') phaserGame.scene.start('J01UnCoffreDixSacsScene');
    else if (gameId === 'J02') phaserGame.scene.start('J02AtelierComplementsScene');
    else phaserGame.scene.start('J03TableDesPartagesScene');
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

function resetJ03Step(): void {
  const s = currentJ03Step();
  j03Decoupe = {
    uniteRef: s.decoupeInitiale.uniteRef,
    taillesParts: [...s.decoupeInitiale.taillesParts],
    partsSelectionnees: [...s.decoupeInitiale.partsSelectionnees],
  };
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

  j03Idx = 0;
  resetJ03Step();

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

function validateJ03(): void {
  const step = currentJ03Step();
  const evalRes = evaluerTablePartagesCe1(j03Decoupe, step.cible, step.uniteRefAttendue);
  if (evalRes.exact) {
    j03GalettesServies += 1;
    feedback = evalRes.message;
    feedbackKind = 'ok';
    j03SceneRef?.playSuccessFeedback();
    if (j03Idx < j03Steps.length - 1) {
      setTimeout(() => {
        j03Idx += 1;
        resetJ03Step();
        feedback = '';
        feedbackKind = '';
        render();
        syncScene();
      }, 1200);
    }
  } else {
    feedback = evalRes.message;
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
  const totalEtoiles = j01Idx + j02AutomatesRepares + j03GalettesServies;
  const pct = Math.min(100, Math.round((totalEtoiles / 150) * 100));

  const visibleGames =
    filtreDomaine === 'all'
      ? LUMA_CATALOG_22
      : LUMA_CATALOG_22.filter((g) => g.domain === filtreDomaine);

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
                  <span>${g.icon} ${g.id} · ${g.title}</span>
                  <button class="play-gold-btn" data-launch="${g.playable}">▶ JOUER</button>
                </div>
              `;
            }
            return `
              <div class="map-node locked" aria-disabled="true">
                <span>${g.icon} ${g.id} · ${g.title}</span>
                <span class="node-badge-soon">🔒 Bientôt</span>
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
            <span class="luma-tabular">${totalEtoiles} / 150</span>
          </div>
        </div>
      </div>

      <div class="home-emblem">
        <div class="brand-logo" aria-label="Les Mondes de Luma">
          <span class="line1">LES MONDES</span>
          <span class="line2">
            <span class="de-word">DE</span>
            <span class="l-l">L</span><span class="l-u">U</span><span class="l-m">M</span><span class="l-a">A</span>
          </span>
        </div>
      </div>

      <div class="home-actions-top">
        <button class="parchment-btn" id="home-btn-trophees">🏆 Progrès (<span class="luma-tabular">${totalEtoiles}</span>)</button>
        <button class="parchment-btn" id="home-btn-options">⚙️ Options</button>
      </div>
    </header>

    <main class="parchment-scroll" aria-label="La carte aux 22 jeux">
      <div class="map-header-stack">
        <div class="map-banner">LA CARTE AUX 22 JEUX · SÉLECTIONNE TON AVENTURE !</div>
        <div class="domain-tabs" role="tablist" aria-label="Filtrer par domaine">
          <button class="domain-tab ${filtreDomaine === 'all' ? 'active' : ''}" data-domain="all">Tous les jeux (<span class="luma-tabular">22</span>)</button>
          <button class="domain-tab ${filtreDomaine === 'nombres' ? 'active' : ''}" data-domain="nombres">Nombres & Calculs</button>
          <button class="domain-tab ${filtreDomaine === 'mots' ? 'active' : ''}" data-domain="mots">Mots & Langage</button>
          <button class="domain-tab ${filtreDomaine === 'sciences' ? 'active' : ''}" data-domain="sciences">Sciences & Découvertes</button>
          <button class="domain-tab ${filtreDomaine === 'arts' ? 'active' : ''}" data-domain="arts">Arts & Mouvement</button>
        </div>
      </div>

      ${showOptionsInfo ? `<div class="help-drawer" role="region" aria-label="Options d'accessibilité">
        <strong>Options d’accessibilité :</strong>
        <button class="mini-pill" id="opt-calme">😌 Mode calme : ${modeCalme ? 'Activé' : 'Désactivé'}</button>
      </div>` : ''}

      ${showParentInfo ? `<div class="help-drawer" role="region" aria-label="Informations parents">
        <strong>Aide / Parents :</strong> Profil local anonyme, 100 % hors ligne après installation, sans chronomètre ni pénalité.
        Le choix de la classe se fait à l’intérieur de chaque jeu.
      </div>` : ''}

      <div class="archipelago-map">
        ${clustersHtml}
      </div>
    </main>

    <footer class="home-bottombar">
      <div class="home-bottom-group">
        <button class="parchment-btn" id="home-btn-libre">🗺 Mode Libre (J01)</button>
        <button class="parchment-btn" id="home-btn-defis">✨ Défi Calculs (J02)</button>
        <button class="parchment-btn" id="home-btn-j03">🥧 Pâtisserie (J03)</button>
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
      if (g) launchGame(g);
    });
  });

  document.getElementById('home-btn-options')?.addEventListener('click', () => {
    showOptionsInfo = !showOptionsInfo;
    render();
  });
  document.getElementById('opt-calme')?.addEventListener('click', () => {
    modeCalme = !modeCalme;
    render();
  });
  document.getElementById('home-btn-libre')?.addEventListener('click', () => launchGame('J01'));
  document.getElementById('home-btn-defis')?.addEventListener('click', () => launchGame('J02'));
  document.getElementById('home-btn-j03')?.addEventListener('click', () => launchGame('J03'));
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

  const stepsLen = jeuActif === 'J01' ? j01Steps.length : jeuActif === 'J02' ? j02Steps.length : j03Steps.length;
  const activeIdx = jeuActif === 'J01' ? j01Idx : jeuActif === 'J02' ? j02Idx : j03Idx;
  const progressPct = Math.round(((activeIdx + 1) / stepsLen) * 100);
  const stars = '★'.repeat(activeIdx + 1) + '☆'.repeat(stepsLen - activeIdx - 1);

  hudTop.innerHTML = `
    <header class="topbar">
      <div class="brand-box">
        <div class="brand-logo" aria-label="Les Mondes de Luma">
          <span class="line1">LES MONDES</span>
          <span class="line2">
            <span class="de-word">DE</span>
            <span class="l-l">L</span><span class="l-u">U</span><span class="l-m">M</span><span class="l-a">A</span>
          </span>
        </div>
      </div>

      <nav class="class-ribbon" aria-label="Navigation et choix de la classe">
        <button class="class-tab" id="btn-home-top">🗺 Carte</button>
        ${CLASSES.map((c) => {
          const active = c.code === classeActive.code;
          return `<button class="class-tab ${active ? 'active' : ''}" data-cls="${c.code}" aria-pressed="${active}">
            <span>${active ? '⭐ ' : ''}${c.code}</span>
          </button>`;
        }).join('')}
      </nav>

      <div class="mission-hud">
        <div class="mission-pill">
          <span class="m-title">${jeuActif} · Défi <span class="luma-tabular">${activeIdx + 1} / ${stepsLen}</span></span>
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
        <div class="speech-bubble">
          <h2>J01 · ${classeActive.code} · ${ch.titre}</h2>
          <p>${ch.consigne}</p>
          <p><strong>Cargaison actuelle :</strong> <span class="luma-tabular">${cargo.coffres}</span> coffres, <span class="luma-tabular">${cargo.sacs}</span> sacs, <span class="luma-tabular">${cargo.cristaux}</span> cristaux (total : <strong class="luma-tabular">${total}</strong>).</p>
        </div>
      </section>

      <main class="control-board">
        ${feedback ? `<div class="feedback-banner ${feedbackKind}" role="status">${feedback}</div>` : ''}
        ${showHelp ? `<div class="help-drawer">💡 <strong>Aide illustrée :</strong> ${ch.aideIllustree}</div>` : ''}
        ${modeAccompagne ? `<div class="help-drawer">👥 <strong>Version accompagnée (adulte) :</strong> ${ch.versionAccompagnee}</div>` : ''}

        <div class="trays-grid" aria-label="Plateaux de cargaison à 10 cases">
          ${renderSlotTray('Coffres (100)', cargo.coffres, '🧰', 'tray-cell--chest')}
          ${renderSlotTray('Sacs (10)', cargo.sacs, '💰', 'tray-cell--sack')}
          ${renderSlotTray('Cristaux (1)', cargo.cristaux, '💎', 'tray-cell--crystal')}
        </div>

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
  } else if (jeuActif === 'J02') {
    const step = currentJ02Step();
    hudBottom.innerHTML = `
      <section class="luma-dialogue" aria-live="polite">
        <div class="speech-bubble">
          <h2>J02 · ${classeActive.code} · ${step.titre}</h2>
          <p>${step.consigne}</p>
          <p><strong>Opération :</strong> <span class="luma-tabular">${step.expression}</span> · <strong>Automates réparés :</strong> <span class="luma-tabular">${j02AutomatesRepares}</span></p>
        </div>
      </section>

      <main class="control-board">
        ${feedback ? `<div class="feedback-banner ${feedbackKind}" role="status">${feedback}</div>` : ''}
        ${showHelp ? `<div class="help-drawer">💡 <strong>Aide illustrée :</strong> ${step.aideIllustree}</div>` : ''}
        ${modeAccompagne ? `<div class="help-drawer">👥 <strong>Atelier calcul posé (adulte) :</strong> ${step.versionAccompagnee}</div>` : ''}

        <div class="board-row">
          ${step.strategiesExemples.map((s) => `<button class="wood-btn ${j02Strategie === s.expression ? 'gold-action' : ''}" data-strat="${s.expression}">⚙️ Stratégie : <span class="luma-tabular">${s.label}</span></button>`).join('')}
        </div>

        <div class="board-row">
          <label for="j02-answer-input"><strong>Ta réponse :</strong></label>
          <input id="j02-answer-input" class="j02-input luma-tabular" type="text" inputmode="numeric" value="${j02Reponse}" placeholder="Résultat" />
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
  } else {
    const step = currentJ03Step();
    const egales = sontPartsEgales(j03Decoupe.taillesParts);
    hudBottom.innerHTML = `
      <section class="luma-dialogue" aria-live="polite">
        <div class="speech-bubble">
          <h2>J03 · ${classeActive.code} · ${step.titre}</h2>
          <p>${step.consigne}</p>
          <p><strong>Galette actuelle :</strong> <span class="luma-tabular">${j03Decoupe.taillesParts.length}</span> part(s) (${egales ? 'parts égales' : '⚠️ parts inégales'}) · <strong>Sélectionnées :</strong> <span class="luma-tabular">${j03Decoupe.partsSelectionnees.length}</span> · <strong>Servies :</strong> <span class="luma-tabular">${j03GalettesServies}</span></p>
        </div>
      </section>

      <main class="control-board">
        ${feedback ? `<div class="feedback-banner ${feedbackKind}" role="status">${feedback}</div>` : ''}
        ${showHelp ? `<div class="help-drawer">💡 <strong>Aide illustrée :</strong> ${step.aideIllustree}</div>` : ''}
        ${modeAccompagne ? `<div class="help-drawer">👥 <strong>Version accompagnée (adulte) :</strong> Plie une vraie bande de papier en 4 parts égales et compare avec 4 morceaux inégaux.</div>` : ''}

        <div class="board-row">
          <button class="wood-btn" id="j03-cut-2">🔪 Découper en 2 parts égales</button>
          <button class="wood-btn gold-action" id="j03-cut-4">🔪 Découper en 4 parts égales</button>
          <button class="wood-btn" id="j03-add-part">🥧 +1 part sur le plateau</button>
          <button class="wood-btn" id="j03-sub-part" ${j03Decoupe.partsSelectionnees.length === 0 ? 'disabled' : ''}>-1 part</button>
        </div>

        <div class="board-row">
          <button class="validate-btn" id="btn-j03-validate">✓ SERVIR LA GALETTE</button>
          <button class="wood-btn" id="btn-help">💡 Aide illustrée</button>
          <button class="wood-btn" id="btn-tts">📖 Lire l'aide</button>
          <button class="wood-btn" id="btn-skip">⏭ Passer cette étape</button>
          <button class="wood-btn" id="btn-pause">⏸ Pause</button>
        </div>

        <footer class="board-footer">
          <span>J03 · La Pâtisserie des Fractions · Niveau <strong>${classeActive.code}</strong></span>
          <div class="footer-pills">
            <button class="mini-pill" id="btn-calme">😌 Mode calme : ${modeCalme ? 'activé' : 'désactivé'}</button>
            <button class="mini-pill" id="btn-accompagnee">👥 Version accompagnée</button>
            <button class="mini-pill" id="btn-reset">🗺 Retour à la carte</button>
          </div>
        </footer>
      </main>
    `;

    document.getElementById('j03-cut-2')?.addEventListener('click', () => {
      j03Decoupe = { uniteRef: 100, taillesParts: [50, 50], partsSelectionnees: [] };
      feedback = '';
      feedbackKind = '';
      render();
      syncScene();
    });
    document.getElementById('j03-cut-4')?.addEventListener('click', () => {
      j03Decoupe = { uniteRef: 100, taillesParts: [25, 25, 25, 25], partsSelectionnees: [] };
      feedback = '';
      feedbackKind = '';
      render();
      syncScene();
    });
    document.getElementById('j03-add-part')?.addEventListener('click', () => {
      const nextIdx = j03Decoupe.partsSelectionnees.length;
      if (nextIdx < j03Decoupe.taillesParts.length) {
        j03Decoupe = { ...j03Decoupe, partsSelectionnees: [...j03Decoupe.partsSelectionnees, nextIdx] };
      }
      feedback = '';
      feedbackKind = '';
      render();
      syncScene();
    });
    document.getElementById('j03-sub-part')?.addEventListener('click', () => {
      j03Decoupe = { ...j03Decoupe, partsSelectionnees: j03Decoupe.partsSelectionnees.slice(0, -1) };
      feedback = '';
      feedbackKind = '';
      render();
      syncScene();
    });
    document.getElementById('btn-j03-validate')?.addEventListener('click', validateJ03);
    document.getElementById('btn-tts')?.addEventListener('click', () => speak(step.aideAudio));
    document.getElementById('btn-skip')?.addEventListener('click', () => {
      j03Idx = (j03Idx + 1) % j03Steps.length;
      resetJ03Step();
      feedback = '';
      feedbackKind = '';
      render();
      syncScene();
    });
  }

  document.getElementById('btn-home-top')?.addEventListener('click', goHome);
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
const j03Scene = new J03TableDesPartagesScene();
const game = new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'phaser-root',
  width: 1800,
  height: 660,
  transparent: false,
  backgroundColor: '#59c3ec',
  scale: {
    mode: Phaser.Scale.NONE,
  },
  audio: {
    noAudio: true,
  },
  scene: [j01Scene, j02Scene, j03Scene],
});

phaserGame = game;
game.events.once('ready', () => {
  j01SceneRef = j01Scene;
  j02SceneRef = j02Scene;
  j03SceneRef = j03Scene;
  syncScene();
});

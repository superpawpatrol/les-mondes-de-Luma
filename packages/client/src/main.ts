import Phaser from 'phaser';
import {
  buildCe1Mission,
  buildCpMission,
  cargoValue,
  casserCoffreEnSacs,
  casserSacEnCristaux,
  evaluerCargaison,
  regrouperCristauxEnSac,
  regrouperSacsEnCoffre,
  type Cargo,
  type J01StepSpec,
} from '@luma/shared';
import { J01UnCoffreDixSacsScene } from './scenes/J01UnCoffreDixSacsScene';
import './styles.css';

interface ClasseInfo {
  code: 'CP' | 'CE1' | 'CE2' | 'CM1' | 'CM2';
  resume: string;
  seed: number;
}

const CLASSES: ClasseInfo[] = [
  { code: 'CP', resume: "Entiers jusqu'à 100", seed: 47 },
  { code: 'CE1', resume: "Entiers jusqu'à 1 000", seed: 42 },
  { code: 'CE2', resume: "Entiers jusqu'à 10 000", seed: 52 },
  { code: 'CM1', resume: 'Grands entiers & fractions', seed: 62 },
  { code: 'CM2', resume: 'Décimaux & conversions', seed: 72 },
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
  <!-- Étoiles scintillantes autour -->
  <path d="M10 22 L12 17 L14 22 L19 24 L14 26 L12 31 L10 26 L5 24 Z" fill="#fef08a"/>
  <circle cx="69" cy="24" r="2.6" fill="#fef08a"/>
  <!-- Corps étoile arrondi kawaii -->
  <path d="M40 16 C44 16 46 27 50 29 C54 31 65 29 67 33 C69 37 60 44 59 48 C58 52 63 63 59 66 C55 69 46 61 40 61 C34 61 25 69 21 66 C17 63 22 52 21 48 C20 44 11 37 13 33 C15 29 26 31 30 29 C34 27 36 16 40 16 Z"
        fill="url(#lumaGold)" stroke="#b45309" stroke-width="2.6" stroke-linejoin="round"/>
  <!-- Casquette de marin -->
  <ellipse cx="40" cy="18" rx="18" ry="8.5" fill="#ffffff" stroke="#1e3a5f" stroke-width="2.5"/>
  <path d="M24 19 Q40 25 56 19 L54 24 Q40 29 26 24 Z" fill="#1e3a5f"/>
  <circle cx="40" cy="16" r="3.4" fill="#facc15" stroke="#b45309" stroke-width="1"/>
  <!-- Yeux brillants + joues roses + sourire -->
  <ellipse cx="32" cy="40" rx="3.4" ry="4.2" fill="#1e293b"/>
  <circle cx="31" cy="38.5" r="1.3" fill="#ffffff"/>
  <ellipse cx="48" cy="40" rx="3.4" ry="4.2" fill="#1e293b"/>
  <circle cx="47" cy="38.5" r="1.3" fill="#ffffff"/>
  <ellipse cx="26" cy="45" rx="3.6" ry="2" fill="#fb7185" opacity="0.65"/>
  <ellipse cx="54" cy="45" rx="3.6" ry="2" fill="#fb7185" opacity="0.65"/>
  <path d="M35 46 Q40 51 45 46" fill="none" stroke="#92400e" stroke-width="2.4" stroke-linecap="round"/>
  <!-- Col marin blanc + foulard rouge -->
  <path d="M28 56 Q40 62 52 56 L49 63 Q40 67 31 63 Z" fill="#ffffff" stroke="#1e3a5f" stroke-width="1.8"/>
  <path d="M34 57 Q40 63 46 57 L43 65 L40 61 L37 65 Z" fill="#ef4444" stroke="#991b1b" stroke-width="1.4"/>
</svg>`;

function getStepsForClass(cls: ClasseInfo): J01StepSpec[] {
  return cls.code === 'CP' ? buildCpMission(cls.seed) : buildCe1Mission(cls.seed);
}

const app = document.getElementById('app')!;

let classeActive: ClasseInfo = CLASSES[0]!;
let steps: J01StepSpec[] = getStepsForClass(classeActive);
let currentIdx = 0;
let cargo: Cargo = { ...steps[0]!.cargoInitial };
let modeCalme = false;
let modeAccompagne = false;
let phareAllume = false;
let feedback = '';
let feedbackKind: 'ok' | 'err' | '' = '';
let showHelp = false;
let phaserScene: J01UnCoffreDixSacsScene | null = null;
let phaserCanvas: HTMLCanvasElement | null = null;

function currentStep(): J01StepSpec {
  return steps[currentIdx] ?? steps[0]!;
}

function syncScene(): void {
  phaserScene?.setStateFromDom(cargo, phareAllume, modeCalme);
}

function speak(text: string): void {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'fr-FR';
  window.speechSynthesis.speak(u);
}

function selectClass(cls: ClasseInfo): void {
  classeActive = cls;
  steps = getStepsForClass(cls);
  currentIdx = 0;
  cargo = { ...currentStep().cargoInitial };
  phareAllume = false;
  feedback = '';
  feedbackKind = '';
  showHelp = false;
  render();
  syncScene();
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
    phaserScene?.playExchangeFeedback();
  } else {
    feedback = 'Échange impossible avec la cargaison actuelle.';
    feedbackKind = 'err';
  }
  render();
  syncScene();
}

function validate(): void {
  const ch = currentStep();
  const res = evaluerCargaison(cargo, ch.cible, ch.mode);
  if (res.valide) {
    phareAllume = true;
    feedback = res.message;
    feedbackKind = 'ok';
    if (currentIdx < steps.length - 1) {
      setTimeout(() => {
        currentIdx += 1;
        cargo = { ...currentStep().cargoInitial };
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

function render(): void {
  const ch = currentStep();
  const total = cargoValue(cargo);
  const progressPct = Math.round(((currentIdx + 1) / steps.length) * 100);
  const stars = '★'.repeat(currentIdx + 1) + '☆'.repeat(steps.length - currentIdx - 1);

  document.body.classList.toggle('mode-calme', modeCalme);

  app.innerHTML = `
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

      <nav class="class-ribbon" aria-label="Choix de la classe">
        ${CLASSES.map((c) => {
          const active = c.code === classeActive.code;
          return `<button class="class-tab ${active ? 'active' : ''}" data-cls="${c.code}" aria-pressed="${active}">
            <span>${active ? '⭐ ' : '🏅 '}${c.code}</span>
            ${active ? `<span class="sub">${c.code} · ${c.resume}</span>` : ''}
          </button>`;
        }).join('')}
      </nav>

      <div class="mission-hud">
        <div class="mission-pill">
          <span class="m-title">Mission ${classeActive.seed} · Défi ${currentIdx + 1} / ${steps.length}</span>
          <div class="mission-bar">
            <div class="mission-track"><div class="mission-fill" style="width:${progressPct}%"></div></div>
            <span class="mission-stars" aria-label="Progression">${stars}</span>
          </div>
        </div>
        <button class="btn-pause-top" id="btn-pause-top" aria-label="Mettre en pause">⏸</button>
      </div>
    </header>

    <section class="scene-stage" aria-label="Scène du port de Luma">
      <div id="phaser-root"></div>
      <button class="floating-help-btn" id="btn-help-top">💡 Aide illustrée</button>
    </section>

    <section class="luma-dialogue" aria-live="polite">
      ${LUMA_SVG}
      <div class="speech-bubble">
        <h2>${classeActive.code} · ${ch.titre}</h2>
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
        <span>Niveau <strong>${classeActive.code}</strong> sélectionné (${classeActive.resume} - mission ${classeActive.seed})</span>
        <div class="footer-pills">
          <button class="mini-pill" id="btn-calme">😌 Mode calme : ${modeCalme ? 'activé' : 'désactivé'}</button>
          <button class="mini-pill" id="btn-accompagnee">👥 Version accompagnée</button>
          <button class="mini-pill" id="btn-reset">🗺 Retour à la carte / Sortir</button>
        </div>
      </footer>
    </main>
  `;

  const root = document.getElementById('phaser-root')!;
  if (phaserCanvas && phaserCanvas.parentElement !== root) {
    root.appendChild(phaserCanvas);
  }

  app.querySelectorAll<HTMLButtonElement>('.class-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      const found = CLASSES.find((c) => c.code === btn.dataset.cls);
      if (found) selectClass(found);
    });
  });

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

  document.getElementById('btn-validate')?.addEventListener('click', validate);
  document.getElementById('btn-help')?.addEventListener('click', () => { showHelp = !showHelp; render(); });
  document.getElementById('btn-help-top')?.addEventListener('click', () => { showHelp = !showHelp; render(); });
  document.getElementById('btn-tts')?.addEventListener('click', () => speak(ch.aideAudio));
  document.getElementById('btn-skip')?.addEventListener('click', () => {
    currentIdx = (currentIdx + 1) % steps.length;
    cargo = { ...currentStep().cargoInitial };
    phareAllume = false;
    feedback = '';
    feedbackKind = '';
    render();
    syncScene();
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
  document.getElementById('btn-pause')?.addEventListener('click', () => {
    feedback = 'Partie mise en pause. Ta progression est conservée.';
    feedbackKind = 'ok';
    render();
  });
  document.getElementById('btn-pause-top')?.addEventListener('click', () => {
    feedback = 'Partie mise en pause. Ta progression est conservée.';
    feedbackKind = 'ok';
    render();
  });
  document.getElementById('btn-reset')?.addEventListener('click', () => selectClass(classeActive));
}

render();

const scene = new J01UnCoffreDixSacsScene();
const game = new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'phaser-root',
  width: 900,
  height: 330,
  transparent: false,
  backgroundColor: '#5bc0f8',
  audio: {
    noAudio: true,
  },
  scene: [scene],
});

game.events.once('ready', () => {
  phaserScene = scene;
  phaserCanvas = game.canvas;
  syncScene();
});

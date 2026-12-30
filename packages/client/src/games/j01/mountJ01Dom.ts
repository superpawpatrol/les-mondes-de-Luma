import {
  buildCe1Mission,
  casserCoffreEnSacs,
  casserSacEnCristaux,
  evaluerCargaison,
  regrouperCristauxEnSac,
  regrouperSacsEnCoffre,
  type Cargo,
  type J01ResumeState,
} from '@luma/shared/games/j01/unCoffreDixSacs';
import type { LocalAudioManager } from '../../core/audio';
import type { J01UnCoffreDixSacsScene } from '../../scenes/J01UnCoffreDixSacsScene';

const STORAGE_KEY = 'luma:j01:resume:v1';

function loadResumeState(): J01ResumeState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as J01ResumeState;
      if (parsed && parsed.version === 1 && parsed.missionId === 'j01-ce1-un-coffre-dix-sacs') {
        return parsed;
      }
    }
  } catch {
    // Repli silencieux si le stockage local est indisponible
  }
  const steps = buildCe1Mission(42);
  return {
    version: 1,
    missionId: 'j01-ce1-un-coffre-dix-sacs',
    stepIndex: 0,
    cargo: { ...steps[0].cargoInitial },
    phareAllume: false,
    modeAccompagne: false,
    suiviAutorise: true,
    seed: 42,
  };
}

function saveResumeState(state: J01ResumeState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Aucune donnée sensible stockée
  }
}

export function mountJ01Dom(
  container: HTMLElement,
  getScene: () => J01UnCoffreDixSacsScene | undefined,
  audio: LocalAudioManager
): void {
  const state = loadResumeState();
  const steps = buildCe1Mission(state.seed);
  let paused = false;
  let modeCalme = false;
  let feedbackText = '';
  let showHelp = false;

  const root = document.createElement('section');
  root.setAttribute('aria-label', 'Atelier J01 Un coffre, dix sacs');
  root.style.fontSize = '20px';
  root.style.lineHeight = '1.5';
  container.appendChild(root);

  const render = (): void => {
    const step = steps[Math.min(state.stepIndex, steps.length - 1)];
    const finished = state.stepIndex >= steps.length;
    getScene()?.setStateFromDom(state.cargo, state.phareAllume, modeCalme);
    saveResumeState(state);

    root.innerHTML = '';

    const title = document.createElement('h2');
    title.textContent = finished ? 'Mission CE1 terminée !' : step.titre;
    root.appendChild(title);

    if (paused) {
      const p = document.createElement('p');
      p.textContent = 'Séance en pause. Ta progression est sauvegardée sans données sensibles.';
      const btnResume = document.createElement('button');
      btnResume.type = 'button';
      btnResume.textContent = 'Reprendre la mission';
      btnResume.addEventListener('click', () => {
        paused = false;
        render();
      });
      root.append(p, btnResume);
      return;
    }

    if (finished) {
      const endMsg = document.createElement('p');
      endMsg.textContent = state.phareAllume
        ? 'Le phare de l’Île d’Ambre est rallumé durablement sur la carte.'
        : 'Mission accomplie ! (Suivi désactivé : la carte reste inchangée.)';
      const btnRestart = document.createElement('button');
      btnRestart.type = 'button';
      btnRestart.textContent = 'Rejouer la mission CE1';
      btnRestart.addEventListener('click', () => {
        state.stepIndex = 0;
        state.cargo = { ...steps[0].cargoInitial };
        feedbackText = '';
        showHelp = false;
        render();
      });
      root.append(endMsg, btnRestart);
      return;
    }

    const consigne = document.createElement('p');
    consigne.textContent = step.consigne;
    root.appendChild(consigne);

    const counters = document.createElement('p');
    counters.setAttribute('aria-live', 'polite');
    counters.textContent = `Cargaison actuelle : ${state.cargo.coffres} coffre(s), ${state.cargo.sacs} sac(s), ${state.cargo.cristaux} cristal(aux).`;
    root.appendChild(counters);

    const makeBtn = (label: string, onClick: () => void): HTMLButtonElement => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = label;
      b.addEventListener('click', onClick);
      return b;
    };

    const controls = document.createElement('div');
    const updateCargo = (next: Cargo, exchange = false): void => {
      state.cargo = next;
      if (exchange) getScene()?.playExchangeFeedback();
      render();
    };

    controls.append(
      makeBtn('+1 coffre (100)', () => updateCargo({ ...state.cargo, coffres: state.cargo.coffres + 1 })),
      makeBtn('-1 coffre', () => updateCargo({ ...state.cargo, coffres: Math.max(0, state.cargo.coffres - 1) })),
      makeBtn('+1 sac (10)', () => updateCargo({ ...state.cargo, sacs: state.cargo.sacs + 1 })),
      makeBtn('-1 sac', () => updateCargo({ ...state.cargo, sacs: Math.max(0, state.cargo.sacs - 1) })),
      makeBtn('+1 cristal (1)', () => updateCargo({ ...state.cargo, cristaux: state.cargo.cristaux + 1 })),
      makeBtn('-1 cristal', () => updateCargo({ ...state.cargo, cristaux: Math.max(0, state.cargo.cristaux - 1) })),
      makeBtn('Regrouper 10 cristaux → 1 sac', () => updateCargo(regrouperCristauxEnSac(state.cargo), true)),
      makeBtn('Regrouper 10 sacs → 1 coffre', () => updateCargo(regrouperSacsEnCoffre(state.cargo), true)),
      makeBtn('Casser 1 coffre → 10 sacs', () => updateCargo(casserCoffreEnSacs(state.cargo), true)),
      makeBtn('Casser 1 sac → 10 cristaux', () => updateCargo(casserSacEnCristaux(state.cargo), true))
    );
    root.appendChild(controls);

    const actions = document.createElement('div');
    actions.append(
      makeBtn('Valider la cargaison', () => {
        const res = evaluerCargaison(state.cargo, step.cible, step.mode);
        feedbackText = res.indice ? `${res.message} ${res.indice}` : res.message;
        if (res.valide) {
          state.stepIndex += 1;
          if (state.stepIndex < steps.length) {
            state.cargo = { ...steps[state.stepIndex].cargoInitial };
          } else if (state.suiviAutorise) {
            state.phareAllume = true;
          }
          showHelp = false;
        }
        render();
      }),
      makeBtn('Aide illustrée', () => {
        showHelp = !showHelp;
        render();
      }),
      makeBtn('Lire l’aide (fr-FR)', () => {
        audio.speakInstruction(step.aideAudio);
      }),
      makeBtn('Passer cette étape', () => {
        state.stepIndex += 1;
        if (state.stepIndex < steps.length) {
          state.cargo = { ...steps[state.stepIndex].cargoInitial };
        }
        feedbackText = 'Étape passée sans pénalité.';
        showHelp = false;
        render();
      }),
      makeBtn('Pause', () => {
        paused = true;
        render();
      }),
      makeBtn(modeCalme ? 'Mode calme : activé' : 'Mode calme : désactivé', () => {
        modeCalme = !modeCalme;
        render();
      }),
      makeBtn(state.modeAccompagne ? 'Version accompagnée : affichée' : 'Version accompagnée', () => {
        state.modeAccompagne = !state.modeAccompagne;
        render();
      }),
      makeBtn('Retour à la carte / Sortir', () => {
        feedbackText = 'Retour libre à la carte de l’archipel (progression conservée).';
        render();
      })
    );
    root.appendChild(actions);

    if (showHelp) {
      const helpBox = document.createElement('p');
      helpBox.textContent = `Aide illustrée : ${step.aideIllustree}`;
      root.appendChild(helpBox);
    }

    if (state.modeAccompagne) {
      const accBox = document.createElement('p');
      accBox.textContent = `Pratique réelle accompagnée : ${step.versionAccompagnee}`;
      root.appendChild(accBox);
    }

    if (feedbackText) {
      const fb = document.createElement('p');
      fb.setAttribute('role', 'status');
      fb.textContent = feedbackText;
      root.appendChild(fb);
    }
  };

  render();
}

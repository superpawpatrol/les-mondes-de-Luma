import {
  buildCe1Mission,
  buildCpMission,
  casserCoffreEnSacs,
  casserSacEnCristaux,
  evaluerCargaison,
  regrouperCristauxEnSac,
  regrouperSacsEnCoffre,
  type Cargo,
  type ClasseDepart,
  type J01ResumeState,
  type J01StepSpec,
} from '@luma/shared';
import type { LocalAudioManager } from '../../core/audio';
import type { J01UnCoffreDixSacsScene } from '../../scenes/J01UnCoffreDixSacsScene';

const STORAGE_KEY = 'luma:j01:resume:v1';

const CLASS_META: Record<ClasseDepart, { label: string; bornes: string; color: string }> = {
  CP: { label: 'CP', bornes: 'Entiers jusqu’à 100 (mission 47)', color: '#0f766e' },
  CE1: { label: 'CE1', bornes: 'Entiers jusqu’à 1 000 (mission 243)', color: '#1d4ed8' },
  CE2: { label: 'CE2', bornes: 'Entiers jusqu’à 10 000 (mission 4 050)', color: '#7c3aed' },
  CM1: { label: 'CM1', bornes: 'Entiers jusqu’à 999 999 (mission 405 070)', color: '#b45309' },
  CM2: { label: 'CM2', bornes: 'Entiers jusqu’à 999 999 999 (ports)', color: '#be123c' },
};

function buildStepsForClass(classe: ClasseDepart, seed: number): J01StepSpec[] {
  if (classe === 'CP') return buildCpMission(seed);
  if (classe === 'CE1') return buildCe1Mission(seed);
  if (classe === 'CE2') {
    return [
      {
        id: 'demo',
        titre: 'CE2 • Découverte — Franchir 1 000',
        consigne: 'Prépare 1 000 avec 10 coffres de cent (écriture libre acceptée).',
        aideAudio: 'Dix coffres de cent valent mille.',
        aideIllustree: '10 coffres = 1 000 (1 millier).',
        cible: 1000,
        mode: 'libre',
        cargoInitial: { coffres: 9, sacs: 10, cristaux: 0 },
        versionAccompagnee: 'Compter de 100 en 100 jusqu’à 1 000 avec un adulte.',
      },
      {
        id: 'action_libre',
        titre: 'CE2 • Mission — Zéro intercalé (405)',
        consigne: 'Constitue 405 (4 coffres, 0 sac, 5 cristaux) pour préparer le passage à 4 050.',
        aideAudio: 'Quatre coffres de cent et cinq cristaux, sans sac de dix.',
        aideIllustree: '405 = 4 coffres + 0 sac + 5 cristaux.',
        cible: 405,
        mode: 'canonique',
        cargoInitial: { coffres: 0, sacs: 0, cristaux: 0 },
        versionAccompagnee: 'Écrire 405 puis 4 050 sur ardoise et comparer les zéros.',
      },
    ];
  }
  if (classe === 'CM1') {
    return [
      {
        id: 'demo',
        titre: 'CM1 • Classe des milliers — Préparer 405 milliers',
        consigne: 'Dans 405 070, compose la classe des milliers : 405 (4 coffres, 0 sac, 5 cristaux).',
        aideAudio: 'Compose quatre cent cinq pour la classe des milliers de quatre cent cinq mille soixante-dix.',
        aideIllustree: '405 070 = 405 milliers et 070 unités.',
        cible: 405,
        mode: 'canonique',
        cargoInitial: { coffres: 0, sacs: 0, cristaux: 0 },
        versionAccompagnee: 'Placer 405 070 dans un tableau de numération à deux classes.',
      },
    ];
  }
  return [
    {
      id: 'demo',
      titre: 'CM2 • Populations de ports — Classe des millions',
      consigne: 'Dans 124 040 005, compose la classe des millions : 124.',
      aideAudio: 'Compose cent vingt-quatre pour la classe des millions.',
      aideIllustree: '124 040 005 = 124 millions, 40 milliers et 5 unités.',
      cible: 124,
      mode: 'canonique',
      cargoInitial: { coffres: 0, sacs: 0, cristaux: 0 },
      versionAccompagnee: 'Comparer deux populations fictives de ports sur la fiche CM2.',
    },
  ];
}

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
    // Repli silencieux
  }
  const steps = buildCe1Mission(42);
  return {
    version: 1,
    missionId: 'j01-ce1-un-coffre-dix-sacs',
    stepIndex: 0,
    cargo: { ...steps[0]!.cargoInitial },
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
  let activeClass: ClasseDepart = 'CE1';
  let steps = buildStepsForClass(activeClass, state.seed);
  let paused = false;
  let modeCalme = false;
  let feedbackText = '';
  let showHelp = false;

  const root = document.createElement('section');
  root.className = 'luma-card';
  root.setAttribute('aria-label', 'Atelier J01 Un coffre, dix sacs');
  root.style.fontSize = '20px';
  root.style.lineHeight = '1.5';
  container.appendChild(root);

  const selectClass = (nextClass: ClasseDepart): void => {
    activeClass = nextClass;
    steps = buildStepsForClass(activeClass, state.seed);
    state.stepIndex = 0;
    state.cargo = { ...steps[0]!.cargoInitial };
    feedbackText = `Niveau ${activeClass} sélectionné (${CLASS_META[activeClass].bornes}).`;
    showHelp = false;
    paused = false;
    render();
  };

  const render = (): void => {
    const step = steps[Math.min(state.stepIndex, steps.length - 1)]!;
    const finished = state.stepIndex >= steps.length;
    root.classList.toggle('luma-calm', modeCalme);
    getScene()?.setStateFromDom(state.cargo, state.phareAllume, modeCalme);
    saveResumeState(state);

    root.innerHTML = '';

    // Barre de sélection de classe (CP -> CM2)
    const nav = document.createElement('nav');
    nav.className = 'luma-class-bar';
    nav.setAttribute('aria-label', 'Choix de la classe');
    (['CP', 'CE1', 'CE2', 'CM1', 'CM2'] as const).forEach((cls) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = cls === activeClass ? 'luma-pill luma-pill-active' : 'luma-pill';
      btn.setAttribute('aria-pressed', String(cls === activeClass));
      btn.textContent = cls;
      btn.addEventListener('click', () => selectClass(cls));
      nav.appendChild(btn);
    });
    root.appendChild(nav);

    // Badge de niveau actif + progression
    const meta = CLASS_META[activeClass];
    const headerRow = document.createElement('div');
    headerRow.className = 'luma-header-row';
    const badge = document.createElement('span');
    badge.className = 'luma-badge';
    badge.style.backgroundColor = modeCalme ? '#475569' : meta.color;
    badge.textContent = `Classe active : ${meta.label} — ${meta.bornes}`;
    const progress = document.createElement('span');
    progress.className = 'luma-progress';
    progress.textContent = finished ? 'Mission terminée' : `Défi ${state.stepIndex + 1} / ${steps.length}`;
    headerRow.append(badge, progress);
    root.appendChild(headerRow);

    const title = document.createElement('h2');
    title.className = 'luma-title';
    title.textContent = finished ? `Mission ${activeClass} terminée !` : step.titre;
    root.appendChild(title);

    if (paused) {
      const p = document.createElement('p');
      p.textContent = 'Séance en pause. Ta progression est sauvegardée sans données sensibles.';
      const btnResume = document.createElement('button');
      btnResume.type = 'button';
      btnResume.className = 'luma-btn luma-btn-primary';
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
        ? 'Bravo ! Le phare de l’Île d’Ambre est rallumé durablement sur la carte.'
        : 'Mission accomplie !';
      const btnRestart = document.createElement('button');
      btnRestart.type = 'button';
      btnRestart.className = 'luma-btn luma-btn-primary';
      btnRestart.textContent = `Rejouer la mission ${activeClass}`;
      btnRestart.addEventListener('click', () => {
        state.stepIndex = 0;
        state.cargo = { ...steps[0]!.cargoInitial };
        feedbackText = '';
        showHelp = false;
        render();
      });
      root.append(endMsg, btnRestart);
      return;
    }

    const consigne = document.createElement('p');
    consigne.className = 'luma-consigne';
    consigne.textContent = step.consigne;
    root.appendChild(consigne);

    const counters = document.createElement('p');
    counters.className = 'luma-counters';
    counters.setAttribute('aria-live', 'polite');
    counters.textContent = `Cargaison actuelle : ${state.cargo.coffres} coffre(s), ${state.cargo.sacs} sac(s), ${state.cargo.cristaux} cristal(aux).`;
    root.appendChild(counters);

    const makeBtn = (label: string, onClick: () => void, cls = 'luma-btn'): HTMLButtonElement => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = cls;
      b.textContent = label;
      b.addEventListener('click', onClick);
      return b;
    };

    const updateCargo = (next: Cargo, exchange = false): void => {
      state.cargo = next;
      if (exchange) getScene()?.playExchangeFeedback();
      render();
    };

    const grpCompose = document.createElement('div');
    grpCompose.className = 'luma-group';
    grpCompose.append(
      makeBtn('+1 coffre (100)', () => updateCargo({ ...state.cargo, coffres: state.cargo.coffres + 1 }), 'luma-btn luma-btn-coffre'),
      makeBtn('-1 coffre', () => updateCargo({ ...state.cargo, coffres: Math.max(0, state.cargo.coffres - 1) }), 'luma-btn luma-btn-soft'),
      makeBtn('+1 sac (10)', () => updateCargo({ ...state.cargo, sacs: state.cargo.sacs + 1 }), 'luma-btn luma-btn-sac'),
      makeBtn('-1 sac', () => updateCargo({ ...state.cargo, sacs: Math.max(0, state.cargo.sacs - 1) }), 'luma-btn luma-btn-soft'),
      makeBtn('+1 cristal (1)', () => updateCargo({ ...state.cargo, cristaux: state.cargo.cristaux + 1 }), 'luma-btn luma-btn-cristal'),
      makeBtn('-1 cristal', () => updateCargo({ ...state.cargo, cristaux: Math.max(0, state.cargo.cristaux - 1) }), 'luma-btn luma-btn-soft')
    );
    root.appendChild(grpCompose);

    const grpExchange = document.createElement('div');
    grpExchange.className = 'luma-group';
    grpExchange.append(
      makeBtn('Regrouper 10 cristaux → 1 sac', () => updateCargo(regrouperCristauxEnSac(state.cargo), true), 'luma-btn luma-btn-exchange'),
      makeBtn('Regrouper 10 sacs → 1 coffre', () => updateCargo(regrouperSacsEnCoffre(state.cargo), true), 'luma-btn luma-btn-exchange'),
      makeBtn('Casser 1 coffre → 10 sacs', () => updateCargo(casserCoffreEnSacs(state.cargo), true), 'luma-btn luma-btn-soft'),
      makeBtn('Casser 1 sac → 10 cristaux', () => updateCargo(casserSacEnCristaux(state.cargo), true), 'luma-btn luma-btn-soft')
    );
    root.appendChild(grpExchange);

    const actions = document.createElement('div');
    actions.className = 'luma-group';
    actions.append(
      makeBtn(
        'Valider la cargaison',
        () => {
          const res = evaluerCargaison(state.cargo, step.cible, step.mode);
          feedbackText = res.indice ? `${res.message} ${res.indice}` : res.message;
          if (res.valide) {
            state.stepIndex += 1;
            if (state.stepIndex < steps.length) {
              state.cargo = { ...steps[state.stepIndex]!.cargoInitial };
            } else if (state.suiviAutorise) {
              state.phareAllume = true;
            }
            showHelp = false;
          }
          render();
        },
        'luma-btn luma-btn-primary'
      ),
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
          state.cargo = { ...steps[state.stepIndex]!.cargoInitial };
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
      helpBox.className = 'luma-callout luma-callout-help';
      helpBox.textContent = `Aide illustrée : ${step.aideIllustree}`;
      root.appendChild(helpBox);
    }

    if (state.modeAccompagne) {
      const accBox = document.createElement('p');
      accBox.className = 'luma-callout';
      accBox.textContent = `Pratique réelle accompagnée : ${step.versionAccompagnee}`;
      root.appendChild(accBox);
    }

    if (feedbackText) {
      const fb = document.createElement('p');
      fb.className = 'luma-callout luma-callout-status';
      fb.setAttribute('role', 'status');
      fb.textContent = feedbackText;
      root.appendChild(fb);
    }
  };

  render();
}

import Phaser from 'phaser';
import { GameRegistry } from './core/registry';
import { LocalAudioManager } from './core/audio';
import { DemoLumaScene } from './scenes/DemoLumaScene';

const registry = new GameRegistry();
const audio = new LocalAudioManager();

registry.register({
  id: 'demo-luma-technique',
  title: 'Exemple technique hors bilan',
  objectiveIds: [],
  horsBilan: true,
  sensitiveModule: false,
  sceneKey: 'DemoLumaScene',
  sceneClass: DemoLumaScene,
});

const game = new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'luma-stage',
  width: 800,
  height: 360,
  scene: registry.list().map((g) => g.sceneClass),
});

const panel = document.getElementById('luma-dom-panel');
if (panel) {
  const btnStep = document.createElement('button');
  btnStep.type = 'button';
  btnStep.textContent = 'Faire évoluer le décor (hors bilan)';
  btnStep.addEventListener('click', () => {
    const scene = game.scene.getScene('DemoLumaScene') as DemoLumaScene | undefined;
    scene?.advanceDecor();
  });

  const btnAudio = document.createElement('button');
  btnAudio.type = 'button';
  btnAudio.textContent = 'Lire la consigne (fr-FR)';
  btnAudio.addEventListener('click', () => {
    audio.speakInstruction('Bienvenue dans les Mondes de Luma. Cet exemple technique est hors bilan.');
  });

  panel.append(btnStep, btnAudio);
}

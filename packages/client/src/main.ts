import Phaser from 'phaser';
import { GameRegistry } from './core/registry';
import { LocalAudioManager } from './core/audio';
import { DemoLumaScene } from './scenes/DemoLumaScene';
import { J01UnCoffreDixSacsScene } from './scenes/J01UnCoffreDixSacsScene';
import { mountJ01Dom } from './games/j01/mountJ01Dom';

const registry = new GameRegistry();
const audio = new LocalAudioManager();

registry.register({
  id: 'J01-archipel-des-nombres',
  title: 'J01 • L’Archipel des Nombres — Un coffre, dix sacs',
  objectiveIds: ['MA-CE1-NUM-01'],
  horsBilan: false,
  sensitiveModule: false,
  sceneKey: 'J01UnCoffreDixSacsScene',
  sceneClass: J01UnCoffreDixSacsScene,
});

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
  mountJ01Dom(
    panel,
    () => game.scene.getScene('J01UnCoffreDixSacsScene') as J01UnCoffreDixSacsScene | undefined,
    audio
  );
}

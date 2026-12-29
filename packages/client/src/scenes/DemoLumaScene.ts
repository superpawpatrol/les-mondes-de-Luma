import Phaser from 'phaser';

export class DemoLumaScene extends Phaser.Scene {
  private step = 0;
  private statusText?: Phaser.GameObjects.Text;

  constructor() {
    super('DemoLumaScene');
  }

  create(): void {
    this.cameras.main.setBackgroundColor('#e8f1ff');
    this.add.rectangle(400, 180, 760, 320, 0xffffff).setStrokeStyle(3, 0x1a2233);
    this.statusText = this.add.text(400, 180, 'Exemple technique hors bilan (Phaser 4)', {
      fontSize: '24px',
      color: '#1a2233',
    }).setOrigin(0.5);
  }

  advanceDecor(): void {
    this.step += 1;
    this.statusText?.setText(`Étape du décor : ${this.step} (hors bilan)`);
  }
}

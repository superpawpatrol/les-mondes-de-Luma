import Phaser from 'phaser';
import type { Cargo } from '@luma/shared/games/j01/unCoffreDixSacs';

export class J01UnCoffreDixSacsScene extends Phaser.Scene {
  private cargo: Cargo = { coffres: 0, sacs: 0, cristaux: 0 };
  private phareAllume = false;
  private modeCalme = false;
  private cargoLayer?: Phaser.GameObjects.Container;
  private beam?: Phaser.GameObjects.Triangle;
  private statusText?: Phaser.GameObjects.Text;

  constructor() {
    super('J01UnCoffreDixSacsScene');
  }

  create(): void {
    this.cameras.main.setBackgroundColor('#dff1ff');

    // Mer et île de l'archipel
    this.add.rectangle(400, 310, 800, 100, 0x2b6cb0);
    this.add.ellipse(640, 265, 240, 70, 0xe9c46a);

    // Phare
    this.add.rectangle(640, 175, 44, 130, 0xffffff).setStrokeStyle(3, 0x1a2233);
    this.add.rectangle(640, 145, 44, 22, 0xd64545);
    this.add.rectangle(640, 195, 44, 22, 0xd64545);
    this.add.circle(640, 104, 16, 0xf6e05e).setStrokeStyle(3, 0x1a2233);

    this.beam = this.add.triangle(530, 104, 110, 0, 0, -45, 0, 45, 0xfef08a, 0.55);
    this.beam.setVisible(this.phareAllume);

    // Quai de chargement
    this.add.rectangle(260, 245, 440, 130, 0xffffff).setStrokeStyle(3, 0x1a2233);
    this.statusText = this.add.text(50, 24, 'J01 • Un coffre, dix sacs (CE1)', {
      fontSize: '22px',
      color: '#1a2233',
    });

    this.cargoLayer = this.add.container(0, 0);
    this.renderCargo();
  }

  setStateFromDom(cargo: Cargo, phareAllume: boolean, modeCalme: boolean): void {
    this.cargo = { ...cargo };
    this.phareAllume = phareAllume;
    this.modeCalme = modeCalme;
    this.beam?.setVisible(phareAllume);
    this.renderCargo();
  }

  playExchangeFeedback(): void {
    if (this.modeCalme || !this.cargoLayer) return;
    this.tweens.add({
      targets: this.cargoLayer,
      scaleX: 1.04,
      scaleY: 1.04,
      duration: 120,
      yoyo: true,
    });
  }

  private renderCargo(): void {
    if (!this.cargoLayer) return;
    this.cargoLayer.removeAll(true);

    const coffreLabel = this.add.text(60, 190, `Coffres (100) : ${this.cargo.coffres}`, {
      fontSize: '18px',
      color: '#744210',
    });
    const sacLabel = this.add.text(60, 230, `Sacs (10) : ${this.cargo.sacs}`, {
      fontSize: '18px',
      color: '#22543d',
    });
    const cristalLabel = this.add.text(60, 270, `Cristaux (1) : ${this.cargo.cristaux}`, {
      fontSize: '18px',
      color: '#2a4365',
    });
    this.cargoLayer.add([coffreLabel, sacLabel, cristalLabel]);

    for (let i = 0; i < Math.min(this.cargo.coffres, 10); i++) {
      this.cargoLayer.add(
        this.add.rectangle(260 + i * 20, 199, 16, 16, 0xb7791f).setStrokeStyle(1, 0x1a2233)
      );
    }
    for (let i = 0; i < Math.min(this.cargo.sacs, 12); i++) {
      this.cargoLayer.add(
        this.add.circle(260 + i * 16, 239, 7, 0x38a169).setStrokeStyle(1, 0x1a2233)
      );
    }
    for (let i = 0; i < Math.min(this.cargo.cristaux, 12); i++) {
      this.cargoLayer.add(
        this.add.rectangle(260 + i * 16, 279, 10, 10, 0x4299e1).setStrokeStyle(1, 0x1a2233)
      );
    }

    const total = this.cargo.coffres * 100 + this.cargo.sacs * 10 + this.cargo.cristaux;
    this.statusText?.setText(
      `J01 • Un coffre, dix sacs — Cargaison : ${total}${this.phareAllume ? ' (Phare allumé !)' : ''}`
    );
  }
}

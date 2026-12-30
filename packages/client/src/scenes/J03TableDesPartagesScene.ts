import Phaser from 'phaser';

export interface J03TableSceneState {
  titre: string;
  taillesParts: number[];
  partsSelectionnees: number[];
  galettesServies: number;
  partsEgales: boolean;
  modeCalme: boolean;
}

export class J03TableDesPartagesScene extends Phaser.Scene {
  private state: J03TableSceneState = {
    titre: 'J03 • La table des partages',
    taillesParts: [25, 25, 25, 25],
    partsSelectionnees: [0],
    galettesServies: 0,
    partsEgales: true,
    modeCalme: false,
  };
  private gfx?: Phaser.GameObjects.Graphics;
  private titleText?: Phaser.GameObjects.Text;
  private statusText?: Phaser.GameObjects.Text;
  private counterText?: Phaser.GameObjects.Text;

  constructor() {
    super('J03TableDesPartagesScene');
  }

  create(): void {
    this.cameras.main.setZoom(2);
    this.cameras.main.centerOn(450, 165);

    this.gfx = this.add.graphics();
    this.titleText = this.add
      .text(450, 26, '', {
        fontFamily: 'Trebuchet MS, Segoe UI, sans-serif',
        fontSize: '18px',
        fontStyle: 'bold',
        color: '#451a03',
        resolution: 2,
      })
      .setOrigin(0.5);

    this.statusText = this.add
      .text(650, 155, '', {
        fontFamily: 'Trebuchet MS, Segoe UI, sans-serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color: '#1e293b',
        align: 'center',
        resolution: 2,
      })
      .setOrigin(0.5);

    this.counterText = this.add
      .text(650, 265, '', {
        fontFamily: 'Trebuchet MS, Segoe UI, sans-serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color: '#78350f',
        resolution: 2,
      })
      .setOrigin(0.5);

    this.redraw();
  }

  setStateFromDom(next: J03TableSceneState): void {
    this.state = {
      ...next,
      taillesParts: [...next.taillesParts],
      partsSelectionnees: [...next.partsSelectionnees],
    };
    this.redraw();
  }

  playSuccessFeedback(): void {
    if (!this.state.modeCalme && this.cameras.main) {
      this.cameras.main.flash(180, 187, 247, 208, false);
    }
  }

  private redraw(): void {
    if (!this.gfx || !this.titleText || !this.statusText || !this.counterText) return;
    const g = this.gfx;
    g.clear();

    const W = 900;
    const H = 330;

    // Fond pâtisserie chaleureux
    g.fillStyle(this.state.modeCalme ? 0xf1f5f9 : 0xfff7ed, 1);
    g.fillRect(0, 0, W, H);
    g.fillStyle(this.state.modeCalme ? 0xe2e8f0 : 0xfed7aa, 1);
    g.fillRect(0, 235, W, H - 235);

    // Plaque titre
    g.fillStyle(0xfef3c7, 1);
    g.fillRoundedRect(175, 8, 550, 36, 10);
    g.lineStyle(3, 0x92400e, 1);
    g.strokeRoundedRect(175, 8, 550, 36, 10);

    // Galette (unité de référence fixe r = 82)
    const cx = 270;
    const cy = 165;
    const r = 82;
    const total = this.state.taillesParts.reduce((acc, v) => acc + v, 0) || 100;
    let startAngle = -Math.PI / 2;

    this.state.taillesParts.forEach((partSize, idx) => {
      const sweep = (partSize / total) * Math.PI * 2;
      const endAngle = startAngle + sweep;
      const selected = this.state.partsSelectionnees.includes(idx);

      g.fillStyle(selected ? 0xf59e0b : 0xfde68a, 1);
      g.beginPath();
      g.moveTo(cx, cy);
      g.arc(cx, cy, r, startAngle, endAngle, false);
      g.closePath();
      g.fillPath();

      g.lineStyle(3, this.state.partsEgales ? 0x78350f : 0xb91c1c, 1);
      g.strokePath();

      startAngle = endAngle;
    });

    // Panneau d'état à droite (effet durable dans le monde)
    g.fillStyle(0xffffff, 0.95);
    g.fillRoundedRect(470, 80, 360, 150, 14);
    g.lineStyle(3, this.state.partsEgales ? 0x92400e : 0xb91c1c, 1);
    g.strokeRoundedRect(470, 80, 360, 150, 14);

    this.titleText.setText(this.state.titre);
    this.statusText.setText(
      this.state.partsEgales
        ? `Parts égales (${this.state.taillesParts.length} parts)\nSélectionnées : ${this.state.partsSelectionnees.length}`
        : `Attention : parts INÉGALES !\n(${this.state.taillesParts.join(' / ')})`,
    );
    this.counterText.setText(`Galettes servies en vitrine : ${this.state.galettesServies}`);
  }
}

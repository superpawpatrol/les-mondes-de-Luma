import Phaser from 'phaser';

export interface J02SceneState {
  expression: string;
  transformations: string[];
  automatesRepares: number;
  automateActif: boolean;
  modeCalme: boolean;
}

export class J02AtelierComplementsScene extends Phaser.Scene {
  private state: J02SceneState = {
    expression: '38 + 25',
    transformations: ['38 + 25', '38 + 20 + 5', '58 + 5', '63'],
    automatesRepares: 0,
    automateActif: false,
    modeCalme: false,
  };
  private gfx?: Phaser.GameObjects.Graphics;
  private titleText?: Phaser.GameObjects.Text;
  private stepsText?: Phaser.GameObjects.Text;
  private counterText?: Phaser.GameObjects.Text;

  constructor() {
    super('J02AtelierComplementsScene');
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

    this.stepsText = this.add
      .text(310, 165, '', {
        fontFamily: 'Trebuchet MS, Segoe UI, sans-serif',
        fontSize: '17px',
        fontStyle: 'bold',
        color: '#1e293b',
        align: 'center',
        resolution: 2,
      })
      .setOrigin(0.5);

    this.counterText = this.add
      .text(725, 275, '', {
        fontFamily: 'Trebuchet MS, Segoe UI, sans-serif',
        fontSize: '14px',
        fontStyle: 'bold',
        color: '#451a03',
        resolution: 2,
      })
      .setOrigin(0.5);

    this.redraw();
  }

  setStateFromDom(next: J02SceneState): void {
    this.state = { ...next, transformations: [...next.transformations] };
    this.redraw();
  }

  playRepairFeedback(): void {
    if (!this.state.modeCalme && this.cameras.main) {
      this.cameras.main.flash(180, 187, 247, 208, false);
    }
  }

  private drawGear(g: Phaser.GameObjects.Graphics, cx: number, cy: number, r: number, active: boolean): void {
    g.fillStyle(active ? 0xf59e0b : 0x94a3b8, 1);
    g.fillCircle(cx, cy, r);
    g.fillStyle(0x1e293b, 1);
    g.fillCircle(cx, cy, r * 0.35);
    g.lineStyle(2, 0x451a03, 1);
    g.strokeCircle(cx, cy, r);
  }

  private redraw(): void {
    if (!this.gfx || !this.titleText || !this.stepsText || !this.counterText) return;
    const g = this.gfx;
    g.clear();

    const W = 900;
    const H = 330;

    // Fond atelier mécanique chaleureux
    g.fillStyle(this.state.modeCalme ? 0xe2e8f0 : 0xfef3c7, 1);
    g.fillRect(0, 0, W, H);
    g.fillStyle(this.state.modeCalme ? 0xcbd5e1 : 0xfde68a, 1);
    g.fillRect(0, 245, W, H - 245);

    // Panneau central des transformations intermédiaires
    g.fillStyle(0xffffff, 0.96);
    g.fillRoundedRect(70, 74, 480, 182, 14);
    g.lineStyle(3, 0x92400e, 1);
    g.strokeRoundedRect(70, 74, 480, 182, 14);

    // Automate à droite
    const ax = 725;
    g.fillStyle(this.state.automateActif ? 0x22c55e : 0x64748b, 1);
    g.fillRoundedRect(ax - 55, 110, 110, 115, 16);
    g.lineStyle(3, 0x1e293b, 1);
    g.strokeRoundedRect(ax - 55, 110, 110, 115, 16);

    // Tête de l'automate + yeux lumineux
    g.fillStyle(0xe2e8f0, 1);
    g.fillRoundedRect(ax - 38, 66, 76, 42, 10);
    g.strokeRoundedRect(ax - 38, 66, 76, 42, 10);
    g.fillStyle(this.state.automateActif ? 0xfef08a : 0x334155, 1);
    g.fillCircle(ax - 15, 86, 7);
    g.fillCircle(ax + 15, 86, 7);

    // Engrenages
    this.drawGear(g, ax - 24, 168, 22, this.state.automateActif || this.state.automatesRepares > 0);
    this.drawGear(g, ax + 22, 182, 18, this.state.automateActif || this.state.automatesRepares > 1);

    // Plaque titre
    g.fillStyle(0xfef3c7, 1);
    g.fillRoundedRect(205, 8, 490, 36, 10);
    g.lineStyle(3, 0x92400e, 1);
    g.strokeRoundedRect(205, 8, 490, 36, 10);

    this.titleText.setText(`J02 • L’atelier des compléments — ${this.state.expression}`);
    this.stepsText.setText(
      this.state.transformations.length > 0
        ? `Transformations intermédiaires :\n\n${this.state.transformations.join('  →  ')}`
        : `Opération : ${this.state.expression}`,
    );
    this.counterText.setText(`Automates réparés : ${this.state.automatesRepares}`);
  }
}

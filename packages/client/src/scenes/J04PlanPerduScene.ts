import Phaser from 'phaser';
import type { PointGrille } from '@luma/shared/games/j04/planPerdu';

export interface J04PlanPerduSceneState {
  titre: string;
  grilleLargeur: number;
  grilleHauteur: number;
  zoomPourcent: number;
  modelePoints: PointGrille[];
  reponsePoints: PointGrille[];
  axeSymetrieX?: number;
  ailesReconstruites: number;
  modeCalme: boolean;
}

export class J04PlanPerduScene extends Phaser.Scene {
  private state: J04PlanPerduSceneState = {
    titre: 'J04 • Le plan perdu (CE1)',
    grilleLargeur: 6,
    grilleHauteur: 6,
    zoomPourcent: 100,
    modelePoints: [
      { x: 1, y: 1 },
      { x: 3, y: 1 },
      { x: 2, y: 3 },
    ],
    reponsePoints: [],
    ailesReconstruites: 0,
    modeCalme: false,
  };

  private gfx?: Phaser.GameObjects.Graphics;
  private titleText?: Phaser.GameObjects.Text;
  private counterText?: Phaser.GameObjects.Text;

  constructor() {
    super('J04PlanPerduScene');
  }

  create(): void {
    this.cameras.main.setZoom(2);
    this.cameras.main.centerOn(450, 165);

    this.gfx = this.add.graphics();
    this.titleText = this.add
      .text(450, 24, '', {
        fontFamily: 'Trebuchet MS, Segoe UI, sans-serif',
        fontSize: '18px',
        fontStyle: 'bold',
        color: '#0f172a',
        resolution: 2,
      })
      .setOrigin(0.5);

    this.counterText = this.add
      .text(685, 290, '', {
        fontFamily: 'Trebuchet MS, Segoe UI, sans-serif',
        fontSize: '14px',
        fontStyle: 'bold',
        color: '#0369a1',
        resolution: 2,
      })
      .setOrigin(0.5);

    this.redraw();
  }

  setStateFromDom(next: J04PlanPerduSceneState): void {
    this.state = {
      ...next,
      modelePoints: [...next.modelePoints],
      reponsePoints: [...next.reponsePoints],
    };
    this.redraw();
  }

  playSuccessFeedback(): void {
    if (!this.state.modeCalme && this.cameras.main) {
      this.cameras.main.flash(180, 186, 230, 253, false);
    }
  }

  private redraw(): void {
    if (!this.gfx || !this.titleText || !this.counterText) return;
    const g = this.gfx;
    g.clear();

    const W = 900;
    const H = 330;

    // Fond palais de cristal
    g.fillStyle(this.state.modeCalme ? 0xf1f5f9 : 0xf0f9ff, 1);
    g.fillRect(0, 0, W, H);
    g.fillStyle(this.state.modeCalme ? 0xe2e8f0 : 0xe0f2fe, 1);
    g.fillRect(0, 250, W, H - 250);

    // Cartouche titre
    g.fillStyle(0xffffff, 0.96);
    g.fillRoundedRect(175, 6, 550, 34, 10);
    g.lineStyle(3, 0x0284c7, 1);
    g.strokeRoundedRect(175, 6, 550, 34, 10);

    // Quadrillage avec facteur de zoom précis
    const zoomScale = this.state.zoomPourcent / 100;
    const pas = Math.min(34, Math.round(28 * zoomScale));
    const originX = 140;
    const originY = 235;
    const cols = this.state.grilleLargeur;
    const rows = this.state.grilleHauteur;

    g.lineStyle(1, 0x94a3b8, 0.8);
    for (let x = 0; x <= cols; x++) {
      g.beginPath();
      g.moveTo(originX + x * pas, originY);
      g.lineTo(originX + x * pas, originY - rows * pas);
      g.strokePath();
    }
    for (let y = 0; y <= rows; y++) {
      g.beginPath();
      g.moveTo(originX, originY - y * pas);
      g.lineTo(originX + cols * pas, originY - y * pas);
      g.strokePath();
    }

    // Axe de symétrie optionnel
    if (this.state.axeSymetrieX !== undefined) {
      const ax = originX + this.state.axeSymetrieX * pas;
      g.lineStyle(4, 0x0284c7, 1);
      g.beginPath();
      g.moveTo(ax, originY + 8);
      g.lineTo(ax, originY - rows * pas - 8);
      g.strokePath();
    }

    // Points du modèle (bleu cristal)
    this.state.modelePoints.forEach((p) => {
      g.fillStyle(0x0284c7, 1);
      g.fillCircle(originX + p.x * pas, originY - p.y * pas, 6);
    });

    // Points placés par l'élève (émeraude)
    this.state.reponsePoints.forEach((p) => {
      g.fillStyle(0x059669, 1);
      g.fillCircle(originX + p.x * pas, originY - p.y * pas, 6);
    });

    // Palais de cristal à droite (effet durable dans le monde)
    const palaisX = 560;
    g.fillStyle(0xffffff, 0.95);
    g.fillRoundedRect(palaisX, 65, 250, 185, 14);
    g.lineStyle(3, 0x0369a1, 1);
    g.strokeRoundedRect(palaisX, 65, 250, 185, 14);

    for (let i = 0; i < Math.min(5, this.state.ailesReconstruites); i++) {
      g.fillStyle(0x38bdf8, 0.85);
      g.fillRect(palaisX + 20 + i * 44, 155 - i * 10, 34, 80 + i * 10);
      g.lineStyle(2, 0x0369a1, 1);
      g.strokeRect(palaisX + 20 + i * 44, 155 - i * 10, 34, 80 + i * 10);
    }

    this.titleText.setText(`${this.state.titre} — Zoom ${this.state.zoomPourcent} %`);
    this.counterText.setText(`Ailes de cristal reconstruites : ${this.state.ailesReconstruites}`);
  }
}

import Phaser from 'phaser';
import { cargoValue, type Cargo } from '@luma/shared';

export class J01UnCoffreDixSacsScene extends Phaser.Scene {
  private cargo: Cargo = { coffres: 0, sacs: 0, cristaux: 10 };
  private phareAllume = false;
  private modeCalme = false;
  private gfx?: Phaser.GameObjects.Graphics;
  private plaqueText?: Phaser.GameObjects.Text;
  private labelCoffres?: Phaser.GameObjects.Text;
  private labelSacs?: Phaser.GameObjects.Text;
  private labelCristaux?: Phaser.GameObjects.Text;

  constructor() {
    super('J01UnCoffreDixSacsScene');
  }

  create(): void {
    this.gfx = this.add.graphics();
    this.plaqueText = this.add
      .text(450, 28, '', {
        fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif',
        fontSize: '18px',
        fontStyle: 'bold',
        color: '#451a03',
      })
      .setOrigin(0.5);

    this.labelCoffres = this.add
      .text(145, 92, '', {
        fontFamily: 'system-ui, sans-serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color: '#451a03',
      })
      .setOrigin(0.5);

    this.labelSacs = this.add
      .text(295, 92, '', {
        fontFamily: 'system-ui, sans-serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color: '#451a03',
      })
      .setOrigin(0.5);

    this.labelCristaux = this.add
      .text(465, 92, '', {
        fontFamily: 'system-ui, sans-serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color: '#451a03',
      })
      .setOrigin(0.5);

    this.redraw();
  }

  setStateFromDom(cargo: Cargo, phareAllume: boolean, modeCalme: boolean): void {
    this.cargo = { ...cargo };
    this.phareAllume = phareAllume;
    this.modeCalme = modeCalme;
    this.redraw();
  }

  playExchangeFeedback(): void {
    if (!this.modeCalme && this.cameras.main) {
      this.cameras.main.flash(180, 254, 240, 138, false);
    }
  }

  private redraw(): void {
    if (!this.gfx || !this.plaqueText) return;
    const g = this.gfx;
    g.clear();

    const W = 900;
    const H = 340;

    // 1. Ciel dégradé + nuages
    g.fillStyle(this.modeCalme ? 0xdbeafe : 0x7dd3fc, 1);
    g.fillRect(0, 0, W, 190);
    g.fillStyle(this.modeCalme ? 0xeff6ff : 0xbae6fd, 1);
    g.fillRect(0, 110, W, 80);

    // Nuages blancs doux
    g.fillStyle(0xffffff, 0.92);
    for (const [cx, cy, r] of [
      [80, 150, 34], [120, 145, 42], [165, 155, 30],
      [740, 145, 36], [790, 140, 44], [840, 152, 32],
    ] as const) {
      g.fillCircle(cx, cy, r);
    }

    // 2. Océan turquoise + vagues
    g.fillStyle(this.modeCalme ? 0x60a5fa : 0x2563eb, 1);
    g.fillRect(0, 185, W, H - 185);
    g.fillStyle(this.modeCalme ? 0x93c5fd : 0x38bdf8, 0.55);
    g.fillRect(0, 185, W, 38);
    g.fillStyle(0xffffff, 0.25);
    for (let x = 20; x < W; x += 110) {
      g.fillRoundedRect(x, 215, 58, 5, 3);
      g.fillRoundedRect(x + 40, 265, 46, 4, 2);
      g.fillRoundedRect(x + 15, 305, 64, 4, 2);
    }

    // 3. Île sablonneuse + phare rayé rouge/blanc à droite
    g.fillStyle(0xfde68a, 1);
    g.fillEllipse(735, 248, 250, 74);
    g.fillStyle(0x86efac, 1);
    g.fillEllipse(685, 232, 62, 18);
    g.fillEllipse(780, 236, 48, 14);

    // Rayons du phare si allumé
    if (this.phareAllume && !this.modeCalme) {
      g.fillStyle(0xfef08a, 0.32);
      g.fillTriangle(725, 102, 560, 45, 560, 155);
      g.fillTriangle(745, 102, 900, 45, 900, 155);
    }

    // Tour du phare
    const lx = 735;
    g.fillStyle(0xffffff, 1);
    g.fillRoundedRect(lx - 24, 118, 48, 112, 4);
    g.fillStyle(0xdc2626, 1);
    g.fillRect(lx - 23, 134, 46, 22);
    g.fillRect(lx - 23, 178, 46, 22);
    g.lineStyle(2, 0x475569, 1);
    g.strokeRoundedRect(lx - 24, 118, 48, 112, 4);

    // Porte + lanterne + toit rouge
    g.fillStyle(0x78350f, 1);
    g.fillRoundedRect(lx - 9, 206, 18, 24, 6);
    g.fillStyle(this.phareAllume ? 0xfef08a : 0xe2e8f0, 1);
    g.fillRect(lx - 18, 92, 36, 26);
    g.strokeRect(lx - 18, 92, 36, 26);
    g.fillStyle(0xdc2626, 1);
    g.fillTriangle(lx - 24, 92, lx + 24, 92, lx, 64);
    g.strokeTriangle(lx - 24, 92, lx + 24, 92, lx, 64);

    // Mouettes stylisées
    g.lineStyle(2.5, 0x334155, 1);
    for (const [mx, my] of [[655, 125], [812, 115]] as const) {
      g.beginPath();
      g.moveTo(mx - 12, my + 4);
      g.lineTo(mx - 4, my - 3);
      g.lineTo(mx, my + 2);
      g.lineTo(mx + 4, my - 3);
      g.lineTo(mx + 12, my + 4);
      g.strokePath();
    }

    // 4. Ponton en bois sur pilotis
    g.fillStyle(0x78350f, 1);
    for (const px of [90, 210, 340, 470, 585]) {
      g.fillRect(px, 242, 14, 48);
    }
    g.fillStyle(0xb45309, 1);
    g.fillRoundedRect(65, 224, 545, 26, 6);
    g.lineStyle(2, 0x451a03, 1);
    g.strokeRoundedRect(65, 224, 545, 26, 6);

    // 5. Trois cartes de cargaison posées sur le ponton
    const drawCard = (x: number, w: number) => {
      g.fillStyle(0xfffbeb, 0.96);
      g.fillRoundedRect(x, 76, w, 152, 12);
      g.lineStyle(2.5, 0x92400e, 1);
      g.strokeRoundedRect(x, 76, w, 152, 12);
    };
    drawCard(80, 130);  // Coffres
    drawCard(230, 130); // Sacs
    drawCard(380, 170); // Cristaux

    // Illustration Coffre (100)
    g.fillStyle(0xb45309, 1);
    g.fillRoundedRect(108, 132, 74, 52, 8);
    g.fillStyle(0xf59e0b, 1);
    g.fillRect(108, 150, 74, 8);
    g.fillRoundedRect(138, 146, 14, 16, 3);
    g.lineStyle(2, 0x451a03, 1);
    g.strokeRoundedRect(108, 132, 74, 52, 8);

    // Illustration Sac (10)
    g.fillStyle(0xd6b37c, 1);
    g.fillCircle(295, 166, 28);
    g.fillTriangle(280, 138, 310, 138, 295, 124);
    g.lineStyle(2, 0x78350f, 1);
    g.strokeCircle(295, 166, 28);

    // Illustration Cristaux (1) : jusqu'à 10 cristaux bleus facettés
    const nbCristaux = Math.min(this.cargo.cristaux, 10);
    for (let i = 0; i < nbCristaux; i++) {
      const col = i % 5;
      const row = Math.floor(i / 5);
      const cx = 406 + col * 29;
      const cy = 136 + row * 38;
      g.fillStyle(0x38bdf8, 1);
      g.fillPoints(
        [
          new Phaser.Geom.Point(cx, cy - 13),
          new Phaser.Geom.Point(cx + 10, cy - 4),
          new Phaser.Geom.Point(cx + 10, cy + 8),
          new Phaser.Geom.Point(cx, cy + 15),
          new Phaser.Geom.Point(cx - 10, cy + 8),
          new Phaser.Geom.Point(cx - 10, cy - 4),
        ],
        true
      );
      g.lineStyle(1.5, 0x0369a1, 1);
      g.strokePoints(
        [
          new Phaser.Geom.Point(cx, cy - 13),
          new Phaser.Geom.Point(cx + 10, cy - 4),
          new Phaser.Geom.Point(cx + 10, cy + 8),
          new Phaser.Geom.Point(cx, cy + 15),
          new Phaser.Geom.Point(cx - 10, cy + 8),
          new Phaser.Geom.Point(cx - 10, cy - 4),
        ],
        true
      );
    }

    // 6. Plaque bois en haut
    g.fillStyle(0xfef3c7, 1);
    g.fillRoundedRect(235, 10, 430, 36, 10);
    g.lineStyle(2.5, 0x92400e, 1);
    g.strokeRoundedRect(235, 10, 430, 36, 10);

    const total = cargoValue(this.cargo);
    this.plaqueText.setText(`J01 • Un coffre, dix sacs — Cargaison : ${total}`);
    this.labelCoffres?.setText(`COFFRES (100) : ${this.cargo.coffres}`);
    this.labelSacs?.setText(`SACS (10) : ${this.cargo.sacs}`);
    this.labelCristaux?.setText(`CRISTAUX (1) : ${this.cargo.cristaux}`);
  }
}

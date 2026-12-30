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
  private extraCoffres?: Phaser.GameObjects.Text;
  private extraSacs?: Phaser.GameObjects.Text;
  private extraCristaux?: Phaser.GameObjects.Text;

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

    const lblStyle: Phaser.Types.GameObjects.Text.TextStyle = {
      fontFamily: 'system-ui, sans-serif',
      fontSize: '14px',
      fontStyle: 'bold',
      color: '#451a03',
    };
    const extraStyle: Phaser.Types.GameObjects.Text.TextStyle = {
      fontFamily: 'system-ui, sans-serif',
      fontSize: '13px',
      fontStyle: 'bold',
      color: '#92400e',
    };

    this.labelCoffres = this.add.text(145, 92, '', lblStyle).setOrigin(0.5);
    this.labelSacs = this.add.text(325, 92, '', lblStyle).setOrigin(0.5);
    this.labelCristaux = this.add.text(505, 92, '', lblStyle).setOrigin(0.5);

    this.extraCoffres = this.add.text(145, 214, '', extraStyle).setOrigin(0.5);
    this.extraSacs = this.add.text(325, 214, '', extraStyle).setOrigin(0.5);
    this.extraCristaux = this.add.text(505, 214, '', extraStyle).setOrigin(0.5);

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

    // 3. Île sablonneuse + phare rayé rouge/blanc
    g.fillStyle(0xfde68a, 1);
    g.fillEllipse(755, 248, 240, 74);
    g.fillStyle(0x86efac, 1);
    g.fillEllipse(705, 232, 60, 18);
    g.fillEllipse(800, 236, 46, 14);

    if (this.phareAllume && !this.modeCalme) {
      g.fillStyle(0xfef08a, 0.32);
      g.fillTriangle(745, 102, 580, 45, 580, 155);
      g.fillTriangle(765, 102, 900, 45, 900, 155);
    }

    const lx = 755;
    g.fillStyle(0xffffff, 1);
    g.fillRoundedRect(lx - 24, 118, 48, 112, 4);
    g.fillStyle(0xdc2626, 1);
    g.fillRect(lx - 23, 134, 46, 22);
    g.fillRect(lx - 23, 178, 46, 22);
    g.lineStyle(2, 0x475569, 1);
    g.strokeRoundedRect(lx - 24, 118, 48, 112, 4);

    g.fillStyle(0x78350f, 1);
    g.fillRoundedRect(lx - 9, 206, 18, 24, 6);
    g.fillStyle(this.phareAllume ? 0xfef08a : 0xe2e8f0, 1);
    g.fillRect(lx - 18, 92, 36, 26);
    g.strokeRect(lx - 18, 92, 36, 26);
    g.fillStyle(0xdc2626, 1);
    g.fillTriangle(lx - 24, 92, lx + 24, 92, lx, 64);
    g.strokeTriangle(lx - 24, 92, lx + 24, 92, lx, 64);

    // Mouettes
    g.lineStyle(2.5, 0x334155, 1);
    for (const [mx, my] of [[675, 125], [825, 115]] as const) {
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
    for (const px of [75, 200, 330, 465, 595]) {
      g.fillRect(px, 242, 14, 48);
    }
    g.fillStyle(0xb45309, 1);
    g.fillRoundedRect(50, 224, 570, 26, 6);
    g.lineStyle(2, 0x451a03, 1);
    g.strokeRoundedRect(50, 224, 570, 26, 6);

    // 5. Trois cartes de cargaison identiques (grilles dynamiques 2x5)
    const drawCard = (x: number, w: number) => {
      g.fillStyle(0xfffbeb, 0.96);
      g.fillRoundedRect(x, 76, w, 152, 12);
      g.lineStyle(2.5, 0x92400e, 1);
      g.strokeRoundedRect(x, 76, w, 152, 12);
    };
    drawCard(60, 170);  // Coffres
    drawCard(240, 170); // Sacs
    drawCard(420, 170); // Cristaux

    // Coffres dynamiques (jusqu'à 10 en grille 2x5)
    const nbCoffres = Math.min(this.cargo.coffres, 10);
    for (let i = 0; i < nbCoffres; i++) {
      const col = i % 5;
      const row = Math.floor(i / 5);
      const x = 74 + col * 30;
      const y = 122 + row * 38;
      g.fillStyle(0xb45309, 1);
      g.fillRoundedRect(x, y, 24, 20, 4);
      g.fillStyle(0xf59e0b, 1);
      g.fillRect(x, y + 7, 24, 4);
      g.fillRect(x + 10, y + 5, 4, 8);
      g.lineStyle(1.5, 0x451a03, 1);
      g.strokeRoundedRect(x, y, 24, 20, 4);
    }

    // Sacs dynamiques (jusqu'à 10 en grille 2x5)
    const nbSacs = Math.min(this.cargo.sacs, 10);
    for (let i = 0; i < nbSacs; i++) {
      const col = i % 5;
      const row = Math.floor(i / 5);
      const cx = 266 + col * 29;
      const cy = 136 + row * 38;
      g.fillStyle(0xd6b37c, 1);
      g.fillCircle(cx, cy + 4, 11);
      g.fillTriangle(cx - 7, cy - 7, cx + 7, cy - 7, cx, cy - 14);
      g.lineStyle(1.5, 0x78350f, 1);
      g.strokeCircle(cx, cy + 4, 11);
    }

    // Cristaux dynamiques (jusqu'à 10 en grille 2x5)
    const nbCristaux = Math.min(this.cargo.cristaux, 10);
    for (let i = 0; i < nbCristaux; i++) {
      const col = i % 5;
      const row = Math.floor(i / 5);
      const cx = 446 + col * 29;
      const cy = 136 + row * 38;
      const pts = [
        new Phaser.Math.Vector2(cx, cy - 13),
        new Phaser.Math.Vector2(cx + 10, cy - 4),
        new Phaser.Math.Vector2(cx + 10, cy + 8),
        new Phaser.Math.Vector2(cx, cy + 15),
        new Phaser.Math.Vector2(cx - 10, cy + 8),
        new Phaser.Math.Vector2(cx - 10, cy - 4),
      ];
      g.fillStyle(0x38bdf8, 1);
      g.fillPoints(pts, true);
      g.lineStyle(1.5, 0x0369a1, 1);
      g.strokePoints(pts, true);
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

    this.extraCoffres?.setText(this.cargo.coffres > 10 ? `+${this.cargo.coffres - 10} autres` : '');
    this.extraSacs?.setText(this.cargo.sacs > 10 ? `+${this.cargo.sacs - 10} autres` : '');
    this.extraCristaux?.setText(this.cargo.cristaux > 10 ? `+${this.cargo.cristaux - 10} autres` : '');
  }
}

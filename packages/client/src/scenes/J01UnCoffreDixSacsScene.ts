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
      .text(450, 26, '', {
        fontFamily: 'Trebuchet MS, Segoe UI, sans-serif',
        fontSize: '18px',
        fontStyle: 'bold',
        color: '#451a03',
      })
      .setOrigin(0.5);

    const lblStyle: Phaser.Types.GameObjects.Text.TextStyle = {
      fontFamily: 'Trebuchet MS, Segoe UI, sans-serif',
      fontSize: '14px',
      fontStyle: 'bold',
      color: '#451a03',
    };

    this.labelCoffres = this.add.text(195, 86, '', lblStyle).setOrigin(0.5);
    this.labelSacs = this.add.text(360, 86, '', lblStyle).setOrigin(0.5);
    this.labelCristaux = this.add.text(525, 86, '', lblStyle).setOrigin(0.5);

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

  private drawMiniChest(g: Phaser.GameObjects.Graphics, x: number, y: number, filled: boolean): void {
    if (!filled) {
      g.lineStyle(1.5, 0x64748b, 0.45);
      g.strokeRoundedRect(x, y, 22, 18, 4);
      g.strokeCircle(x + 11, y + 9, 2.5);
      return;
    }
    g.fillStyle(0xb45309, 1);
    g.fillRoundedRect(x, y, 22, 18, 4);
    g.fillStyle(0xf59e0b, 1);
    g.fillRect(x, y + 6, 22, 4);
    g.fillRect(x + 9, y + 5, 4, 7);
    g.lineStyle(1.5, 0x451a03, 1);
    g.strokeRoundedRect(x, y, 22, 18, 4);
  }

  private drawMiniSack(g: Phaser.GameObjects.Graphics, cx: number, cy: number, filled: boolean): void {
    if (!filled) {
      g.fillStyle(0x94a3b8, 0.22);
      g.fillCircle(cx, cy + 3, 9.5);
      g.lineStyle(1.5, 0x64748b, 0.45);
      g.strokeCircle(cx, cy + 3, 9.5);
      g.strokeTriangle(cx - 5, cy - 6, cx + 5, cy - 6, cx, cy - 11);
      return;
    }
    g.fillStyle(0xd6a96c, 1);
    g.fillCircle(cx, cy + 3, 10);
    g.fillTriangle(cx - 6, cy - 6, cx + 6, cy - 6, cx, cy - 12);
    g.lineStyle(1.5, 0x78350f, 1);
    g.strokeCircle(cx, cy + 3, 10);
  }

  private drawMiniCrystal(g: Phaser.GameObjects.Graphics, cx: number, cy: number, filled: boolean): void {
    const pts = [
      new Phaser.Math.Vector2(cx, cy - 13),
      new Phaser.Math.Vector2(cx + 9, cy - 4),
      new Phaser.Math.Vector2(cx + 9, cy + 7),
      new Phaser.Math.Vector2(cx, cy + 14),
      new Phaser.Math.Vector2(cx - 9, cy + 7),
      new Phaser.Math.Vector2(cx - 9, cy - 4),
    ];
    if (!filled) {
      g.lineStyle(1.5, 0x64748b, 0.45);
      g.strokePoints(pts, true);
      return;
    }
    g.fillStyle(0x38bdf8, 1);
    g.fillPoints(pts, true);
    g.fillStyle(0xbae6fd, 0.7);
    g.fillTriangle(cx, cy - 12, cx + 7, cy - 4, cx, cy + 2);
    g.lineStyle(1.5, 0x0369a1, 1);
    g.strokePoints(pts, true);
  }

  private drawCrate(g: Phaser.GameObjects.Graphics, x: number, y: number, w: number, h: number, highlight: boolean): void {
    // Caisse en bois 2x5 posée sur le ponton
    g.fillStyle(0x8b5a2b, 1);
    g.fillRoundedRect(x, y, w, h, 8);
    g.fillStyle(0xb67b42, 1);
    g.fillRoundedRect(x + 4, y + 4, w - 8, h - 10, 6);
    g.lineStyle(2.5, highlight ? 0xf59e0b : 0x5c3310, 1);
    g.strokeRoundedRect(x, y, w, h, 8);

    // Compartiments 5 colonnes x 2 lignes
    g.lineStyle(1.2, 0x6b3e1b, 0.5);
    for (let c = 1; c < 5; c++) {
      const lx = x + 6 + (c * (w - 12)) / 5;
      g.lineBetween(lx, y + 6, lx, y + h - 8);
    }
    g.lineBetween(x + 6, y + h / 2, x + w - 6, y + h / 2);
  }

  private redraw(): void {
    if (!this.gfx || !this.plaqueText) return;
    const g = this.gfx;
    g.clear();

    const W = 900;
    const H = 330;

    // 1. Ciel bleu dégradé + nuages
    g.fillStyle(this.modeCalme ? 0xdbeafe : 0x5bc0f8, 1);
    g.fillRect(0, 0, W, 178);
    g.fillStyle(this.modeCalme ? 0xeff6ff : 0xa3e0ff, 1);
    g.fillRect(0, 100, W, 78);

    g.fillStyle(0xffffff, 0.92);
    for (const [cx, cy, r] of [
      [35, 148, 38], [85, 140, 48], [135, 152, 34],
      [795, 146, 36], [848, 138, 48], [892, 150, 34],
    ] as const) {
      g.fillCircle(cx, cy, r);
    }

    // 2. Océan turquoise + reflets
    g.fillStyle(this.modeCalme ? 0x60a5fa : 0x1e81c4, 1);
    g.fillRect(0, 175, W, H - 175);
    g.fillStyle(this.modeCalme ? 0x93c5fd : 0x38bdf8, 0.45);
    g.fillRect(0, 175, W, 34);
    g.fillStyle(0xffffff, 0.25);
    for (let x = 25; x < W; x += 115) {
      g.fillRoundedRect(x, 206, 56, 4, 2);
      g.fillRoundedRect(x + 35, 254, 48, 4, 2);
      g.fillRoundedRect(x + 10, 294, 62, 4, 2);
    }

    // 3. Île sablonneuse + phare rayé rouge/blanc à droite
    g.fillStyle(0xfde68a, 1);
    g.fillEllipse(755, 240, 255, 76);
    g.fillStyle(0x86efac, 1);
    g.fillEllipse(692, 224, 68, 20);
    g.fillEllipse(808, 228, 52, 15);

    if (this.phareAllume && !this.modeCalme) {
      g.fillStyle(0xfef08a, 0.34);
      g.fillTriangle(742, 92, 570, 36, 570, 145);
      g.fillTriangle(768, 92, 900, 36, 900, 145);
    }

    const lx = 755;
    g.fillStyle(0xffffff, 1);
    g.fillRoundedRect(lx - 24, 112, 48, 112, 4);
    g.fillStyle(0xdc2626, 1);
    g.fillRect(lx - 23, 128, 46, 22);
    g.fillRect(lx - 23, 172, 46, 22);
    g.lineStyle(2, 0x475569, 1);
    g.strokeRoundedRect(lx - 24, 112, 48, 112, 4);

    // Porte, lanterne, toit rouge
    g.fillStyle(0x78350f, 1);
    g.fillRoundedRect(lx - 9, 200, 18, 24, 6);
    g.fillStyle(this.phareAllume ? 0xfef08a : 0xe2e8f0, 1);
    g.fillRect(lx - 18, 86, 36, 26);
    g.strokeRect(lx - 18, 86, 36, 26);
    g.fillStyle(0xdc2626, 1);
    g.fillTriangle(lx - 25, 86, lx + 25, 86, lx, 58);
    g.strokeTriangle(lx - 25, 86, lx + 25, 86, lx, 58);

    // Mouettes
    g.lineStyle(2.5, 0x334155, 1);
    for (const [mx, my] of [[678, 122], [818, 114]] as const) {
      g.beginPath();
      g.moveTo(mx - 12, my + 4);
      g.lineTo(mx - 4, my - 3);
      g.lineTo(mx, my + 2);
      g.lineTo(mx + 4, my - 3);
      g.lineTo(mx + 12, my + 4);
      g.strokePath();
    }

    // 4. Ponton en bois sur pilotis
    g.fillStyle(0x6b3e1b, 1);
    for (const px of [120, 255, 390, 525, 625]) {
      g.fillRect(px, 232, 14, 48);
    }
    g.fillStyle(0xb4692c, 1);
    g.fillRoundedRect(95, 214, 560, 24, 6);
    g.lineStyle(2.5, 0x451a03, 1);
    g.strokeRoundedRect(95, 214, 560, 24, 6);

    // 5. Étiquettes parchemin au-dessus des 3 caisses
    const drawTag = (x: number, w: number) => {
      g.fillStyle(0xfef3c7, 0.96);
      g.fillRoundedRect(x, 72, w, 28, 8);
      g.lineStyle(2, 0x92400e, 1);
      g.strokeRoundedRect(x, 72, w, 28, 8);
    };
    drawTag(125, 140);
    drawTag(290, 140);
    drawTag(455, 140);

    // 6. Trois caisses 2x5 en bois sur le ponton
    this.drawCrate(g, 118, 146, 154, 72, this.cargo.coffres > 0);
    this.drawCrate(g, 283, 146, 154, 72, this.cargo.sacs > 0);
    this.drawCrate(g, 448, 146, 154, 72, this.cargo.cristaux > 0);

    // 10 emplacements par caisse (remplis ou silhouettes vides)
    for (let i = 0; i < 10; i++) {
      const col = i % 5;
      const row = Math.floor(i / 5);

      // Coffres
      this.drawMiniChest(g, 127 + col * 29, 154 + row * 32, i < this.cargo.coffres);

      // Sacs
      this.drawMiniSack(g, 302 + col * 29, 162 + row * 32, i < this.cargo.sacs);

      // Cristaux
      this.drawMiniCrystal(g, 467 + col * 29, 162 + row * 32, i < this.cargo.cristaux);
    }

    // 7. Plaque bois titre en haut
    g.fillStyle(0xfef3c7, 1);
    g.fillRoundedRect(245, 8, 410, 36, 10);
    g.lineStyle(3, 0x92400e, 1);
    g.strokeRoundedRect(245, 8, 410, 36, 10);

    const total = cargoValue(this.cargo);
    this.plaqueText.setText(`J01 • Un coffre, dix sacs — Cargaison : ${total}`);
    this.labelCoffres?.setText(`COFFRES (100) : ${this.cargo.coffres}`);
    this.labelSacs?.setText(`SACS (10) : ${this.cargo.sacs}`);
    this.labelCristaux?.setText(`CRISTAUX (1) : ${this.cargo.cristaux}`);
  }
}

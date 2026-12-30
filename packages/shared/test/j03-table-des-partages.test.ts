import { describe, expect, it } from 'vitest';
import {
  buildJ03Ce1Mission,
  evaluerTablePartagesCe1,
  fractionsEgales,
  parseQuantiteExacte,
  sontPartsEgales,
} from '../src/games/j03/tableDesPartages.js';

describe('J03 • La table des partages (CE1 — Jalon 0.2)', () => {
  it('refuse trois morceaux sur quatre de tailles inégales comme preuve de 3/4', () => {
    const res = evaluerTablePartagesCe1(
      { uniteRef: 100, taillesParts: [15, 25, 25, 35], partsSelectionnees: [0, 1, 2] },
      { num: 3, den: 4 },
    );
    expect(res.exact).toBe(false);
    expect(res.erreur).toBe('parts_inegales');
  });

  it('accepte 3 parts sur 4 parts égales de la même unité de référence', () => {
    const res = evaluerTablePartagesCe1(
      { uniteRef: 100, taillesParts: [25, 25, 25, 25], partsSelectionnees: [0, 1, 2] },
      { num: 3, den: 4 },
    );
    expect(res.exact).toBe(true);
    expect(res.fractionObtenue).toEqual({ num: 3, den: 4 });
  });

  it('refuse une unité de référence différente', () => {
    const res = evaluerTablePartagesCe1(
      { uniteRef: 80, taillesParts: [20, 20, 20, 20], partsSelectionnees: [0, 1, 2] },
      { num: 3, den: 4 },
      100,
    );
    expect(res.exact).toBe(false);
    expect(res.erreur).toBe('unite_reference_differente');
  });

  it('calcule par fractions exactes et accepte 0,5 et 0,50 comme égaux', () => {
    const a = parseQuantiteExacte('0,5');
    const b = parseQuantiteExacte('0,50');
    const c = parseQuantiteExacte('1/2');
    expect(a).toEqual({ num: 1, den: 2 });
    expect(b).toEqual({ num: 1, den: 2 });
    expect(c).toEqual({ num: 1, den: 2 });
    expect(a && b ? fractionsEgales(a, b) : false).toBe(true);
  });

  it('construit la mission CE1 complète (démonstration, action, difficulté, transfert)', () => {
    const steps = buildJ03Ce1Mission();
    expect(steps).toHaveLength(4);
    expect(steps.map((s) => s.kind)).toEqual(['demonstration', 'action', 'difficulte', 'transfert']);
    expect(sontPartsEgales(steps[2]!.decoupeInitiale.taillesParts)).toBe(false);
    expect(steps.every((s) => s.peutPasser)).toBe(true);
  });
});

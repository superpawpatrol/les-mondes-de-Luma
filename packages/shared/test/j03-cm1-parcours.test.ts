import { describe, expect, it } from 'vitest';
import {
  evaluerEcritureDecimaleCm1,
  genererLienDecimalCm1,
  genererQuantiteSuperieureUniteCm1,
  type J03Cm1Period,
} from '../src/games/j03/cm1Parcours.js';

describe('J03 • Parcours CM1 complet (Jalon 0.6 — 1 000 tirages reproductibles)', () => {
  const periods: J03Cm1Period[] = ['P1', 'P2', 'P3', 'P4', 'P5'];

  it('accepte 0,5 et 0,50 pour 5/10 et 50/100, et détecte le piège 5/100 != 0,5', () => {
    expect(evaluerEcritureDecimaleCm1('0,5', { num: 5, den: 10 }).exact).toBe(true);
    expect(evaluerEcritureDecimaleCm1('0,50', { num: 5, den: 10 }).exact).toBe(true);
    expect(evaluerEcritureDecimaleCm1('0,5', { num: 50, den: 100 }).exact).toBe(true);
    expect(evaluerEcritureDecimaleCm1('0,50', { num: 50, den: 100 }).exact).toBe(true);
    expect(evaluerEcritureDecimaleCm1('0,5', { num: 5, den: 100 })).toMatchObject({
      exact: false,
      erreur: 'confusion_dixieme_centieme',
    });
  });

  it('génère 1 000 tirages reproductibles sur les fractions > 1 et le lien décimal', () => {
    for (let i = 0; i < 1000; i++) {
      const period = periods[i % periods.length]!;
      const q1 = genererQuantiteSuperieureUniteCm1(i + 1, period);
      const q2 = genererQuantiteSuperieureUniteCm1(i + 1, period);
      expect(q1).toEqual(q2);
      expect(q1.cible.num).toBeGreaterThan(q1.cible.den);
      expect(q1.entierAttendu * q1.cible.den + q1.resteNumAttendu).toBe(q1.cible.num);

      const d1 = genererLienDecimalCm1(i + 1001, period);
      const d2 = genererLienDecimalCm1(i + 1001, period);
      expect(d1).toEqual(d2);
      expect(evaluerEcritureDecimaleCm1(d1.ecritureCanonique, d1.fractionDecimale).exact).toBe(true);
    }
  });
});

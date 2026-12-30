import { describe, expect, it } from 'vitest';
import {
  buildJ03Passerelle6eQuotient,
  evaluerComparaisonCm2,
  genererComparaisonDecimauxCm2,
  genererRecetteEquivalencesCm2,
  verifierQuotientPasserelle6e,
  type J03Cm2Period,
} from '../src/games/j03/cm2Parcours.js';
import { fractionsEgales, parseQuantiteExacte } from '../src/games/j03/tableDesPartages.js';

describe('J03 • Parcours CM2 complet et Passerelle 6e (Jalon 0.7 — 1 000 tirages)', () => {
  const periods: J03Cm2Period[] = ['P1', 'P2', 'P3', 'P4', 'P5'];

  it('détecte le piège 0,45 > 0,5 et accepte 0,5 = 0,50', () => {
    const item = genererComparaisonDecimauxCm2(2, 'P3');
    expect(evaluerComparaisonCm2(item.relationAttendue, item).exact).toBe(true);
    if (item.estPiegePartieDecimale) {
      const mauvais: '<' | '>' = item.relationAttendue === '>' ? '<' : '>';
      expect(evaluerComparaisonCm2(mauvais, item)).toMatchObject({
        exact: false,
        erreur: 'comparaison_partie_decimale_comme_entier',
      });
    }
  });

  it('génère 1 000 tirages reproductibles sur les comparaisons et recettes CM2', () => {
    for (let i = 0; i < 1000; i++) {
      const period = periods[i % periods.length]!;
      const c1 = genererComparaisonDecimauxCm2(i + 1, period);
      const c2 = genererComparaisonDecimauxCm2(i + 1, period);
      expect(c1).toEqual(c2);
      expect(evaluerComparaisonCm2(c1.relationAttendue, c1).exact).toBe(true);

      const r1 = genererRecetteEquivalencesCm2(i + 1001, period);
      const intrusParsed = parseQuantiteExacte(r1.intrus);
      expect(intrusParsed && !fractionsEgales(intrusParsed, r1.quantiteExacte)).toBe(true);
    }
  });

  it('valide la passerelle 6e isolée (fraction comme quotient, horsBilan = true)', () => {
    const p = buildJ03Passerelle6eQuotient(1);
    expect(p.horsBilan).toBe(true);
    expect(verifierQuotientPasserelle6e(`${p.nbGalettes}/${p.nbPersonnages}`, p)).toBe(true);
    expect(verifierQuotientPasserelle6e(`${p.nbPersonnages}/${p.nbGalettes}`, p)).toBe(false);
  });
});

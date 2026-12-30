import { describe, expect, it } from 'vitest';
import {
  denominateursPourPeriodeCe2,
  evaluerPlacementGraduationCe2,
  genererEquivalenceSuperpositionCe2,
  genererRubanGraduationCe2,
  type J03Ce2Period,
} from '../src/games/j03/ce2Parcours.js';

describe('J03 • Parcours CE2 complet (Jalon 0.5 — 1 000 tirages reproductibles)', () => {
  const periods: J03Ce2Period[] = ['P1', 'P2', 'P3', 'P4', 'P5'];

  it('génère 1 000 tirages reproductibles sur le ruban gradué et les équivalences par superposition', () => {
    for (let i = 0; i < 1000; i++) {
      const period = periods[i % periods.length]!;
      const allowedDens = denominateursPourPeriodeCe2(period);

      const g1 = genererRubanGraduationCe2(i + 1, period);
      const g2 = genererRubanGraduationCe2(i + 1, period);
      expect(g1).toEqual(g2);
      expect(allowedDens).toContain(g1.cible.den);
      expect(g1.cible.num).toBeGreaterThanOrEqual(1);
      expect(g1.cible.num).toBeLessThanOrEqual(g1.cible.den);
      expect(evaluerPlacementGraduationCe2(g1.positionAttendue, g1).exact).toBe(true);

      if (g1.positionAttendue > 1) {
        expect(evaluerPlacementGraduationCe2(g1.positionAttendue - 1, g1)).toMatchObject({
          exact: false,
          erreur: 'comptage_traits_au_lieu_intervalles',
        });
      }

      const eq1 = genererEquivalenceSuperpositionCe2(i + 1001, period);
      const eq2 = genererEquivalenceSuperpositionCe2(i + 1001, period);
      expect(eq1).toEqual(eq2);
      expect(eq1.uniteRef).toBe(120);
    }
  });
});

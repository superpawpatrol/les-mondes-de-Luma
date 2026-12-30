import { describe, expect, it } from 'vitest';
import {
  denominateursPourPeriodeCe1,
  genererLivreEquivalencesCe1,
  genererRubanMesureCe1,
  genererTablePartagesCe1,
  verifierReponseTableCe1,
  type J03Ce1Period,
} from '../src/games/j03/ce1Parcours.js';

describe('J03 • Parcours CE1 complet (Jalon 0.3 — 1 000 tirages reproductibles)', () => {
  const periods: J03Ce1Period[] = ['P1', 'P2', 'P3', 'P4', 'P5'];

  it('génère 1 000 tirages reproductibles et valides sur les 3 ateliers CE1', () => {
    for (let i = 0; i < 1000; i++) {
      const period = periods[i % periods.length]!;
      const allowedDens = denominateursPourPeriodeCe1(period);

      const t1 = genererTablePartagesCe1(i + 1, period);
      const t2 = genererTablePartagesCe1(i + 1, period);
      expect(t1).toEqual(t2);
      expect(allowedDens).toContain(t1.cible.den);
      expect(t1.cible.num).toBeGreaterThanOrEqual(1);
      expect(t1.cible.num).toBeLessThanOrEqual(t1.cible.den);

      if (t1.estPiegePartsInegales) {
        const rejet = verifierReponseTableCe1(t1, {
          ...t1.decoupeProposee,
          partsSelectionnees: [0, 1, 2],
        });
        expect(rejet.exact).toBe(false);
        expect(rejet.erreur).toBe('parts_inegales');
      }

      const r1 = genererRubanMesureCe1(i + 1001, period);
      expect(allowedDens).toContain(r1.denominateur);
      expect(r1.bandesPosees + r1.bandesManquantes).toBe(r1.denominateur);
      expect(r1.bandesManquantes).toBeGreaterThanOrEqual(1);

      const l1 = genererLivreEquivalencesCe1(i + 2001, period);
      expect(l1.choix).toContain(l1.reponseAttendue);
      expect(new Set(l1.choix).size).toBe(l1.choix.length);
      expect(l1.choix.length).toBeGreaterThanOrEqual(2);
    }
  });
});

import { describe, expect, it } from 'vitest';
import {
  genererAtelierComplementsCe2,
  genererForgeTablesCe2,
  genererMoteurComparerCe2,
  maxForJ02Ce2Period,
  verifierDivisionEuclidienne,
  type J02Ce2Period,
} from '../src/index.js';

describe('J02 • Parcours CE2 complet (1 000 tirages reproductibles)', () => {
  const periods: J02Ce2Period[] = ['P1', 'P2', 'P3', 'P4', 'P5'];

  it('respecte les bornes BO CE2 (<= 10 000) sur 1 000 tirages des 3 ateliers', () => {
    let seenDirect = false;
    let seenInverse = false;
    let seenMental = false;
    let seenPose = false;

    for (let i = 1; i <= 1000; i++) {
      const p = periods[i % periods.length]!;
      const maxVal = maxForJ02Ce2Period(p);

      const comp = genererAtelierComplementsCe2(i, p);
      expect(comp.resultatAttendu).toBe(comp.a + comp.b);
      expect(comp.resultatAttendu).toBeLessThanOrEqual(maxVal);

      const table = genererForgeTablesCe2(i, p);
      expect(table.produit).toBe(table.a * table.b);
      if (table.sens === 'direct') {
        seenDirect = true;
        expect(table.resultatAttendu).toBe(table.produit);
      } else {
        seenInverse = true;
        expect(table.resultatAttendu).toBe(table.b);
      }

      const moteur = genererMoteurComparerCe2(i, p);
      expect(moteur.resultatExact).toBeLessThanOrEqual(10000);
      if (moteur.modeRecommande === 'calcul_mental') seenMental = true;
      if (moteur.modeRecommande === 'calcul_pose') seenPose = true;
    }

    expect(seenDirect).toBe(true);
    expect(seenInverse).toBe(true);
    expect(seenMental).toBe(true);
    expect(seenPose).toBe(true);
  });

  it('garantit la reproductibilité par graine et les garde-fous de division', () => {
    expect(genererAtelierComplementsCe2(77, 'P4')).toEqual(genererAtelierComplementsCe2(77, 'P4'));
    expect(genererForgeTablesCe2(77, 'P3')).toEqual(genererForgeTablesCe2(77, 'P3'));
    expect(genererMoteurComparerCe2(77, 'P5')).toEqual(genererMoteurComparerCe2(77, 'P5'));

    expect(verifierDivisionEuclidienne(56, 7, 8, 0).exact).toBe(true);
    expect(verifierDivisionEuclidienne(56, 0, 0, 0).erreurDetectee).toBe('division_par_zero_interdite');
  });
});

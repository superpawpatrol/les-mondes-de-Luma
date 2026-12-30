import { describe, expect, it } from 'vitest';
import {
  buildJ02Passerelle6e,
  genererAtelierComplementsCm2,
  genererForgeDecimauxCm2,
  genererMoteurControleCm2,
  verifierDivisionEuclidienne,
  type J02Cm2Period,
} from '../src/index.js';

describe('J02 • Parcours CM2 complet et passerelle 6e (1 000 tirages reproductibles)', () => {
  const periods: J02Cm2Period[] = ['P1', 'P2', 'P3', 'P4', 'P5'];

  it('respecte la précision décimale et la détection d’ordre de grandeur sur 1 000 tirages', () => {
    for (let i = 1; i <= 1000; i++) {
      const p = periods[i % periods.length]!;

      const comp = genererAtelierComplementsCm2(i, p);
      expect(Math.round((comp.a + comp.complement) * 100) / 100).toBe(comp.cibleEntiere);

      const forge = genererForgeDecimauxCm2(i, p);
      expect(forge.resultatExact).toBeGreaterThan(0);
      expect(forge.ordreDeGrandeur).toBeGreaterThan(0);

      const moteur = genererMoteurControleCm2(i, p);
      expect(moteur.automateARaison).toBe(moteur.propositionAutomate === moteur.resultatExact);
      if (!moteur.automateARaison) {
        expect(moteur.typeErreur).toBe('virgule_mal_placee');
      }
    }
  });

  it('garantit la reproductibilité par graine, la passerelle 6e horsBilan et d != 0', () => {
    expect(genererMoteurControleCm2(99, 'P4')).toEqual(genererMoteurControleCm2(99, 'P4'));

    const p6 = buildJ02Passerelle6e(602);
    expect(p6.horsBilan).toBe(true);
    expect(p6.resultatExact).toBeGreaterThan(0);
    expect(buildJ02Passerelle6e(602)).toEqual(p6);

    expect(verifierDivisionEuclidienne(350, 0, 0, 0).erreurDetectee).toBe('division_par_zero_interdite');
  });
});

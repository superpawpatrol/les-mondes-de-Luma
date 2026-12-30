import { describe, expect, it } from 'vitest';
import {
  genererAtelierComplementsCm1,
  genererForgeLotsCm1,
  genererMoteurInverseCm1,
  maxForJ02Cm1Period,
  verifierDivisionEuclidienne,
  type J02Cm1Period,
} from '../src/index.js';

describe('J02 • Parcours CM1 complet (1 000 tirages reproductibles)', () => {
  const periods: J02Cm1Period[] = ['P1', 'P2', 'P3', 'P4', 'P5'];

  it('respecte les bornes BO CM1, r < d et d != 0 sur 1 000 tirages des 3 ateliers', () => {
    for (let i = 1; i <= 1000; i++) {
      const p = periods[i % periods.length]!;
      const maxVal = maxForJ02Cm1Period(p);

      const comp = genererAtelierComplementsCm1(i, p);
      expect(comp.resultatAttendu).toBe(comp.a * comp.b);
      expect(comp.resultatAttendu).toBeLessThanOrEqual(maxVal);

      const lot = genererForgeLotsCm1(i, p);
      expect(lot.diviseur).toBeGreaterThan(0);
      expect(lot.reste).toBeGreaterThanOrEqual(0);
      expect(lot.reste).toBeLessThan(lot.diviseur);
      expect(lot.diviseur * lot.quotient + lot.reste).toBe(lot.dividende);

      const moteur = genererMoteurInverseCm1(i, p);
      const evalDiv = verifierDivisionEuclidienne(
        moteur.dividende,
        moteur.diviseur,
        moteur.quotientPropose,
        moteur.restePropose,
      );
      expect(evalDiv.exact).toBe(moteur.automateARaison);
      if (!moteur.automateARaison) {
        expect(evalDiv.erreurDetectee).toBe('reste_superieur_au_diviseur');
      }
    }
  });

  it('garantit la reproductibilité par graine et exclut la division par zéro', () => {
    expect(genererForgeLotsCm1(88, 'P3')).toEqual(genererForgeLotsCm1(88, 'P3'));
    expect(genererMoteurInverseCm1(88, 'P4')).toEqual(genererMoteurInverseCm1(88, 'P4'));
    expect(verifierDivisionEuclidienne(125, 0, 0, 0).erreurDetectee).toBe('division_par_zero_interdite');
  });
});

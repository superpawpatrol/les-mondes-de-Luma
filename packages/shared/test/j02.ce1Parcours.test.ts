import { describe, expect, it } from 'vitest';
import {
  buildJ02Ce1Mission,
  evaluerStrategieJ02,
  genererAtelierComplementsCe1,
  genererForgeOperationsCe1,
  genererMoteurVerifierCe1,
  maxForJ02Ce1Period,
  verifierDivisionEuclidienne,
  type J02Ce1Period,
} from '../src/index.js';

describe('J02 • Parcours CE1 complet (1 000 tirages reproductibles)', () => {
  const periods: J02Ce1Period[] = ['P1', 'P2', 'P3', 'P4', 'P5'];

  it('respecte les bornes BO CE1 (<= 1 000) sur 1 000 tirages des 3 ateliers', () => {
    for (let i = 1; i <= 1000; i++) {
      const p = periods[i % periods.length]!;
      const maxVal = maxForJ02Ce1Period(p);

      const comp = genererAtelierComplementsCe1(i, p);
      expect(comp.a).toBeGreaterThanOrEqual(0);
      expect(comp.b).toBeGreaterThanOrEqual(0);
      expect(comp.resultatAttendu).toBeGreaterThanOrEqual(0);
      expect(comp.resultatAttendu).toBeLessThanOrEqual(maxVal);

      const forge = genererForgeOperationsCe1(i, p);
      expect(forge.resultatAttendu).toBe(forge.a * forge.b);
      expect(forge.resultatAttendu).toBeLessThanOrEqual(1000);

      const moteur = genererMoteurVerifierCe1(i, p);
      expect(moteur.resultatExact).toBeLessThanOrEqual(1000);
      expect(moteur.automateARaison).toBe(moteur.propositionAutomate === moteur.resultatExact);
    }
  });

  it('garantit la reproductibilité par graine et couvre cas ambigu + parcours aidé/autonome', () => {
    expect(genererAtelierComplementsCe1(42, 'P3')).toEqual(genererAtelierComplementsCe1(42, 'P3'));
    expect(genererForgeOperationsCe1(42, 'P3')).toEqual(genererForgeOperationsCe1(42, 'P3'));
    expect(genererMoteurVerifierCe1(42, 'P4')).toEqual(genererMoteurVerifierCe1(42, 'P4'));

    const step38 = buildJ02Ce1Mission(202)[1]!;
    // Parcours aidé : erreur de retenue puis correction autonome par compensation
    const essai1 = evaluerStrategieJ02(step38, { valeur: 53 });
    expect(essai1.exact).toBe(false);
    expect(essai1.erreurDetectee).toBe('retenue_oubliee');

    const essai2 = evaluerStrategieJ02(step38, { expression: '40 + 23', valeur: 63 });
    expect(essai2.exact).toBe(true);
    expect(essai2.procedureObservee).toBe('compensation');

    // Contrôle division : r < d et d != 0
    expect(verifierDivisionEuclidienne(20, 0, 0, 0).erreurDetectee).toBe('division_par_zero_interdite');
    expect(verifierDivisionEuclidienne(20, 4, 4, 4).erreurDetectee).toBe('reste_superieur_au_diviseur');
  });
});

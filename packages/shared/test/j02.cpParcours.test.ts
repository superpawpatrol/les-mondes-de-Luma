import { describe, expect, it } from 'vitest';
import {
  buildJ02CpMission,
  evaluerStrategieJ02,
  genererAtelierComplementsCp,
  genererForgeGroupesCp,
  genererMoteurVerifierCp,
  maxForJ02CpPeriod,
  type J02CpPeriod,
} from '../src/index.js';

describe('J02 • Parcours CP complet (1 000 tirages reproductibles)', () => {
  const periods: J02CpPeriod[] = ['P1', 'P2', 'P3', 'P4', 'P5'];

  it('respecte les bornes BO CP (<= 100) sur 1 000 tirages des 3 ateliers', () => {
    for (let i = 1; i <= 1000; i++) {
      const p = periods[i % periods.length]!;
      const maxVal = maxForJ02CpPeriod(p);

      const comp = genererAtelierComplementsCp(i, p);
      expect(comp.resultatAttendu).toBeGreaterThanOrEqual(0);
      expect(comp.resultatAttendu).toBeLessThanOrEqual(maxVal);

      const forge = genererForgeGroupesCp(i, p);
      expect(forge.resultatAttendu).toBe(forge.a * forge.b);
      expect(forge.resultatAttendu).toBeLessThanOrEqual(100);

      const moteur = genererMoteurVerifierCp(i, p);
      expect(moteur.resultatExact).toBeLessThanOrEqual(20);
      expect(moteur.automateARaison).toBe(moteur.propositionAutomate === moteur.resultatExact);
    }
  });

  it('couvre la mission repère CP (former 10, 8 + 5 par complément, groupes égaux)', () => {
    const mission = buildJ02CpMission(101);
    expect(mission).toHaveLength(4);
    expect(buildJ02CpMission(101)).toEqual(mission);

    // 8 + 5 : erreur plausible (12) puis réussite par complément (8 + 2 + 3 = 13)
    const step85 = mission[1]!;
    const err = evaluerStrategieJ02(step85, { valeur: 12 });
    expect(err.exact).toBe(false);
    expect(err.erreurDetectee).toBe('passage_dizaine_errone');

    const ok1 = evaluerStrategieJ02(step85, { expression: '8 + 2 + 3', valeur: 13 });
    expect(ok1.exact).toBe(true);
    expect(ok1.procedureObservee).toBe('decomposition_additive');

    const ok2 = evaluerStrategieJ02(step85, { expression: '10 + 3', valeur: 13 });
    expect(ok2.exact).toBe(true);
    expect(ok2.procedureObservee).toBe('compensation');
  });
});

import { describe, expect, it } from 'vitest';
import {
  buildJ03CpMission,
  evaluerPartageCp,
  genererRubanComparaisonCp,
  genererTablePartagesCp,
  maxBiscuitsPourPeriodeCp,
  type J03CpPeriod,
} from '../src/games/j03/cpParcours.js';

describe('J03 • Parcours CP complet (Jalon 0.4 — 1 000 tirages reproductibles)', () => {
  const periods: J03CpPeriod[] = ['P1', 'P2', 'P3', 'P4', 'P5'];

  it('valide la mission repère CP (8 biscuits à 2 personnages, sans notation fractionnaire)', () => {
    const m = buildJ03CpMission();
    expect(m.totalBiscuits).toBe(8);
    expect(m.nbPersonnages).toBe(2);
    expect(m.consigne).not.toMatch(/\d+\/\d+/);
    expect(evaluerPartageCp([4, 4], 8, 2).exact).toBe(true);
    expect(evaluerPartageCp([5, 3], 8, 2)).toMatchObject({ exact: false, erreur: 'partage_inequitable' });
    expect(evaluerPartageCp([4, 3], 8, 2)).toMatchObject({ exact: false, erreur: 'total_incorrect' });
  });

  it('génère 1 000 tirages reproductibles et valides sur les ateliers CP sans notation fractionnaire', () => {
    for (let i = 0; i < 1000; i++) {
      const period = periods[i % periods.length]!;
      const p1 = genererTablePartagesCp(i + 1, period);
      const p2 = genererTablePartagesCp(i + 1, period);
      expect(p1).toEqual(p2);
      expect(p1.totalBiscuits).toBeLessThanOrEqual(maxBiscuitsPourPeriodeCp(period));
      expect(p1.totalBiscuits % p1.nbPersonnages).toBe(0);
      expect(p1.consigne).not.toMatch(/\d+\/\d+/);

      const distExacte = Array.from({ length: p1.nbPersonnages }, () => p1.partAttendueParPersonnage);
      expect(evaluerPartageCp(distExacte, p1.totalBiscuits, p1.nbPersonnages).exact).toBe(true);

      const r1 = genererRubanComparaisonCp(i + 1001, period);
      expect(r1.longueurA).toBeGreaterThanOrEqual(2);
      expect(r1.longueurB).toBeGreaterThanOrEqual(2);
    }
  });
});

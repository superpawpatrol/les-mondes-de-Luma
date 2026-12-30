import { describe, expect, it } from 'vitest';
import {
  buildCpMission,
  genererItemCpPhareEcritures,
  genererItemCpPisteGraduee,
  maxForCpPeriod,
  verifierDecompositionCp,
} from '../src/games/j01/cpParcours';

describe('J01 • Parcours CP complet (1 000 tirages et cas limites)', () => {
  it('valide 1 000 tirages reproductibles pour Le phare des écritures CP (P1 ≤ 30, P2 ≤ 59, P3–P5 ≤ 100)', () => {
    const periodes = ['P1', 'P2', 'P3_P5'] as const;
    for (let seed = 1; seed <= 1000; seed++) {
      const p = periodes[seed % periodes.length]!;
      const max = maxForCpPeriod(p);
      const a = genererItemCpPhareEcritures(seed, p);
      const b = genererItemCpPhareEcritures(seed, p);
      expect(a).toEqual(b);
      expect(a.nombre).toBeGreaterThanOrEqual(0);
      expect(a.nombre).toBeLessThanOrEqual(max);
    }
  });

  it('valide 1 000 tirages reproductibles pour La rivière graduée CP (unicité et bornes)', () => {
    const periodes = ['P1', 'P2', 'P3_P5'] as const;
    for (let seed = 1; seed <= 1000; seed++) {
      const p = periodes[seed % periodes.length]!;
      const max = maxForCpPeriod(p);
      const item = genererItemCpPisteGraduee(seed, p);
      expect(item).toEqual(genererItemCpPisteGraduee(seed, p));
      for (const n of item.nombres) {
        expect(n).toBeGreaterThanOrEqual(0);
        expect(n).toBeLessThanOrEqual(max);
      }
      if (item.variante === 'ranger') {
        expect(new Set(item.nombres).size).toBe(4);
      }
    }
  });

  it('couvre 47 en libre (3d 17u accepté) et en canonique (regroupement expliqué), ainsi que 0 et 100', () => {
    expect(verifierDecompositionCp({ coffres: 0, sacs: 3, cristaux: 17 }, 47, 'libre').valide).toBe(true);
    const canon = verifierDecompositionCp({ coffres: 0, sacs: 3, cristaux: 17 }, 47, 'canonique');
    expect(canon.valide).toBe(false);
    expect(canon.code).toBe('regroupement_requis');
    expect(verifierDecompositionCp({ coffres: 0, sacs: 0, cristaux: 0 }, 0, 'canonique').valide).toBe(true);
    expect(verifierDecompositionCp({ coffres: 1, sacs: 0, cristaux: 0 }, 100, 'canonique').valide).toBe(true);
  });

  it('génère une mission CP de 5 étapes reproductible par graine', () => {
    expect(buildCpMission(17)).toEqual(buildCpMission(17));
    expect(buildCpMission(17)).toHaveLength(5);
  });
});

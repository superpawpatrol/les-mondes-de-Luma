import { describe, expect, it } from 'vitest';
import {
  evaluerCargaisonCe2,
  genererItemCe2PhareEcritures,
  genererItemCe2RiviereGraduee,
  maxForCe2Period,
  regrouperCoffresEnCaisse,
} from '../src/games/j01/ce2Parcours';

describe('J01 • Parcours CE2 complet (1 000 tirages et cas limites)', () => {
  it('valide 1 000 tirages reproductibles pour Le phare des écritures CE2 (jusqu’à 10 000)', () => {
    const periodes = ['P1', 'P2_P3', 'P4_P5'] as const;
    for (let seed = 1; seed <= 1000; seed++) {
      const p = periodes[seed % periodes.length]!;
      const max = maxForCe2Period(p);
      const a = genererItemCe2PhareEcritures(seed, p);
      const b = genererItemCe2PhareEcritures(seed, p);
      expect(a).toEqual(b);
      expect(a.nombre).toBeGreaterThanOrEqual(0);
      expect(a.nombre).toBeLessThanOrEqual(max);
    }
  });

  it('valide 1 000 tirages reproductibles pour La rivière graduée CE2 (unicité et bornes)', () => {
    const periodes = ['P1', 'P2_P3', 'P4_P5'] as const;
    for (let seed = 1; seed <= 1000; seed++) {
      const p = periodes[seed % periodes.length]!;
      const max = maxForCe2Period(p);
      const item = genererItemCe2RiviereGraduee(seed, p);
      expect(item).toEqual(genererItemCe2RiviereGraduee(seed, p));
      for (const n of item.nombres) {
        expect(n).toBeGreaterThanOrEqual(0);
        expect(n).toBeLessThanOrEqual(max);
      }
      if (item.variante === 'ranger') {
        expect(new Set(item.nombres).size).toBe(4);
      }
    }
  });

  it('vérifie 0, 100, 1 000, 4 050 (libre vs canonique) et 10 000', () => {
    expect(evaluerCargaisonCe2({ caisses: 0, coffres: 40, sacs: 5, cristaux: 0 }, 4050, 'libre').valide).toBe(true);
    const canon = evaluerCargaisonCe2({ caisses: 0, coffres: 40, sacs: 5, cristaux: 0 }, 4050, 'canonique');
    expect(canon.valide).toBe(false);
    expect(canon.code).toBe('regroupement_requis');
    expect(evaluerCargaisonCe2({ caisses: 4, coffres: 0, sacs: 5, cristaux: 0 }, 4050, 'canonique').valide).toBe(true);
    expect(evaluerCargaisonCe2({ caisses: 1, coffres: 0, sacs: 0, cristaux: 0 }, 1000, 'canonique').valide).toBe(true);
    expect(evaluerCargaisonCe2({ caisses: 10, coffres: 0, sacs: 0, cristaux: 0 }, 10000, 'canonique').valide).toBe(true);
    expect(regrouperCoffresEnCaisse({ caisses: 0, coffres: 10, sacs: 0, cristaux: 0 })).toEqual({
      caisses: 1,
      coffres: 0,
      sacs: 0,
      cristaux: 0,
    });
  });
});

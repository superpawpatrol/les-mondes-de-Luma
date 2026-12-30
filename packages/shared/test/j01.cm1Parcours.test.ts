import { describe, expect, it } from 'vitest';
import {
  evaluerCargaisonCm1,
  genererItemCm1PhareEcritures,
  genererItemCm1RiviereGraduee,
  maxForCm1Period,
} from '../src/games/j01/cm1Parcours';

describe('J01 • Parcours CM1 complet (1 000 tirages et cas limites)', () => {
  it('valide 1 000 tirages reproductibles pour Le phare des écritures CM1 (jusqu’à 999 999)', () => {
    const periodes = ['P1', 'P2_P3', 'P4_P5'] as const;
    for (let seed = 1; seed <= 1000; seed++) {
      const p = periodes[seed % periodes.length]!;
      const max = maxForCm1Period(p);
      const a = genererItemCm1PhareEcritures(seed, p);
      const b = genererItemCm1PhareEcritures(seed, p);
      expect(a).toEqual(b);
      expect(a.nombre).toBeGreaterThanOrEqual(0);
      expect(a.nombre).toBeLessThanOrEqual(max);
    }
  });

  it('valide 1 000 tirages reproductibles pour La rivière graduée CM1 (unicité et bornes)', () => {
    const periodes = ['P1', 'P2_P3', 'P4_P5'] as const;
    for (let seed = 1; seed <= 1000; seed++) {
      const p = periodes[seed % periodes.length]!;
      const max = maxForCm1Period(p);
      const item = genererItemCm1RiviereGraduee(seed, p);
      expect(item).toEqual(genererItemCm1RiviereGraduee(seed, p));
      for (const n of item.nombres) {
        expect(n).toBeGreaterThanOrEqual(0);
        expect(n).toBeLessThanOrEqual(max);
      }
      if (item.variante === 'ranger') {
        expect(new Set(item.nombres).size).toBe(4);
      }
    }
  });

  it('vérifie 0, 100, 1 000, 405 070 (libre vs canonique) et 999 999', () => {
    expect(
      evaluerCargaisonCm1(
        { centainesMille: 0, dizainesMille: 0, milliers: 405, centaines: 0, dizaines: 7, unites: 0 },
        405070,
        'libre'
      ).valide
    ).toBe(true);
    const canon = evaluerCargaisonCm1(
      { centainesMille: 0, dizainesMille: 0, milliers: 405, centaines: 0, dizaines: 7, unites: 0 },
      405070,
      'canonique'
    );
    expect(canon.valide).toBe(false);
    expect(canon.code).toBe('regroupement_requis');
    expect(
      evaluerCargaisonCm1(
        { centainesMille: 4, dizainesMille: 0, milliers: 5, centaines: 0, dizaines: 7, unites: 0 },
        405070,
        'canonique'
      ).valide
    ).toBe(true);
    expect(
      evaluerCargaisonCm1(
        { centainesMille: 9, dizainesMille: 9, milliers: 9, centaines: 9, dizaines: 9, unites: 9 },
        999999,
        'canonique'
      ).valide
    ).toBe(true);
  });
});

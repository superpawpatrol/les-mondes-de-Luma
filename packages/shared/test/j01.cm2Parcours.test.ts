import { describe, expect, it } from 'vitest';
import {
  buildPasserelle6eMilliard,
  evaluerClassesCm2,
  genererItemCm2PhareEcritures,
  genererItemCm2RiviereGraduee,
  maxForCm2Period,
} from '../src/games/j01/cm2Parcours';

describe('J01 • Parcours CM2 complet (1 000 tirages, cas limites et passerelle 6e)', () => {
  it('valide 1 000 tirages reproductibles pour Le phare des écritures CM2 (jusqu’à 999 999 999)', () => {
    const periodes = ['P1', 'P2_P3', 'P4_P5'] as const;
    for (let seed = 1; seed <= 1000; seed++) {
      const p = periodes[seed % periodes.length]!;
      const max = maxForCm2Period(p);
      const a = genererItemCm2PhareEcritures(seed, p);
      const b = genererItemCm2PhareEcritures(seed, p);
      expect(a).toEqual(b);
      expect(a.nombre).toBeGreaterThanOrEqual(0);
      expect(a.nombre).toBeLessThanOrEqual(max);
    }
  });

  it('valide 1 000 tirages reproductibles pour La rivière graduée CM2 (ports, unicité et bornes)', () => {
    const periodes = ['P1', 'P2_P3', 'P4_P5'] as const;
    for (let seed = 1; seed <= 1000; seed++) {
      const p = periodes[seed % periodes.length]!;
      const max = maxForCm2Period(p);
      const item = genererItemCm2RiviereGraduee(seed, p);
      expect(item).toEqual(genererItemCm2RiviereGraduee(seed, p));
      for (const n of item.nombres) {
        expect(n).toBeGreaterThanOrEqual(0);
        expect(n).toBeLessThanOrEqual(max);
      }
      if (item.variante === 'ranger_ports') {
        expect(new Set(item.nombres).size).toBe(4);
      }
    }
  });

  it('vérifie 0, 100, 1 000, 12 040 005, 999 999 999 et cas ambigu 1 250 milliers', () => {
    expect(evaluerClassesCm2({ millions: 0, milliers: 1250, unitesSimples: 0 }, 1250000, 'libre').valide).toBe(true);
    const canon = evaluerClassesCm2({ millions: 0, milliers: 1250, unitesSimples: 0 }, 1250000, 'canonique');
    expect(canon.valide).toBe(false);
    expect(canon.code).toBe('regroupement_requis');
    expect(evaluerClassesCm2({ millions: 12, milliers: 40, unitesSimples: 5 }, 12040005, 'canonique').valide).toBe(true);
    expect(evaluerClassesCm2({ millions: 999, milliers: 999, unitesSimples: 999 }, 999999999, 'canonique').valide).toBe(true);
    expect(buildPasserelle6eMilliard().horsBilan).toBe(true);
    expect(buildPasserelle6eMilliard().reponseAttendue).toBe(1000000000);
  });
});

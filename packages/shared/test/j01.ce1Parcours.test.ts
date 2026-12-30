import { describe, expect, it } from 'vitest';
import {
  genererItemPhareEcritures,
  genererItemRiviereGraduee,
  maxForPeriod,
  nombreEnLettresFr,
  verifierDecompositionCe1,
} from '../src/games/j01/ce1Parcours';

describe('J01 • Parcours CE1 complet (1 000 tirages et cas limites)', () => {
  it('valide 1 000 tirages reproductibles pour Le phare des écritures (bornes et périodes)', () => {
    const periodes = ['P1', 'P2_P3', 'P4_P5'] as const;
    for (let seed = 1; seed <= 1000; seed++) {
      const p = periodes[seed % periodes.length];
      const max = maxForPeriod(p);
      const a = genererItemPhareEcritures(seed, p);
      const b = genererItemPhareEcritures(seed, p);
      expect(a).toEqual(b);
      expect(a.nombre).toBeGreaterThanOrEqual(0);
      expect(a.nombre).toBeLessThanOrEqual(max);
      expect(a.reponseAttendue).toBeGreaterThanOrEqual(0);
    }
  });

  it('valide 1 000 tirages reproductibles pour La rivière graduée (unicité et bornes)', () => {
    const periodes = ['P1', 'P2_P3', 'P4_P5'] as const;
    for (let seed = 1; seed <= 1000; seed++) {
      const p = periodes[seed % periodes.length];
      const max = maxForPeriod(p);
      const item = genererItemRiviereGraduee(seed, p);
      expect(item).toEqual(genererItemRiviereGraduee(seed, p));
      for (const n of item.nombres) {
        expect(n).toBeGreaterThanOrEqual(0);
        expect(n).toBeLessThanOrEqual(max);
      }
      if (item.variante === 'ranger') {
        expect(new Set(item.nombres).size).toBe(4);
      }
      if (item.variante === 'graduer' && item.cible !== undefined) {
        expect(item.cible).toBeGreaterThanOrEqual(item.debut!);
        expect(item.cible).toBeLessThanOrEqual(item.fin!);
      }
    }
  });

  it('vérifie les écritures lettrées critiques (0, 100, 243, 304, 1 000)', () => {
    expect(nombreEnLettresFr(0)).toBe('zéro');
    expect(nombreEnLettresFr(100)).toBe('cent');
    expect(nombreEnLettresFr(243)).toBe('deux-cent-quarante-trois');
    expect(nombreEnLettresFr(304)).toBe('trois-cent-quatre');
    expect(nombreEnLettresFr(1000)).toBe('mille');
  });

  it('couvre le cas ambigu 24d 3u (libre accepté, canonique expliqué)', () => {
    expect(verifierDecompositionCe1({ coffres: 0, sacs: 24, cristaux: 3 }, 243, 'libre').valide).toBe(true);
    const canon = verifierDecompositionCe1({ coffres: 0, sacs: 24, cristaux: 3 }, 243, 'canonique');
    expect(canon.valide).toBe(false);
    expect(canon.code).toBe('regroupement_requis');
  });
});

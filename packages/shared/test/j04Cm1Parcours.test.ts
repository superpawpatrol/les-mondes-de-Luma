import { describe, expect, it } from 'vitest';
import {
  PATRONS_CUBE_VALIDES,
  creerParcoursCompletJ04Cm1,
  evaluerDefiJ04Cm1,
  genererDefiJ04Cm1,
  type AtelierJ04Cm1,
  type DroiteVecteur,
} from '../src/games/j04/cm1Parcours.js';

describe('J04 • Parcours CM1 complet (Jalon 0.6 — 1 000 tirages reproductibles)', () => {
  it('produit 1 000 tirages reproductibles, bornés et solvables sur les 3 ateliers CM1', () => {
    const ateliers: AtelierJ04Cm1[] = [
      'le-plan-perdu',
      'les-miroirs-du-palais',
      'le-chantier-sur-papier',
    ];

    for (let i = 1; i <= 1000; i++) {
      const atelier = ateliers[i % ateliers.length]!;
      const d1 = genererDefiJ04Cm1(atelier, i);
      const d2 = genererDefiJ04Cm1(atelier, i);
      expect(d1).toEqual(d2);
      expect(d1.competenceId).toBe('MA-CM1-GEO-01');

      if (d1.atelier === 'le-plan-perdu' && d1.droiteReference && d1.pointPassage) {
        const ref = d1.droiteReference;
        const sol: DroiteVecteur =
          d1.relationAttendue === 'paralleles'
            ? { point: d1.pointPassage, dx: ref.dx, dy: ref.dy }
            : { point: d1.pointPassage, dx: -ref.dy, dy: ref.dx };
        const res = evaluerDefiJ04Cm1(d1, sol);
        expect(res.valide).toBe(true);
        expect(res.maniementInstrumentsPapierValide).toBe(false);
      } else if (d1.atelier === 'les-miroirs-du-palais') {
        const res = evaluerDefiJ04Cm1(d1, d1.solutionsPointsValides![0]!);
        expect(res.valide).toBe(true);
        expect(res.maniementInstrumentsPapierValide).toBe(false);
      } else {
        for (const patron of PATRONS_CUBE_VALIDES) {
          const res = evaluerDefiJ04Cm1(d1, patron);
          expect(res.valide).toBe(true);
          expect(res.maniementInstrumentsPapierValide).toBe(false);
        }
      }
    }
  });

  it('couvre une mission guidée, une pratique et une situation de transfert (5 défis)', () => {
    const parcours = creerParcoursCompletJ04Cm1(2026);
    expect(parcours).toHaveLength(5);
    expect(parcours[0]!.phase).toBe('exemple_guide');
    expect(parcours.some((d) => d.phase === 'pratique')).toBe(true);
    expect(parcours.some((d) => d.phase === 'transfert')).toBe(true);
  });

  it('rejette un patron chevauchant avec le diagnostic faces_superposees', () => {
    const defi = genererDefiJ04Cm1('le-chantier-sur-papier', 5);
    const err = evaluerDefiJ04Cm1(defi, 'cube-invalide-U-superpose');
    expect(err.valide).toBe(false);
    expect(err.codeDiagnostic).toBe('faces_superposees');
  });
});

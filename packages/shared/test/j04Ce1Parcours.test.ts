import { describe, expect, it } from 'vitest';
import {
  creerParcoursCompletJ04Ce1,
  evaluerDefiJ04Ce1,
  genererDefiJ04Ce1,
  type AtelierJ04Ce1,
} from '../src/games/j04/ce1Parcours.js';

describe('J04 • Parcours CE1 complet (Jalon 0.3 — 1 000 tirages reproductibles)', () => {
  it('produit 1 000 tirages reproductibles, bornés et toujours solvables sur les 3 ateliers', () => {
    const ateliers: AtelierJ04Ce1[] = [
      'le-plan-perdu',
      'les-miroirs-du-palais',
      'le-chantier-sur-papier',
    ];

    for (let i = 1; i <= 1000; i++) {
      const atelier = ateliers[i % ateliers.length]!;
      const d1 = genererDefiJ04Ce1(atelier, i);
      const d2 = genererDefiJ04Ce1(atelier, i);
      expect(d1).toEqual(d2);
      expect(d1.competenceId).toBe('MA-CE1-GEO-01');
      expect(d1.solutionsValides.length).toBeGreaterThanOrEqual(1);

      for (const sol of d1.solutionsValides) {
        const res = evaluerDefiJ04Ce1(d1, sol);
        expect(res.valide).toBe(true);
        expect(res.ecranValide).toBe(true);
        expect(res.maniementInstrumentsPapierValide).toBe(false);
      }
    }
  });

  it('couvre une mission guidée, une pratique et une situation de transfert (5 défis)', () => {
    const parcours = creerParcoursCompletJ04Ce1(2026);
    expect(parcours).toHaveLength(5);
    expect(parcours[0]!.phase).toBe('exemple_guide');
    expect(parcours.some((d) => d.phase === 'pratique')).toBe(true);
    expect(parcours.some((d) => d.phase === 'transfert')).toBe(true);
  });

  it('gère un cas ambigu (deux constructions valides pour un angle droit tourné à 45°)', () => {
    // Cherche un tirage angle droit tourné
    let defiAngle = genererDefiJ04Ce1('les-miroirs-du-palais', 1);
    for (let s = 1; s < 50; s++) {
      const cand = genererDefiJ04Ce1('les-miroirs-du-palais', s);
      if (cand.orientationDegres === 45) {
        defiAngle = cand;
        break;
      }
    }
    expect(defiAngle.orientationDegres).toBe(45);
    expect(defiAngle.solutionsValides.length).toBe(2);
    expect(evaluerDefiJ04Ce1(defiAngle, defiAngle.solutionsValides[0]!).valide).toBe(true);
    expect(evaluerDefiJ04Ce1(defiAngle, defiAngle.solutionsValides[1]!).valide).toBe(true);
  });
});

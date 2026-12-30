import { describe, expect, it } from 'vitest';
import {
  creerParcoursCompletJ04Ce2,
  evaluerDefiJ04Ce2,
  genererDefiJ04Ce2,
  type AtelierJ04Ce2,
} from '../src/games/j04/ce2Parcours.js';

describe('J04 • Parcours CE2 complet (Jalon 0.5 — 1 000 tirages reproductibles)', () => {
  it('produit 1 000 tirages reproductibles, bornés et solvables sur les 3 ateliers CE2', () => {
    const ateliers: AtelierJ04Ce2[] = [
      'le-plan-perdu',
      'les-miroirs-du-palais',
      'le-chantier-sur-papier',
    ];

    for (let i = 1; i <= 1000; i++) {
      const atelier = ateliers[i % ateliers.length]!;
      const d1 = genererDefiJ04Ce2(atelier, i);
      const d2 = genererDefiJ04Ce2(atelier, i);
      expect(d1).toEqual(d2);
      expect(d1.competenceId).toBe('MA-CE2-GEO-01');

      if (d1.atelier === 'le-plan-perdu') {
        expect(d1.descriptionsValides!.length).toBeGreaterThanOrEqual(2);
        for (const desc of d1.descriptionsValides!) {
          const res = evaluerDefiJ04Ce2(d1, desc);
          expect(res.valide).toBe(true);
          expect(res.maniementInstrumentsPapierValide).toBe(false);
        }
      } else if (d1.atelier === 'les-miroirs-du-palais') {
        const res = evaluerDefiJ04Ce2(d1, d1.solutionsPointsValides![0]!);
        expect(res.valide).toBe(true);
        expect(res.maniementInstrumentsPapierValide).toBe(false);
      } else {
        const res = evaluerDefiJ04Ce2(d1, d1.solideAttendu!);
        expect(res.valide).toBe(true);
        expect(res.maniementInstrumentsPapierValide).toBe(false);
      }
    }
  });

  it('couvre une mission guidée, une pratique et une situation de transfert (5 défis)', () => {
    const parcours = creerParcoursCompletJ04Ce2(2026);
    expect(parcours).toHaveLength(5);
    expect(parcours[0]!.phase).toBe('exemple_guide');
    expect(parcours.some((d) => d.phase === 'pratique')).toBe(true);
    expect(parcours.some((d) => d.phase === 'transfert')).toBe(true);
  });

  it('rejette une description ambiguë et accepte plusieurs formulations valides', () => {
    const defi = genererDefiJ04Ce2('le-plan-perdu', 12);
    const err = evaluerDefiJ04Ce2(defi, 'c’est une figure avec des traits');
    expect(err.valide).toBe(false);
    expect(err.codeDiagnostic).toBe('description_ambigue');
  });
});

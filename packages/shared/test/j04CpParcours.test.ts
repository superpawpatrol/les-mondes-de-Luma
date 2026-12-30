import { describe, expect, it } from 'vitest';
import {
  creerParcoursCompletJ04Cp,
  evaluerDefiJ04Cp,
  genererDefiJ04Cp,
  type AtelierJ04Cp,
} from '../src/games/j04/cpParcours.js';

describe('J04 • Parcours CP complet (Jalon 0.4 — 1 000 tirages reproductibles)', () => {
  it('produit 1 000 tirages reproductibles, bornés et solvables sur les 3 ateliers CP', () => {
    const ateliers: AtelierJ04Cp[] = [
      'le-plan-perdu',
      'les-miroirs-du-palais',
      'le-chantier-sur-papier',
    ];

    for (let i = 1; i <= 1000; i++) {
      const atelier = ateliers[i % ateliers.length]!;
      const d1 = genererDefiJ04Cp(atelier, i);
      const d2 = genererDefiJ04Cp(atelier, i);
      expect(d1).toEqual(d2);
      expect(d1.competenceId).toBe('MA-CP-GEO-01');

      const bonneReponse =
        d1.atelier === 'le-plan-perdu'
          ? d1.arriveeAttendue!
          : d1.atelier === 'les-miroirs-du-palais'
            ? d1.formeAttendue!
            : d1.solideAttendu!;

      const res = evaluerDefiJ04Cp(d1, bonneReponse);
      expect(res.valide).toBe(true);
      expect(res.ecranValide).toBe(true);
      expect(res.maniementInstrumentsPapierValide).toBe(false);
    }
  });

  it('couvre une mission guidée, une pratique et une situation de transfert (5 défis)', () => {
    const parcours = creerParcoursCompletJ04Cp(2026);
    expect(parcours).toHaveLength(5);
    expect(parcours[0]!.phase).toBe('exemple_guide');
    expect(parcours.some((d) => d.phase === 'pratique')).toBe(true);
    expect(parcours.some((d) => d.phase === 'transfert')).toBe(true);
  });

  it('diagnostique le rejet d’un carré tourné à 45°', () => {
    let defiCarre = genererDefiJ04Cp('les-miroirs-du-palais', 1);
    for (let s = 1; s < 100; s++) {
      const cand = genererDefiJ04Cp('les-miroirs-du-palais', s);
      if (cand.formeAttendue === 'carre' && (cand.orientationDegres ?? 0) > 0) {
        defiCarre = cand;
        break;
      }
    }
    expect(defiCarre.formeAttendue).toBe('carre');
    const err = evaluerDefiJ04Cp(defiCarre, 'triangle');
    expect(err.valide).toBe(false);
    expect(err.codeDiagnostic).toBe('rejet_carre_tourne');
  });
});

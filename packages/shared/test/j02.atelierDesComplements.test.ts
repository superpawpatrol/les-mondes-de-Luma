import { describe, expect, it } from 'vitest';
import {
  buildJ02Ce1Mission,
  evaluerStrategieJ02,
  verifierDivisionEuclidienne,
} from '../src/games/j02/atelierDesComplements.js';

describe('J02 • L’atelier des compléments (CE1)', () => {
  it('reproduit la même mission à partir de la même graine', () => {
    const m1 = buildJ02Ce1Mission(202);
    const m2 = buildJ02Ce1Mission(202);
    expect(m1).toEqual(m2);
    expect(m1).toHaveLength(5);
  });

  it('accepte 38 + 20 + 5 et 40 + 23 en distinguant exactitude et procédure observée', () => {
    const step = buildJ02Ce1Mission(202)[1]!;
    const r1 = evaluerStrategieJ02(step, { expression: '38 + 20 + 5', valeur: 63 });
    expect(r1.exact).toBe(true);
    expect(r1.procedureObservee).toBe('decomposition_additive');

    const r2 = evaluerStrategieJ02(step, { expression: '40 + 23', valeur: 63 });
    expect(r2.exact).toBe(true);
    expect(r2.procedureObservee).toBe('compensation');
  });

  it('détecte une retenue oubliée sur 38 + 25 = 53', () => {
    const step = buildJ02Ce1Mission(202)[1]!;
    const r = evaluerStrategieJ02(step, { valeur: 53, procedureChoisie: 'calcul_pose_papier' });
    expect(r.exact).toBe(false);
    expect(r.erreurDetectee).toBe('retenue_oubliee');
    expect(r.procedureObservee).toBe('calcul_pose_papier');
  });

  it('détecte une soustraction inversée sur 42 - 17 = 35 et valide 25', () => {
    const step = buildJ02Ce1Mission(202)[2]!;
    const err = evaluerStrategieJ02(step, { valeur: 35 });
    expect(err.exact).toBe(false);
    expect(err.erreurDetectee).toBe('soustraction_inversee');

    const ok = evaluerStrategieJ02(step, { expression: '42 - 10 - 7', valeur: 25 });
    expect(ok.exact).toBe(true);
    expect(ok.procedureObservee).toBe('retrait_etapes');
  });

  it('valide 4 rangées de 5 (20), rejette reste >= diviseur et exclut la division par zéro', () => {
    const mulStep = buildJ02Ce1Mission(202)[3]!;
    expect(evaluerStrategieJ02(mulStep, { valeur: 20 }).exact).toBe(true);

    const divZero = verifierDivisionEuclidienne(20, 0, 0, 0);
    expect(divZero.exact).toBe(false);
    expect(divZero.erreurDetectee).toBe('division_par_zero_interdite');

    const resteTropGrand = verifierDivisionEuclidienne(20, 4, 4, 4);
    expect(resteTropGrand.exact).toBe(false);
    expect(resteTropGrand.erreurDetectee).toBe('reste_superieur_au_diviseur');

    const divOk = verifierDivisionEuclidienne(20, 4, 5, 0);
    expect(divOk.exact).toBe(true);
  });
});

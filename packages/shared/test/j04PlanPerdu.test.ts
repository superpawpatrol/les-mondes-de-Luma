import { describe, expect, it } from 'vitest';
import {
  creerMissionCe1PlanPerdu,
  estAngleDroit,
  evaluerReponsePlanPerdu,
  symetriqueAxeVertical,
} from '../src/games/j04/planPerdu.js';

describe('J04 • Le plan perdu (CE1 — Jalon 0.2)', () => {
  it('génère une mission CE1 reproductible par graine avec 3 phases (démo, action, transfert)', () => {
    const m1 = creerMissionCe1PlanPerdu(42);
    const m2 = creerMissionCe1PlanPerdu(42);
    expect(m1).toEqual(m2);
    expect(m1.map((d) => d.phase)).toEqual(['demonstration', 'action', 'transfert']);
  });

  it('valide un angle droit dans une orientation inhabituelle (45°) et accepte plusieurs constructions valides', () => {
    const [, defiAngle] = creerMissionCe1PlanPerdu(10);
    expect(defiAngle.orientationDegres).toBe(45);
    expect(defiAngle.solutionsValides.length).toBeGreaterThanOrEqual(2);

    const [sol1, sol2] = defiAngle.solutionsValides;
    const r1 = evaluerReponsePlanPerdu(defiAngle, sol1);
    const r2 = evaluerReponsePlanPerdu(defiAngle, sol2);

    expect(r1.valide).toBe(true);
    expect(r2.valide).toBe(true);
    // Une réussite à l'écran ne valide jamais le maniement physique des instruments
    expect(r1.maniementInstrumentsPapierValide).toBe(false);
    expect(r2.maniementInstrumentsPapierValide).toBe(false);

    expect(estAngleDroit({ x: 1, y: 2 }, { x: 3, y: 2 }, { x: 3, y: 4 })).toBe(true);
  });

  it('détecte la confusion translation vs symétrie par pliage et fournit un indice ciblé', () => {
    const [, , defiSym] = creerMissionCe1PlanPerdu(7);
    const mauvaiseTranslation = defiSym.modelePoints.map((p) => ({ x: p.x + 3, y: p.y }));
    const resErreur = evaluerReponsePlanPerdu(defiSym, mauvaiseTranslation);

    expect(resErreur.valide).toBe(false);
    expect(resErreur.codeDiagnostic).toBe('confusion_translation_symetrie');

    const bonneSym = defiSym.modelePoints.map((p) => symetriqueAxeVertical(p, 3));
    const resOk = evaluerReponsePlanPerdu(defiSym, bonneSym);
    expect(resOk.valide).toBe(true);
    expect(resOk.maniementInstrumentsPapierValide).toBe(false);
  });
});

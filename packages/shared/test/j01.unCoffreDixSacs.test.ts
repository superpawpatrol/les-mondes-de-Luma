import { describe, expect, it } from 'vitest';
import {
  buildCe1Mission,
  casserCoffreEnSacs,
  evaluerCargaison,
  regrouperCristauxEnSac,
  regrouperSacsEnCoffre,
} from '../src/games/j01/unCoffreDixSacs';

describe('J01 — Un coffre, dix sacs (moteur pur CE1)', () => {
  it('accepte 24 dizaines et 3 unités pour 243 en décomposition libre', () => {
    const res = evaluerCargaison({ coffres: 0, sacs: 24, cristaux: 3 }, 243, 'libre');
    expect(res.valide).toBe(true);
    expect(res.code).toBe('ok_libre');
  });

  it('explique le regroupement pour 24 dizaines et 3 unités en écriture canonique', () => {
    const res = evaluerCargaison({ coffres: 0, sacs: 24, cristaux: 3 }, 243, 'canonique');
    expect(res.valide).toBe(false);
    expect(res.code).toBe('regroupement_requis');
    expect(res.message).toContain('20 sacs');
  });

  it('vérifie 0, 100, 1 000 et les zéros intercalés (304)', () => {
    expect(evaluerCargaison({ coffres: 0, sacs: 0, cristaux: 0 }, 0, 'canonique').valide).toBe(true);
    expect(evaluerCargaison({ coffres: 1, sacs: 0, cristaux: 0 }, 100, 'canonique').valide).toBe(true);
    expect(evaluerCargaison({ coffres: 10, sacs: 0, cristaux: 0 }, 1000, 'canonique').valide).toBe(true);
    expect(evaluerCargaison({ coffres: 3, sacs: 0, cristaux: 4 }, 304, 'canonique').valide).toBe(true);
    const err34 = evaluerCargaison({ coffres: 0, sacs: 3, cristaux: 4 }, 304, 'canonique');
    expect(err34.valide).toBe(false);
    expect(err34.indice).toContain('zéro intercalé');
  });

  it('effectue les échanges par 10 dans les deux sens', () => {
    expect(regrouperCristauxEnSac({ coffres: 0, sacs: 0, cristaux: 10 })).toEqual({
      coffres: 0,
      sacs: 1,
      cristaux: 0,
    });
    expect(regrouperSacsEnCoffre({ coffres: 0, sacs: 10, cristaux: 0 })).toEqual({
      coffres: 1,
      sacs: 0,
      cristaux: 0,
    });
    expect(casserCoffreEnSacs({ coffres: 1, sacs: 0, cristaux: 0 })).toEqual({
      coffres: 0,
      sacs: 10,
      cristaux: 0,
    });
  });

  it('génère une mission CE1 reproductible par graine', () => {
    const m1 = buildCe1Mission(42);
    const m2 = buildCe1Mission(42);
    expect(m1).toEqual(m2);
    expect(m1).toHaveLength(5);
  });
});

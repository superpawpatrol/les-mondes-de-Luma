import { describe, expect, it } from 'vitest';
import { executerPasserelleJ03, J03_PASSERELLES } from '../src/games/j03/passerelles.js';
import type { EtatBilanClasse } from '../src/games/j01/passerelles.js';

describe('J03 • Les cinq passerelles facultatives (Jalon 0.8)', () => {
  it('couvre les 5 transitions CP->CE1 jusqu’à CM2->6e et préserve strictement le bilan courant', () => {
    expect(J03_PASSERELLES).toHaveLength(5);

    for (const p of J03_PASSERELLES) {
      const bilanInitial: EtatBilanClasse = {
        classe: p.depart,
        reussitesAutonomes: 3,
        reussitesAidees: 1,
        correctionsMontrees: 0,
      };
      const snapshot = { ...bilanInitial };

      const ok = executerPasserelleJ03(p, p.reponseAttendue, bilanInitial);
      expect(ok.resultat.exact).toBe(true);
      expect(ok.resultat.horsBilan).toBe(true);
      expect(ok.resultat.bilanClasseInchange).toBe(true);
      expect(ok.bilanApres).toEqual(snapshot);
      expect(bilanInitial).toEqual(snapshot);

      const ko = executerPasserelleJ03(p, '99/100', bilanInitial);
      expect(ko.resultat.exact).toBe(false);
      expect(ko.bilanApres).toEqual(snapshot);
    }
  });
});

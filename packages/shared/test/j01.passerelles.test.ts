import { describe, expect, it } from 'vitest';
import { executerPasserelle, J01_PASSERELLES, type EtatBilanClasse } from '../src/games/j01/passerelles';

describe('J01 • Cinq passerelles facultatives (CP→CE1 jusqu’à CM2→6e)', () => {
  it('définit exactement 5 passerelles toutes marquées horsBilan: true', () => {
    expect(J01_PASSERELLES).toHaveLength(5);
    for (const p of J01_PASSERELLES) {
      expect(p.horsBilan).toBe(true);
    }
  });

  it('teste chaque sortie et prouve que le niveau courant et le bilan de classe ne changent pas', () => {
    for (const p of J01_PASSERELLES) {
      const etat: EtatBilanClasse = {
        niveauCourant: p.de,
        scoresClasse: { [p.de]: 80 },
      };
      const snapshot = structuredClone(etat);

      const ok = executerPasserelle(etat, p.id, p.essaiInedit.reponseAttendue);
      expect(ok.reussi).toBe(true);
      expect(ok.horsBilan).toBe(true);
      expect(ok.niveauCourantInchange).toBe(p.de);
      expect(ok.retourLibreAutorise).toBe(true);
      expect(etat).toEqual(snapshot);

      const ko = executerPasserelle(etat, p.id, -1);
      expect(ko.reussi).toBe(false);
      expect(ko.horsBilan).toBe(true);
      expect(etat).toEqual(snapshot);
    }
  });
});

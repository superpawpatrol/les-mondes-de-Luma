import { describe, expect, it } from 'vitest';
import {
  J02_PASSERELLES,
  executerPasserelleJ02,
  type EtatBilanClasse,
} from '../src/index.js';

describe('J02 • Les cinq passerelles facultatives (CP→CE1 à CM2→6e)', () => {
  it('expose exactement 5 passerelles horsBilan couvrant CP→CE1 jusqu’à CM2→6e', () => {
    expect(J02_PASSERELLES).toHaveLength(5);
    expect(J02_PASSERELLES.map((p) => `${p.depart}->${p.arrivee}`)).toEqual([
      'CP->CE1',
      'CE1->CE2',
      'CE2->CM1',
      'CM1->CM2',
      'CM2->6e',
    ]);
    for (const p of J02_PASSERELLES) {
      expect(p.horsBilan).toBe(true);
      expect(p.retourLibreClasse).toBe(p.depart);
    }
  });

  it('prouve que le niveau courant et le bilan de classe ne changent jamais après une passerelle', () => {
    for (const spec of J02_PASSERELLES) {
      const bilanInitial: EtatBilanClasse = {
        classe: spec.depart,
        reussitesAutonomes: 4,
        reussitesAidees: 1,
        correctionsMontrees: 0,
      };
      const snapshot = { ...bilanInitial };

      const resOk = executerPasserelleJ02(spec.id, spec.reponseAttendue, bilanInitial);
      expect(resOk.horsBilan).toBe(true);
      expect(resOk.reussi).toBe(true);
      expect(resOk.retourVers).toBe(spec.depart);
      expect(resOk.bilanClasseInchange).toEqual(snapshot);
      expect(bilanInitial).toEqual(snapshot);

      const resErr = executerPasserelleJ02(spec.id, -1, bilanInitial);
      expect(resErr.horsBilan).toBe(true);
      expect(resErr.reussi).toBe(false);
      expect(resErr.bilanClasseInchange).toEqual(snapshot);
      expect(bilanInitial).toEqual(snapshot);
    }
  });
});

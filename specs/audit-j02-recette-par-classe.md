# Audit et recette par classe — J02 • Le Royaume des Calculs (Jalon 0.9)

Date : 2026-12-30  
Dépôt : `superpawpatrol/les-mondes-de-Luma` (branche `main`)  
Moteur graphique : `phaser@4.3.0` (verrouillé dans `packages/client/package.json`, sans CDN)

## 1. Vérification prioritaire de la règle spécifique J02
| Règle spécifique | Implémentation | Preuve automatisée | État |
| :--- | :--- | :--- | :--- |
| Accepter `38 + 20 + 5` et `40 + 23` | `evaluerStrategieJ02` (`atelierDesComplements.ts`) | `j02.atelierDesComplements.test.ts` | `code_publie_validation_locale_requise` |
| Vérifier retenues et passages de dizaines | `genererAtelierComplementsCp/Ce1/Ce2` | `j02.cp/ce1/ce2Parcours.test.ts` (1 000 tirages) | `code_publie_validation_locale_requise` |
| Reste `< diviseur` et division par `0` exclue | `verifierDivisionEuclidienne` (`atelierDesComplements.ts`, `cm1Parcours.ts`) | `j02.atelierDesComplements.test.ts`, `j02.cm1Parcours.test.ts` | `code_publie_validation_locale_requise` |
| Distinguer `exact` et `procedureObservee` | `J02Evaluation` (`atelierDesComplements.ts`) | `j02.atelierDesComplements.test.ts` | `code_publie_validation_locale_requise` |

## 2. Recette par classe et par objectif (CP à 6e)
| Identifiant | Classe | Source officielle (2026-2027) | Chemin dans le jeu | Test & Fiche | Modalité de preuve | État |
| :--- | :---: | :--- | :--- | :--- | :--- | :--- |
| `MA-CP-02` | CP | BO n° 41 du 31/10/2024 (`eduscol/4347`) | `packages/shared/src/games/j02/cpParcours.ts` | `j02.cpParcours.test.ts` (1 000 tirages) + `docs/fiches/j02-cp-complements-et-groupes.md` | Vitest + observation adulte sur papier | `code_publie_validation_locale_requise` |
| `MA-CE1-02` | CE1 | BO n° 41 du 31/10/2024 (`eduscol/4347`) | `atelierDesComplements.ts`, `ce1Parcours.ts`, `J02AtelierComplementsScene.ts` | `j02.atelierDesComplements.test.ts`, `j02.ce1Parcours.test.ts` (1 000 tirages), `j02.ce1.spec.ts` + `docs/fiches/j02-ce1-strategies-et-pose.md` | Vitest + Playwright + observation adulte | `code_publie_validation_locale_requise` |
| `MA-CE2-02` | CE2 | BO n° 41 du 31/10/2024 (`eduscol/4347`) | `packages/shared/src/games/j02/ce2Parcours.ts` | `j02.ce2Parcours.test.ts` (1 000 tirages) + `docs/fiches/j02-ce2-tables-et-estimation.md` | Vitest + observation adulte | `code_publie_validation_locale_requise` |
| `MA-CM1-02` | CM1 | BO n° 16 du 17/04/2025 (`eduscol/4356`) | `packages/shared/src/games/j02/cm1Parcours.ts` | `j02.cm1Parcours.test.ts` (1 000 tirages) + `docs/fiches/j02-cm1-lots-et-division.md` | Vitest + observation adulte | `code_publie_validation_locale_requise` |
| `MA-CM2-02` | CM2 | BO n° 16 du 17/04/2025 (`eduscol/4356`, NOUVEAU 2026-2027) | `packages/shared/src/games/j02/cm2Parcours.ts` | `j02.cm2Parcours.test.ts` (1 000 tirages) + `docs/fiches/j02-cm2-decimaux-et-odg.md` | Vitest + observation adulte | `code_publie_validation_locale_requise` |
| `PAS-*-MA-CAL` | CP→CE1 à CM2→6e | BO n° 41 (2024) & BO n° 16 (2025) | `packages/shared/src/games/j02/passerelles.ts` | `j02.passerelles.test.ts` | Vitest (immutabilité bilan courant, `horsBilan: true`) | `code_publie_validation_locale_requise` |

## 3. Contrôles transversaux (accessibilité, reprise, hors ligne)
- **Accessibilité** : police locale ≥ 20 px, interligne 1,5, mode calme, navigation clavier/tactile, alternative au glisser-déposer (hérités du socle `accessibility.ts` et du DOM accessible).
- **Reprise et vie privée** : SQLite local anonyme, aucune télémétrie, aucun appel réseau externe ni CDN.
- **Défaut corrigé en cours de développement** : borne CE1 P1 dépassant 100 corrigée dans le commit `4fd12aeaa35f57f81ef93837c8cd77151a123e6a`.

## 4. Limites et besoins de validation humaine
- **Exécution locale requise** : lancer `npm test`, `npm run build` et Playwright (`npx playwright test`) sur **Windows** et **Debian 13** pour passer les statuts à `valide`.
- **Annexes PDF P1–P5** : les repères fins par période des BO n° 41 (2024) et n° 16 (2025) nécessitent une relecture humaine des annexes PDF officielles (`a_verifier_annexe`).
- **Validation humaine des productions papier** : les ateliers de calcul posé sur papier (`docs/fiches/j02-*.md`) reposent exclusivement sur les critères observables adultes, sans validation automatique.

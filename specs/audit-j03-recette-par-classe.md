# Audit et recette par classe — J03 • La Pâtisserie des Fractions (Jalon 0.9)

## 1. Synthèse de l’audit
- **Périmètre audité** : CP, CE1, CE2, CM1, CM2 et les 5 passerelles facultatives « En route vers… » (`CP → CE1` jusqu’à `CM2 → 6e`).
- **Socle technique vérifié** : `phaser@4.3.0` (verrouillé sans CDN), TypeScript strict, Vite, DOM accessible, Fastify/Zod/SQLite, zéro télémétrie, hors ligne après installation.
- **Règle spécifique prioritaire auditée** :
  1. **Refus des parts inégales** : `sontPartsEgales()` et `evaluerTablePartagesCe1()` rejettent systématiquement 3 morceaux sur 4 de tailles inégales (`[15, 25, 25, 35]` ou `[40, 60, 60, 80]`) avec l’erreur `parts_inegales`.
  2. **Même unité de référence** : `uniteRef` vérifié dans `evaluerTablePartagesCe1()` (`unite_reference_differente`) et conservé sur toutes les superpositions de bandes CE2/CM1/CM2.
  3. **Arithmétique exacte** : tous les calculs passent par `FractionExacte` (`{ num, den }`, entiers, `pgcd`, `fractionsEgales`), sans comparaison de flottants IEEE 754.
  4. **Équivalence `0,5` et `0,50`** : `parseQuantiteExacte()` normalise `0,5`, `0,50` et `1/2` en `{ num: 1, den: 2 }` ; validé en CM1 (`evaluerEcritureDecimaleCm1`) et CM2 (`evaluerComparaisonCm2`, `genererRecetteEquivalencesCm2`).
- **Correction réalisée durant l’audit** : ajout des exports J03 complets dans `packages/shared/src/index.ts` afin que le client et le serveur puissent consommer directement tous les parcours CP–CM2 et passerelles de J03.

## 2. Tableau de recette par classe (rapprochement BO 2026-2027)

| Classe | ID S01 | Source BO 2026-2027 | Chemin dans le jeu (`packages/shared/src/games/j03/`) | Test Vitest / E2E | Modalité de preuve | État |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **CP** | `MA-CP-FRA-01` | BO n° 41 du 31 octobre 2024 (C2) | `cpParcours.ts` (`buildJ03CpMission`, `genererTablePartagesCp`, `genererRubanComparaisonCp`) | `j03-cp-parcours.test.ts` (1 000 tirages, 0 fraction) | Réussite autonome + `docs/fiches/j03-cp-imprimable.md` | `code_livre_a_executer_localement` |
| **CE1** | `MA-CE1-FRA-01` | BO n° 41 du 31 octobre 2024 (C2) | `tableDesPartages.ts`, `ce1Parcours.ts`, `J03TableDesPartagesScene.ts` | `j03-table-des-partages.test.ts`, `j03-ce1-parcours.test.ts` (1 000 tirages), `e2e/j03-table-des-partages.spec.ts` | Réussite autonome + `docs/fiches/j03-ce1-imprimable.md` | `code_livre_a_executer_localement` |
| **CE2** | `MA-CE2-FRA-01` | BO n° 41 du 31 octobre 2024 (C2) | `ce2Parcours.ts` (`genererRubanGraduationCe2`, `genererEquivalenceSuperpositionCe2`) | `j03-ce2-parcours.test.ts` (1 000 tirages + piège traits/intervalles) | Réussite autonome + `docs/fiches/j03-ce2-imprimable.md` | `code_livre_a_executer_localement` |
| **CM1** | `MA-CM1-FRA-01` | BO n° 16 du 17 avril 2025 (C3) | `cm1Parcours.ts` (`genererQuantiteSuperieureUniteCm1`, `genererLienDecimalCm1`, `evaluerEcritureDecimaleCm1`) | `j03-cm1-parcours.test.ts` (1 000 tirages + `0,5 = 0,50`) | Réussite autonome + `docs/fiches/j03-cm1-imprimable.md` | `code_livre_a_executer_localement` |
| **CM2** | `MA-CM2-FRA-01` | BO n° 16 du 17 avril 2025 (nouveau CM2 2026-2027) | `cm2Parcours.ts` (`genererComparaisonDecimauxCm2`, `genererRecetteEquivalencesCm2`) | `j03-cm2-parcours.test.ts` (1 000 tirages + piège `0,45 > 0,5`) | Réussite autonome + `docs/fiches/j03-cm2-imprimable.md` | `code_livre_a_executer_localement` |
| **Passerelles (CP→6e)** | `PAS-*-MA-FRA` | BO n° 41 (2024) & BO n° 16 (2025) | `passerelles.ts` (`J03_PASSERELLES`, `executerPasserelleJ03`), `cm2Parcours.ts` (`buildJ03Passerelle6eQuotient`) | `j03-passerelles.test.ts` (immutabilité bilan prouvée) | Parcours facultatif isolé (`horsBilan: true`) | `code_livre_a_executer_localement` |

## 3. Contrôles transverses, limites et validations humaines requises
- **Accessibilité & hors-ligne** : police locale ≥ 20 px, interligne 1,5, mode calme (`modeCalme` dans `J03TableDesPartagesScene.ts`), alternative boutons au glisser-déposer, `aideAudio` fr-FR sans divulguer la réponse, aucune télémétrie ni CDN.
- **Limites constatées (non simulées)** :
  1. Les commandes `npm test`, `npm run build` et `npx playwright test` n’ont pas été exécutées dans cet environnement distant ; elles doivent être lancées sur l’hôte Windows et/ou Debian 13.
  2. Les annexes PDF intégrales des BO n° 41 (2024) et n° 16 (2025) n’ont pas été dépouillées page par page ; une **validation humaine** des dénominateurs par période P1–P5 reste requise avant de passer le statut S01 de `a_verifier_annexe` à `valide`.
  3. Les activités hors écran (pliage de bandes, verre doseur, partage de jetons) requièrent l’observation d’un adulte via les 5 fiches imprimables `docs/fiches/j03-*-imprimable.md`.

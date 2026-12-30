# Audit et recette par classe — J01 • L’Archipel des Nombres (Jalon 0.9)

Date : 2026-12-30  
Dépôt : `https://github.com/superpawpatrol/les-mondes-de-Luma` (branche `main`)  
Moteur : `phaser@4.3.0` (local, sans CDN)  

> **Principe de preuve** : aucun test n’est déclaré passé sans exécution observée sur l’hôte cible (Windows ou Debian 13). L’état ci-dessous distingue le code/test **publié** de son **exécution sur hôte**.

---

## 1. Traçabilité par classe (objectifs → code → tests → état)

| Classe | Identifiant | Source officielle (2026-2027) | Chemin dans le jeu | Test associé | Modalité de preuve | État réel |
|---|---|---|---|---|---|---|
| **CP** | `J01-CP-01` | BO n° 41 du 31/10/2024 (Cycle 2, entiers ≤ 100 : P1 ≤ 30, P2 ≤ 59, P3–P5 ≤ 100) | `packages/shared/src/games/j01/cpParcours.ts` + `docs/fiches/j01-cp-fiche-imprimable.md` | `packages/shared/test/j01.cpParcours.test.ts` (1 000 tirages) + `e2e/j01-cp-parcours.spec.ts` | Vitest + Playwright + observation adulte sur fiche | Code et tests publiés ; exécution sur hôte à confirmer |
| **CE1** | `J01-CE1-01` | BO n° 41 du 31/10/2024 (Cycle 2, entiers ≤ 1 000 : `243`, `304`, `10d = 1c`) | `packages/shared/src/games/j01/unCoffreDixSacs.ts` + `ce1Parcours.ts` + `packages/client/src/games/j01/` | `packages/shared/test/j01.unCoffreDixSacs.test.ts` + `j01.ce1Parcours.test.ts` (1 000 tirages) + `e2e/j01-un-coffre-dix-sacs.spec.ts` | Vitest + Playwright + fiche CE1 | Code et tests publiés ; correctifs TS publiés (`88a68bf`) ; exécution finale à confirmer |
| **CE2** | `J01-CE2-01` | BO n° 41 du 31/10/2024 (Cycle 2, entiers ≤ 10 000 : franchir `1 000`, `4 050`) | `packages/shared/src/games/j01/ce2Parcours.ts` + `docs/fiches/j01-ce2-fiche-imprimable.md` | `packages/shared/test/j01.ce2Parcours.test.ts` (1 000 tirages) | Vitest + fiche CE2 | Code et tests publiés ; correctif TS2375 publié (`c26f141`) ; exécution à confirmer |
| **CM1** | `J01-CM1-01` | BO n° 16 du 17/04/2025 (Cycle 3, entiers ≤ 999 999 : `405 070`) | `packages/shared/src/games/j01/cm1Parcours.ts` + `docs/fiches/j01-cm1-fiche-imprimable.md` | `packages/shared/test/j01.cm1Parcours.test.ts` (1 000 tirages) | Vitest + fiche CM1 | Code et tests publiés ; repères fins P1–P5 Cycle 3 à vérifier page par page |
| **CM2** | `J01-CM2-01` | BO n° 16 du 17/04/2025 (Cycle 3, entiers ≤ 999 999 999 : ports fictifs) | `packages/shared/src/games/j01/cm2Parcours.ts` + `docs/fiches/j01-cm2-fiche-imprimable.md` | `packages/shared/test/j01.cm2Parcours.test.ts` (1 000 tirages) | Vitest + fiche CM2 | Code et tests publiés ; repères fins P1–P5 Cycle 3 à vérifier page par page |
| **6e (passerelle)** | `J01-PASS-6E` | BO n° 16 du 17/04/2025 (Cycle 3 — 6e : milliard `1 000 000 000`) | `packages/shared/src/games/j01/passerelles.ts` + `cm2Parcours.ts` | `packages/shared/test/j01.passerelles.test.ts` | Vitest (`horsBilan: true`, niveau courant inchangé) | Code et tests publiés ; exécution sur hôte à confirmer |

---

## 2. Vérification de la règle spécifique prioritaire

- **Décomposition libre acceptée** : `24 dizaines + 3 unités = 243` (CE1), `3 dizaines + 17 unités = 47` (CP), `40 centaines + 5 dizaines = 4 050` (CE2), `405 milliers + 7 dizaines = 405 070` (CM1), `1 250 milliers = 1 250 000` (CM2).
- **Écriture canonique** : retour `code: 'regroupement_requis'` avec explication explicite du regroupement par 10 (ou par 1 000 en classes CM2).
- **Cas limites vérifiés dans les tests** : `0`, `100`, `1 000`, `10 000`, `999 999`, `999 999 999` et zéros intercalés (`304`, `4 050`, `405 070`, `12 040 005`).

---

## 3. Contrôles transversaux (accessibilité, passerelles, souveraineté locale)

- **Cinq passerelles** (`CP→CE1`, `CE1→CE2`, `CE2→CM1`, `CM1→CM2`, `CM2→6e`) : toutes isolées avec `horsBilan: true`, retour libre au niveau initial, test d’immutabilité du niveau courant et des scores de classe.
- **Accessibilité** : police locale dès `20 px`, interligne `1,5`, mode calme, boutons DOM clavier/tactile sans glisser-déposer obligatoire, lecture `fr-FR` locale sans divulguer la réponse (`mountJ01Dom.ts`, `accessibility.ts`).
- **Souveraineté & confidentialité** : profil anonyme local, SQLite sur hôte, zéro télémétrie, zéro CDN, `phaser@4.3.0` embarqué.

---

## 4. Limites et besoins de validation humaine

1. **Exécution réelle sur hôte** : lancer `npm run typecheck`, `npm test` et `npm run test:e2e` sur **Windows** et **Debian 13** (avec coupure réseau pour confirmer le mode hors ligne).
2. **UI multi-classes** : le sélecteur d’interface pour basculer visuellement entre CP, CE1, CE2, CM1, CM2 et les 5 passerelles dans `mountJ01Dom.ts` reste à brancher sur les modules déjà prêts dans `@luma/shared`.
3. **Validation humaine / pédagogique** : relecture des 5 fiches imprimables par un enseignant ou parent, et vérification page par page des repères fins P1–P5 de l’annexe Cycle 3 (BO n° 16 du 17 avril 2025).

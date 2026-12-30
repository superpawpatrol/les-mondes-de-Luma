# Journal de reprise — Les Mondes de Luma

## Lot 0 — Cadrage, spécifications et matrice de couverture (2026-12-29)
- `specs/01-constitution.md`, `specs/02-fonctionnel.md`, `specs/couverture.csv`, `specs/passerelles.csv`, `scripts/verifier-couverture.mjs`.

## Lot 1 — Socle modulaire Phaser 4, API Fastify/SQLite et tests (2026-12-29)
- Workspace `@luma/shared`, `@luma/server`, `@luma/client` verrouillé sur `phaser@4.3.0`.

## Lot 2 — Moteur pédagogique pur, révisions espacées et profil Dys/TDAH (2026-12-29)
- `packages/shared/src/pedagogy/engine.ts`, `packages/client/src/core/accessibility.ts`, `packages/shared/test/pedagogy.test.ts`.

## Lot 3 — J01 • L’Archipel des Nombres — Jalon 0.1 : Cadrage des cinq classes (2026-12-30)
- Commit `508bd9b535d8563a6317ac87390cf4f588126064` : `specs/j01-archipel-des-nombres.md`, `specs/couverture.csv`, `specs/passerelles.csv`.

## Lot 4 — J01 • L’Archipel des Nombres — Jalon 0.2 : Prototype CE1 « Un coffre, dix sacs » (2026-12-30)
- Commit `126ac80e7b6cb484cb664e3571766f56510fadaa` : moteur pur, scène Phaser 4, DOM accessible, licences, Vitest et Playwright.

## Lot 5 — J01 • L’Archipel des Nombres — Jalon 0.3 : Parcours CE1 complet (2026-12-30)
- Commit `e300fb6d0f908b642dcb3a3e1ca57aabefda2785` : `ce1Parcours.ts`, 1 000 tirages Vitest, fiche imprimable, Playwright CE1.
- Correctifs TypeScript strict publiés : `2c3c90b`, `cd2c89d`, `88a68bf`.

## Lot 6 — Audit et remédiation Plateforme & J01 (2026-12-30)
- Commit `1220f2fc5a15a7e855820dd9b2b4d2ee251ff0fa` : `specs/audit-j01-plateforme.md`.

## Lot 7 — J01 • L’Archipel des Nombres — Jalon 0.4 : Parcours CP complet (2026-12-30)
- Commit `d0adaefbb8557252fb8b2e2f59a5eef1760ee847` : `cpParcours.ts`, 1 000 tirages Vitest, fiche imprimable CP, Playwright.

## Lot 8 — J01 • L’Archipel des Nombres — Jalon 0.5 : Parcours CE2 complet (2026-12-30)
- Commits `320b9e017a9150a6201b0efe56413595fe97d310` et `c26f14156b02b04691564bddc451195f53d954ef` : `ce2Parcours.ts`, 1 000 tirages Vitest, fiche imprimable CE2, correctif TS2375.

## Lot 9 — J01 • L’Archipel des Nombres — Jalon 0.6 : Parcours CM1 complet (2026-12-30)
- Commit `bead5879810e711111af9057c43a1f571396028b` : `cm1Parcours.ts`, 1 000 tirages Vitest, fiche imprimable CM1.

## Lot 10 — J01 • L’Archipel des Nombres — Jalon 0.7 : Parcours CM2 complet et passerelle 6e (2026-12-30)
- Commit `425ca5434a675d41be784c621d829f4b2f3b2cd6` : `cm2Parcours.ts`, 1 000 tirages Vitest, fiche imprimable CM2.

## Lot 11 — J01 • L’Archipel des Nombres — Jalon 0.8 : Les cinq passerelles (2026-12-30)
- Commit `7604f25bc24771bf14b759cc30c59c1ff7a0e23a` : `passerelles.ts`, tests Vitest d'immutabilité du niveau courant.

## Lot 12 — J01 • L’Archipel des Nombres — Jalon 0.9 : Audit et recette par classe (2026-12-30)

### 1. Livrables créés et mis à jour
- `specs/audit-j01-recette-par-classe.md` : rapport d'audit complet par classe (`CP`, `CE1`, `CE2`, `CM1`, `CM2`, `6e`) avec traçabilité BO → code → tests → modalité de preuve → état réel, vérification de la règle prioritaire, contrôles transversaux et besoins de validation humaine.

### 2. Limites observées
- Exécution finale de `npm run typecheck`, `npm test` et `npm run test:e2e` à confirmer sur l'hôte Windows et Debian 13.
- Branchement du sélecteur multi-classes CP–CM2 dans `mountJ01Dom.ts` à finaliser.

### 3. Prochain jalon
- **Clôture J01 & démarrage J02** : après confirmation verte des tests sur hôte Windows/Debian 13, ouvrir le cadrage du jeu suivant (`J02`).

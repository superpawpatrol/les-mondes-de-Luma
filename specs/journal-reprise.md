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
- Commit `126ac80e7b6cb484cb665e527f77268bf8dd2e5ed1` : moteur pur, scène Phaser 4, DOM accessible, licences, Vitest et Playwright.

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
- Commit `a7bf9bb2642c554fd425a89422f575ce4c7a9b0b` : `specs/audit-j01-recette-par-classe.md`.

## Lot 13 — J01 • L’Archipel des Nombres — Jalon 1.0 : Livraison v1.0 partielle (2026-12-30)
- Commit `5bcc5d9ca540f64ccfe8de77ed6e9bc78415add5` : `docs/fiches/j01-fiche-parent.md`, `scripts/pack-release.mjs`, `README.md`.

## Lot 14 — Packaging ZIP, scripts OS (Windows/Debian 13) et rapport S01 / plateformes (2026-12-30)
- `install.bat`, `start.bat`, `install.sh`, `start.sh`, `deploy/luma.service.example`, `CHANGELOG.md`, `specs/rapport-couverture-et-plateformes.md`, `scripts/pack-release.mjs`.

## Lot 15 — J02 • Le Royaume des Calculs — Jalon 0.1 : Cadrer les cinq classes (2026-12-30)
- Commits `fba4473bff4deeb83781fe74a51dde188999717a` et `109cbe80e1f6d0a12fef02662517feb66f3c3d04` : `specs/j02-royaume-des-calculs.md`, `specs/couverture.csv`, `specs/passerelles.csv`.

## Lot 16 — J02 • Le Royaume des Calculs — Jalon 0.2 : Prototype CE1 « L’atelier des compléments » (2026-12-30)
- Commit `9faf4326678d5de9a9478173d9b0756bceedae1b` : `atelierDesComplements.ts`, `J02AtelierComplementsScene.ts`, tests Vitest et Playwright.

## Lot 17 — J02 • Le Royaume des Calculs — Jalon 0.3 : Parcours CE1 complet (2026-12-30)
- Commits `24b2864f5d6c226ff86787f20624b0a70fdd9bd7` et `4fd12aeaa35f57f81ef93837c8cd77151a123e6a` : `ce1Parcours.ts`, 1 000 tirages Vitest, fiche imprimable CE1.

## Lot 18 — J02 • Le Royaume des Calculs — Jalon 0.4 : Parcours CP complet (2026-12-30)
- Commit `ae3650bb1b9151f963813340394e4a6fa7ac0fb3` : `cpParcours.ts`, 1 000 tirages Vitest, fiche imprimable CP.

## Lot 19 — J02 • Le Royaume des Calculs — Jalon 0.5 : Parcours CE2 complet (2026-12-30)
- Commit `fde5357225a0e3b58b8a250352ebb11323eda9c8` : `ce2Parcours.ts`, 1 000 tirages Vitest, fiche imprimable CE2.

## Lot 20 — J02 • Le Royaume des Calculs — Jalon 0.6 : Parcours CM1 complet (2026-12-30)
- Commit `e3a6264980c5353ba465935ca5a43ec32d9c5d40` : `cm1Parcours.ts`, 1 000 tirages Vitest, fiche imprimable CM1.

## Lot 21 — J02 • Le Royaume des Calculs — Jalon 0.7 : Parcours CM2 complet et passerelle 6e (2026-12-30)
- Commit `e8761828a54d60519a62d27ad544a3a3c98c562e` : `cm2Parcours.ts`, 1 000 tirages Vitest, fiche imprimable CM2.

## Lot 22 — J02 • Le Royaume des Calculs — Jalon 0.8 : Les cinq passerelles (2026-12-30)
- Commit `119c98ce2efe9f95e06ef4b96b77388bb15c17e9` : `passerelles.ts`, tests Vitest d'immutabilité.

## Lot 23 — J02 • Le Royaume des Calculs — Jalon 0.9 : Audit et recette par classe (2026-12-30)
- Commit `07a653a3fcee1940323a09676d0ee7002924d5e6` : `specs/audit-j02-recette-par-classe.md`.

## Lot 24 — J02 • Le Royaume des Calculs — Jalon 1.0 : Livraison v1.0 partielle (2026-12-30)
- `docs/fiches/j02-fiche-parent.md`, `CHANGELOG.md` (`0.2.0-j02`), `scripts/pack-release.mjs`.

## Lot 25 — J03 • La Pâtisserie des Fractions — Jalon 0.1 : Cadrer les cinq classes (2026-12-30)
- `specs/j03-patisserie-des-fractions.md` : spécification complète CP–CM2 + passerelle 6e, 3 ateliers (« La table des partages », « Le ruban de mesure », « Le livre des équivalences »), règle prioritaire (refus parts inégales, même unité de référence, arithmétique exacte, `0,5 = 0,50`) et scénarios de recette avant le code.
- `specs/couverture.csv` : ajout des 5 entrées `MA-CP-FRA-01` à `MA-CM2-FRA-01` (`J03-patisserie-des-fractions`, statut `a_verifier_annexe`).
- `specs/passerelles.csv` : ajout de `PAS-CM2-6E-MA-FRA` (fraction comme quotient dans un partage guidé).
- **Prochain jalon** : **J03 — Jalon 0.2** : Prototype CE1 « La table des partages » (moteur pur fractions exactes + refus parts inégales, scène Phaser 4, DOM accessible, Vitest et Playwright).

# Journal de reprise — Les Mondes de Luma

## Lot 0 — Cadrage, spécifications et matrice de couverture (2026-12-29)
- `specs/01-constitution.md`, `specs/02-fonctionnel.md`, `specs/couverture.csv`, `specs/passerelles.csv`, `scripts/verifier-couverture.mjs`.

## Lot 1 — Socle modulaire Phaser 4, API Fastify/SQLite et tests (2026-12-29)
- Workspace `@luma/shared`, `@luma/server`, `@luma/client` verrouillé sur `phaser@4.3.0`.

## Lot 2 — Moteur pédagogique pur, révisions espacées et profil Dys/TDAH (2026-12-29)
- `packages/shared/src/pedagogy/engine.ts`, `packages/client/src/core/accessibility.ts`, `packages/shared/test/pedagogy.test.ts`.

## Lots 3 à 14 — J01 • L’Archipel des Nombres (Jalons 0.1 à 1.0 + Packaging OS) (2026-12-30)
- Parcours CP–CM2, 5 passerelles, audit, fiches imprimables, `docs/fiches/j01-fiche-parent.md`, `install.bat`/`start.bat`, `install.sh`/`start.sh`, `scripts/pack-release.mjs`.

## Lots 15 à 24 — J02 • Le Royaume des Calculs (Jalons 0.1 à 1.0) (2026-12-30)
- Parcours CP–CM2, 5 passerelles, audit (`specs/audit-j02-recette-par-classe.md`), fiches imprimables, `docs/fiches/j02-fiche-parent.md`, `CHANGELOG.md` (`0.2.0-j02`).

## Lots 25 à 34 — J03 • La Pâtisserie des Fractions (Jalons 0.1 à 1.0) (2026-12-30)
- Parcours CP–CM2, 5 passerelles, audit (`specs/audit-j03-recette-par-classe.md`), fiches imprimables, `docs/fiches/j03-fiche-parent.md`, `CHANGELOG.md` (`0.3.0-j03`).

## Lot 35 — J04 • Les Architectes du Cristal — Jalon 0.1 : Cadrer les cinq classes (2026-12-30)
- Commit `1f876f4f099dd55d71604ffe42307430d747c7e0` : `specs/j04-architectes-du-cristal.md`, `specs/couverture.csv`, `specs/passerelles.csv`.

## Lot 36 — J04 • Les Architectes du Cristal — Jalon 0.2 : Prototype CE1 « Le plan perdu » (2026-12-30)
- Commit `8a733fddb9d563e9d4edadb9f11ba3847fd2ac88` : `planPerdu.ts`, `J04PlanPerduScene.ts`, tests Vitest et Playwright.

## Lot 37 — J04 • Les Architectes du Cristal — Jalon 0.3 : Parcours CE1 complet (2026-12-30)
- Commit `8b802bfe42fcad916ae9eb93bc62e7b5b9bc8f4a` : `ce1Parcours.ts`, 1 000 tirages Vitest, fiche imprimable CE1.

## Lot 38 — J04 • Les Architectes du Cristal — Jalon 0.4 : Parcours CP complet (2026-12-30)
- Commit `e17961d2950c1f33a51f7ea330460e916fe95664` : `cpParcours.ts`, 1 000 tirages Vitest, fiche imprimable CP.

## Lot 39 — J04 • Les Architectes du Cristal — Jalon 0.5 : Parcours CE2 complet (2026-12-30)
- `packages/shared/src/games/j04/ce2Parcours.ts` : générateur reproductible et évaluateur CE2 (`MA-CE2-GEO-01`) pour les 3 ateliers (description d’une figure à un partenaire avec plusieurs formulations valides, symétrie axiale sur quadrillage, reconnaissance de solides à partir de leurs faces).
- `packages/shared/test/j04Ce2Parcours.test.ts` : 1 000 tirages reproductibles Vitest + test d’ambiguïté de description.
- `docs/fiches/j04-ce2-fiche-manipulation.md` : fiche imprimable CE2 (jeu du portrait oral, empreintes de faces, premiers tracés aux instruments).
- **Prochain jalon** : **J04 — Jalon 0.6** : Parcours CM1 complet (`cm1Parcours.ts`, 1 000 tirages Vitest, fiche imprimable CM1).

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
- `packages/shared/src/games/j04/planPerdu.ts` : logique pédagogique pure CE1 (démonstration façade sur quadrillage, action angle droit tourné à 45° avec plusieurs constructions valides, transfert symétrie par pliage avec détection de l’erreur de translation, séparation stricte `ecranValide` vs `maniementInstrumentsPapierValide: false`).
- `packages/client/src/scenes/J04PlanPerduScene.ts` : scène 2D Phaser 4 (`phaser@4.3.0`) avec quadrillage zoomable (`100 %`, `150 %`, `200 %`), axe de symétrie, mode calme et reconstruction progressive des ailes du palais de cristal.
- `packages/shared/test/j04PlanPerdu.test.ts` : tests Vitest de reproductibilité par graine, orientations inhabituelles, constructions multiples valides et diagnostic de symétrie.
- `e2e/j04-plan-perdu.spec.ts` : scénario Playwright de base pour la scène « Le plan perdu ».
- **Prochain jalon** : **J04 — Jalon 0.3** : Parcours CE1 complet (3 ateliers, 1 000 tirages Vitest, fiche imprimable CE1).

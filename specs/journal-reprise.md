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
- `specs/j04-architectes-du-cristal.md` : spécification complète des trois ateliers (« Le plan perdu », « Les miroirs du palais », « Le chantier sur papier »), carte des objectifs et prérequis CP–CM2 + passerelle 6e (`PAS-CM2-6E-MA-GEO`), règles prioritaires (rotations, orientations inhabituelles, symétrie, précision au zoom, constructions multiples valides, distinction écran vs maniement réel du compas) et scénarios de recette Vitest/Playwright avant le code.
- `specs/couverture.csv` : ajout des 5 entrées `MA-CP-GEO-01`, `MA-CE1-GEO-01`, `MA-CE2-GEO-01`, `MA-CM1-GEO-01`, `MA-CM2-GEO-01` rattachées à `J04-architectes-du-cristal` (marquées `a_verifier_annexe`).
- `specs/passerelles.csv` : ajout de `PAS-CM2-6E-MA-GEO` (points équidistants de deux tours / médiatrice).
- **Prochain jalon** : **J04 — Jalon 0.2** : Prototype CE1 de l’atelier « Le plan perdu » / « Les miroirs du palais » (moteur géométrique pur, scène Phaser 4, tests Vitest et Playwright).

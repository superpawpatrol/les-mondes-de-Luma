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

## Lot 25 — J03 • La Pâtisserie des Fractions — Jalon 0.1 : Cadrer les cinq classes (2026-12-30)
- Commit `795e0fd9a4bb05800617dd4af01deebcd7d05a8a` : `specs/j03-patisserie-des-fractions.md`, `specs/couverture.csv`, `specs/passerelles.csv`.

## Lot 26 — J03 • La Pâtisserie des Fractions — Jalon 0.2 : Prototype CE1 « La table des partages » (2026-12-30)
- Commit `d0b9e2bb7b4a327ed19de46ecbb2691cb37d519e` : `tableDesPartages.ts`, `J03TableDesPartagesScene.ts`, tests Vitest et Playwright.

## Lot 27 — J03 • La Pâtisserie des Fractions — Jalon 0.3 : Parcours CE1 complet (2026-12-30)
- Commit `e32473828827fd895e1ab4e56d933bf317175970` : `ce1Parcours.ts`, 1 000 tirages Vitest, fiche imprimable CE1.

## Lot 28 — J03 • La Pâtisserie des Fractions — Jalon 0.4 : Parcours CP complet (2026-12-30)
- Commit `17a3cfeef70717a7c951df1a53243b5213718f23` : `cpParcours.ts`, 1 000 tirages Vitest, fiche imprimable CP.

## Lot 29 — J03 • La Pâtisserie des Fractions — Jalon 0.5 : Parcours CE2 complet (2026-12-30)
- Commit `77595cba39ec6fa802bc3877a6d717830d428ffc` : `ce2Parcours.ts`, 1 000 tirages Vitest, fiche imprimable CE2.

## Lot 30 — J03 • La Pâtisserie des Fractions — Jalon 0.6 : Parcours CM1 complet (2026-12-30)
- Commit `8abcecc87aa2ea7cba0df9af4cdc64d6b3b61fdb` : `cm1Parcours.ts`, 1 000 tirages Vitest, fiche imprimable CM1.

## Lot 31 — J03 • La Pâtisserie des Fractions — Jalon 0.7 : Parcours CM2 complet et passerelle 6e (2026-12-30)
- Commit `1102d17d9eeb2839ec4be57726b9669bca7b29b3` : `cm2Parcours.ts`, 1 000 tirages Vitest, fiche imprimable CM2.

## Lot 32 — J03 • La Pâtisserie des Fractions — Jalon 0.8 : Les cinq passerelles (2026-12-30)
- Commit `46d1754d2cc3679d7b43a1e66a5914380847aa58` : `passerelles.ts`, tests Vitest d'immutabilité.

## Lot 33 — J03 • La Pâtisserie des Fractions — Jalon 0.9 : Audit et recette par classe (2026-12-30)
- Commit `51f8dba24016a581460fc3a5089969267a0ee9df` : `specs/audit-j03-recette-par-classe.md`, exports J03 dans `packages/shared/src/index.ts`.

## Lot 34 — J03 • La Pâtisserie des Fractions — Jalon 1.0 : Livraison v1.0 partielle (2026-12-30)
- `docs/fiches/j03-fiche-parent.md` : fiche familiale complète (mission concrète, rôle de l’adulte, interprétation du bilan, limites).
- `CHANGELOG.md` : entrée `0.3.0-j03` (livraison v1.0 partielle J01 + J02 + J03).
- Archive installable : commande `npm run pack:release` (`scripts/pack-release.mjs`) avec scripts Windows (`install.bat`, `start.bat`) et Debian 13 (`install.sh`, `start.sh`).
- **Prochain jalon** : **J04** (ou validation locale complète Windows/Debian 13 de `npm test`, `npm run build`, Playwright et `npm run pack:release`).

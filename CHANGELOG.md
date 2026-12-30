# Changelog — Les Mondes de Luma

## [0.3.0-j03] - 2026-12-30
### Ajouté — J03 • La Pâtisserie des Fractions (Jalon 1.0 partiel)
- Parcours complets CP, CE1, CE2, CM1, CM2 et passerelle 6e (`packages/shared/src/games/j03/`).
- Règle spécifique prioritaire J03 : refus systématique de 3 morceaux sur 4 de tailles inégales (`parts_inegales`), conservation de la même unité de référence (`unite_reference_differente`), arithmétique exacte (`FractionExacte`, sans flottants IEEE 754) et équivalence `0,5 = 0,50`.
- Scène Phaser 4 (`J03TableDesPartagesScene.ts`) avec DOM accessible et mode calme.
- Cinq passerelles facultatives `PAS-*-MA-FRA` strictement isolées du bilan courant (`horsBilan: true`).
- Cinq fiches imprimables par classe (`docs/fiches/j03-*-imprimable.md`) + fiche parent (`docs/fiches/j03-fiche-parent.md`).
- Rapport d’audit et recette par classe (`specs/audit-j03-recette-par-classe.md`).
- Suites Vitest de 1 000 tirages reproductibles par classe (CP à CM2) + tests d’immutabilité des passerelles.

### Limites connues
- Version partielle : exécution locale `npm test`, `npm run build`, Playwright et `npm run pack:release` à confirmer sur Windows et Debian 13.
- Repères fins P1–P5 des annexes PDF BO n° 41 (2024) et n° 16 (2025) marqués `a_verifier_annexe`.

## [0.2.0-j02] - 2026-12-30
### Ajouté — J02 • Le Royaume des Calculs (Jalon 1.0 partiel)
- Parcours complets CP, CE1, CE2, CM1, CM2 et passerelle 6e (`packages/shared/src/games/j02/`).
- Règle spécifique prioritaire J02 : acceptation des stratégies équivalentes (`38 + 20 + 5` et `40 + 23`), vérification des retenues/passages de dizaines, `0 <= r < d`, exclusion `d === 0`, séparation `exact` / `procedureObservee`.
- Scène Phaser 4 (`J02AtelierComplementsScene.ts`) avec DOM accessible.
- Cinq passerelles facultatives `PAS-*-MA-CAL` strictement isolées du bilan courant (`horsBilan: true`).
- Cinq fiches imprimables par classe (`docs/fiches/j02-*.md`) + fiche parent (`docs/fiches/j02-fiche-parent.md`).
- Rapport d’audit et recette par classe (`specs/audit-j02-recette-par-classe.md`).
- Suites Vitest de 1 000 tirages reproductibles par classe (CP à CM2) + tests d’immutabilité des passerelles.

### Limites connues
- Version partielle : exécution locale `npm test`, `npm run build`, Playwright et `npm run pack:release` à confirmer sur Windows et Debian 13.
- Repères fins P1–P5 des annexes PDF BO n° 41 (2024) et n° 16 (2025) marqués `a_verifier_annexe`.

## [0.1.0-j01] - 2026-12-30
### Ajouté — Socle & J01 • L’Archipel des Nombres (v1.0 partielle)
- Socle Phaser 4.3.0, Fastify/SQLite, TypeScript strict, Vite, Vitest, Playwright.
- Parcours complets J01 CP à CM2 + 5 passerelles + fiches imprimables + scripts OS Windows/Debian 13 (`install.bat`, `start.bat`, `install.sh`, `start.sh`) + archive ZIP (`scripts/pack-release.mjs`).

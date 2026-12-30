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

### 1. Livrables créés et mis à jour
- `packages/shared/src/games/j01/ce2Parcours.ts` : extension de la cargaison au millier (`CargoCe2`), échange `10 coffres → 1 caisse`, règle prioritaire libre vs canonique sur `4 050`, générateurs reproductibles pour « Le phare des écritures » (zéros intercalés, espace des milliers, nombre de centaines) et « La rivière graduée » jusqu'à `10 000` (`P1`, `P2_P3`, `P4_P5`).
- `packages/shared/src/index.ts` : réexport de `ce2Parcours.js`.
- `packages/shared/test/j01.ce2Parcours.test.ts` : tests Vitest couvrant 1 000 tirages reproductibles par générateur, cas limites (`0`, `100`, `1 000`, `4 050`, `10 000`) et cas ambigu `40 coffres + 5 sacs`.
- `docs/fiches/j01-ce2-fiche-imprimable.md` : fiche imprimable CE2 avec critères observables hors écran.

### 2. Limites observées
- Tests TypeScript, Vitest (1 000 tirages CE2) et Playwright non encore exécutés dans cet environnement distant ; exécution requise sur l'hôte Windows ou Debian 13.

### 3. Prochain jalon
- **Jalon 0.6** : développer les parcours **CM1** (jusqu'à `999 999`, `405 070`), **CM2** (jusqu'à `999 999 999`, populations de ports) et la **passerelle 6e** (milliard).

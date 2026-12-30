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

### 1. Livrables créés et mis à jour
- `packages/shared/src/games/j01/cpParcours.ts` : parcours CP complet (P1 ≤ 30, P2 ≤ 59, P3–P5 ≤ 100), entrée orale sans lecture autonome exigée, mission 5 étapes autour de `47` et `100`, générateurs reproductibles pour « Le phare des écritures » (dont zone `60–99`) et « La rivière graduée » (piste jusqu'à 100).
- `packages/shared/src/index.ts` : réexport de `cpParcours.js`.
- `packages/shared/test/j01.cpParcours.test.ts` : tests Vitest couvrant 1 000 tirages reproductibles, cas limites `0`, `47`, `100` et cas ambigu `3d 17u`.
- `docs/fiches/j01-cp-fiche-imprimable.md` : fiche imprimable CP avec critères observables hors écran.
- `e2e/j01-cp-parcours.spec.ts` : test Playwright vérifiant l'interface accessible CP/CE1.

### 2. Limites observées
- Tests TypeScript, Vitest (1 000 tirages CP) et Playwright non encore exécutés dans cet environnement distant ; exécution requise sur l'hôte Windows ou Debian 13.
- Sélecteur de classe CP/CE1 dans `mountJ01Dom.ts` à finaliser lors de l'intégration UI multi-classes.

### 3. Prochain jalon
- **Jalon 0.5** : développer le parcours **CE2** (franchir `1 000`, `4 050`, droite graduée jusqu'à `10 000`).

# Journal des versions — Les Mondes de Luma

## v1.0.0-partielle (2026-12-30)
- **J01 • L’Archipel des Nombres** : parcours complets CP, CE1, CE2, CM1, CM2 et 5 passerelles facultatives isolées du bilan (`CP→CE1` jusqu'à `CM2→6e`) dans `@luma/shared`.
- Générateurs reproductibles par graine avec tests Vitest de 1 000 tirages par classe et règle prioritaire libre vs canonique (`24 dizaines + 3 unités = 243`, `0`, `100`, `1 000`, zéros intercalés).
- Fiches imprimables par classe, fiche familiale parent, audit par classe, scripts `install.bat`, `start.bat`, `install.sh`, `start.sh`, exemple `systemd` et script d'archive ZIP `scripts/pack-release.mjs`.
- **Statut partiel** : sélecteur visuel multi-classes dans `mountJ01Dom.ts` et validation d'exécution sur hôtes Windows/Debian 13 restant à confirmer.

## v0.1.0 (2026-12-29)
- Socle monorepo TypeScript strict, Vite, `phaser@4.3.0`, Fastify, Zod, SQLite, Vitest et Playwright.

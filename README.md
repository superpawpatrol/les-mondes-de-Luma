# Les Mondes de Luma

Jeux web éducatifs en français (CP au CM2, France 2026-2027), conçus pour fonctionner sans Internet après installation sur un PC hôte Windows ou Debian 13 (navigateur local ou réseau familial privé).

## Architecture
- **Front-end** : TypeScript strict, Vite, **Phaser 4 (`4.3.0`)** en 2D, consignes et commandes dans le DOM accessible.
- **Back-end** : Node.js LTS, Fastify, Zod, SQLite (`better-sqlite3`).
- **Tests** : Vitest (unitaires et persistance) et Playwright (bout-en-bout hors Internet).

## Installation et verrouillage Phaser 4

### Windows (PowerShell)
```powershell
npm install --save-exact phaser@4.3.0 -w packages/client
npm install
npm ls phaser
npm run check:phaser
npm run check:couverture
```

### Debian 13 (bash)
```bash
npm install --save-exact phaser@4.3.0 -w packages/client
npm install
npm ls phaser
npm run check:phaser
npm run check:couverture
```

## Compilation, exécution et tests
```bash
npm run typecheck
npm run build
npm test
npm run start
```
Pour les tests bout-en-bout (serveur démarré sur `http://127.0.0.1:4173`) :
```bash
npx playwright install chromium
npm run test:e2e
```

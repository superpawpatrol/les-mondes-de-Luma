# Les Mondes de Luma — J01 • L’Archipel des Nombres

Jeu web éducatif hors ligne en français (du CP au CM2 + passerelles facultatives), développé en TypeScript strict avec **Phaser 4** (`phaser@4.3.0`, local sans CDN), Vite, Fastify et SQLite.

## Installation propre (Windows et Debian 13)

Prérequis : **Node.js LTS** (20+) et **Git**.

```bash
git clone https://github.com/superpawpatrol/les-mondes-de-Luma.git
cd les-mondes-de-Luma
npm ci
npm ls phaser
```

`npm ls phaser` doit confirmer `phaser@4.3.0`.

## Compilation et lancement local (sans Internet après installation)

```bash
npm run typecheck
npm run build
npm start
```

- Par défaut, le serveur Fastify écoute sur la boucle locale (`http://127.0.0.1:3000`).
- **Mode hors ligne** : après `npm ci` et `npm run build`, coupez Internet ; le jeu et l'API SQLite fonctionnent intégralement en local sans aucun appel externe ni traceur.

## Tests et vérifications

```bash
node scripts/verifier-couverture.mjs
npm run typecheck
npm test
npm run test:e2e
```

## Sauvegarde, export et restauration

- Les données sont stockées localement dans SQLite (profil anonyme, aucune donnée personnelle).
- Utilisez les endpoints `/api/backup/export` et `/api/backup/restore` (validés par `BackupPayloadSchema` via Zod) pour exporter ou restaurer une ancienne sauvegarde.

## Assembler la release versionnée

```bash
node scripts/pack-release.mjs
```

## Documentation et fiches familiales
- Fiche parent : `docs/fiches/j01-fiche-parent.md`
- Fiches imprimables par classe : `docs/fiches/j01-cp-fiche-imprimable.md` à `j01-cm2-fiche-imprimable.md`
- Audit et recette par classe : `specs/audit-j01-recette-par-classe.md`
- Journal de reprise : `specs/journal-reprise.md`

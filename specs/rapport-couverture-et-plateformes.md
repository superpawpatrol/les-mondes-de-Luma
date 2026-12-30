# Rapport de couverture S01 et plateformes testées — Les Mondes de Luma

Date : 2026-12-30  
Version : `v1.0.0-partielle`  
Moteur graphique verrouillé : `phaser@4.3.0` (sans CDN)

---

## 1. Rapprochement S01 / jeux réellement disponibles

> **Règle de sincérité** : le dénominateur global de tous les objectifs du CP au CM2 (toutes matières confondues) n’étant pas encore entièrement dénombré, **aucun pourcentage global de couverture n’est annoncé**.

### Mathématiques — Domaine : Nombres entiers / Numération (`J01 • L’Archipel des Nombres`)

| Classe | Source BO 2026-2027 | Applicables (J01) | Traités (logique + tests) | Partiels (UI multi-classes à brancher) | Absents | Non vérifiés (repères fins P1–P5) |
|---|---|---:|---:|---:|---:|---:|
| **CP** | BO n° 41 du 31/10/2024 | 3 ateliers | 3 | 1 (sélecteur UI) | 0 | 0 |
| **CE1** | BO n° 41 du 31/10/2024 | 3 ateliers | 3 | 0 | 0 | 0 |
| **CE2** | BO n° 41 du 31/10/2024 | 3 ateliers | 3 | 1 (sélecteur UI) | 0 | 0 |
| **CM1** | BO n° 16 du 17/04/2025 | 3 ateliers | 3 | 1 (sélecteur UI) | 0 | P1–P5 Cycle 3 (PDF complet à relire) |
| **CM2** | BO n° 16 du 17/04/2025 | 3 ateliers | 3 | 1 (sélecteur UI) | 0 | P1–P5 Cycle 3 (PDF complet à relire) |

- **Autres jeux du catalogue (J02 et suivants, autres matières)** : `absents` (non encore développés).

### Activités à observer hors écran (séparées)
- 5 fiches imprimables (`docs/fiches/j01-cp-fiche-imprimable.md` à `j01-cm2-fiche-imprimable.md`) + 1 fiche familiale (`docs/fiches/j01-fiche-parent.md`). Aucune validation automatique inventée.

### Passerelles facultatives (séparées, `horsBilan: true`)
- 5 passerelles implémentées et testées (`CP→CE1`, `CE1→CE2`, `CE2→CM1`, `CM1→CM2`, `CM2→6e`) dans `packages/shared/src/games/j01/passerelles.ts`.

---

## 2. Rapport des plateformes effectivement testées

| Plateforme / Scénario | État réel | Preuve / Remarque |
|---|---|---|
| **Environnement distant (GitHub MCP)** | Publication uniquement | Aucun runtime Node/Playwright local exécuté ici |
| **Windows (hôte cible)** | **Non testé sur la v1.0.0-partielle** | À exécuter via `install.bat` (connecté) puis `start.bat` (hors Internet), `npm test`, `npm run test:e2e` |
| **Debian 13 (hôte cible)** | **Non testé** | À exécuter via `./install.sh` (connecté) puis `./start.sh` (hors Internet) ou `deploy/luma.service.example` |
| **Second navigateur (Firefox / WebKit)** | **Non testé** | À vérifier avec Playwright (`--project=firefox`) |
| **Coupure Internet + réseau local actif + restauration SQLite** | **Non testé** | Procédure documentée dans `README.md` |

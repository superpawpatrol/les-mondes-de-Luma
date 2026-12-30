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
- Commit `126ac80e7b6cb484cb665e527f77268bf8dd2e5ed1` : moteur pur, scène Phaser 4, DOM accessible, licences, Vitest et Playwright.

## Lot 5 — J01 • L’Archipel des Nombres — Jalon 0.3 : Parcours CE1 complet (2026-12-30)
- Commit `e300fb6d0f908b642dcb3a3e1ca57aabefda2785` : `ce1Parcours.ts`, 1 000 tirages Vitest, fiche imprimable, Playwright CE1.
- Correctifs TypeScript strict publiés : `2c3c90b`, `cd2c89d`, `88a68bf`.

## Lot 6 — Audit et remédiation Plateforme & J01 (2026-12-30)
- Commit `1220f2fc5a15a7e855820dd9b2b4d2ee251ff0fa` : `specs/audit-j01-plateforme.md`.

## Lot 7 — J01 • L’Archipel des Nombres — Jalon 0.4 : Parcours CP complet (2026-12-30)
- Commit `d0adaefbb8557252fb8b2e2f59a5eef1760ee847` : `cpParcours.ts`, 1 000 tirages Vitest, fiche imprimable CP, Playwright.

## Lot 8 — J01 • L’Archipel des Nombres — Jalon 0.5 : Parcours CE2 complet (2026-12-30)
- Commits `320b9e017a9150a6201b0efe56413595fe97d310` et `c26f14156b02b04691564bddc451195f53d954ef` : `ce2Parcours.ts`, 1 000 tirages Vitest, fiche imprimable CE2, correctif TS2375.

## Lot 9 — J01 • L’Archipel des Nombres — Jalon 0.6 : Parcours CM1 complet (2026-12-30)
- Commit `bead5879810e711111af9057c43a1f571396028b` : `cm1Parcours.ts`, 1 000 tirages Vitest, fiche imprimable CM1.

## Lot 10 — J01 • L’Archipel des Nombres — Jalon 0.7 : Parcours CM2 complet et passerelle 6e (2026-12-30)
- Commit `425ca5434a675d41be784c621d829f4b2f3b2cd6` : `cm2Parcours.ts`, 1 000 tirages Vitest, fiche imprimable CM2.

## Lot 11 — J01 • L’Archipel des Nombres — Jalon 0.8 : Les cinq passerelles (2026-12-30)
- Commit `7604f25bc24771bf14b759cc30c59c1ff7a0e23a` : `passerelles.ts`, tests Vitest d'immutabilité du niveau courant.

## Lot 12 — J01 • L’Archipel des Nombres — Jalon 0.9 : Audit et recette par classe (2026-12-30)
- Commit `a7bf9bb2642c554fd425a89422f575ce4c7a9b0b` : `specs/audit-j01-recette-par-classe.md`.

## Lot 13 — J01 • L’Archipel des Nombres — Jalon 1.0 : Livraison v1.0 partielle (2026-12-30)
- Commit `5bcc5d9ca540f64ccfe8de77ed6e9bc78415add5` : `docs/fiches/j01-fiche-parent.md`, `scripts/pack-release.mjs`, `README.md`.

## Lot 14 — Packaging ZIP, scripts OS (Windows/Debian 13) et rapport S01 / plateformes (2026-12-30)
- `install.bat`, `start.bat`, `install.sh`, `start.sh`, `deploy/luma.service.example`, `CHANGELOG.md`, `specs/rapport-couverture-et-plateformes.md`, `scripts/pack-release.mjs`.

## Lot 15 — J02 • Le Royaume des Calculs — Jalon 0.1 : Cadrer les cinq classes (2026-12-30)

### 1. Livrables créés et mis à jour
- `specs/j02-royaume-des-calculs.md` : spécification complète des trois ateliers (« L’atelier des compléments », « La forge des opérations », « Le moteur à vérifier »), carte des objectifs et prérequis CP–CM2 + passerelle 6e, règle prioritaire (`38 + 20 + 5` / `40 + 23`, retenues, `0 <= r < d`, `d != 0`, distinction exactitude / procédure observée), preuves hors écran (calcul posé sur papier) et scénarios de recette Vitest/Playwright avant le code.
- `specs/couverture.csv` : ajout des 5 entrées S01 (`MA-CP-CAL-01`, `MA-CE1-CAL-01`, `MA-CE2-CAL-01`, `MA-CM1-CAL-01`, `MA-CM2-CAL-01`) rattachées à `J02-royaume-des-calculs`.
- `specs/passerelles.csv` : ajout de `PAS-CM2-6E-MA-CAL` (passerelle 6e calcul avec décimaux dans un problème inédit, bilan isolé, retour libre).

### 2. Limites observées
- `node scripts/verifier-couverture.mjs` non exécuté localement dans cet environnement distant ; à exécuter sur l’hôte Windows ou Debian 13 après `git pull`.
- Annexes PDF complètes du BO n° 41 (31/10/2024) et du BO n° 16 (17/04/2025) non dépouillées page par page : repères fins P1–P5 laissés en `a_verifier_annexe`.

### 3. Prochain jalon
- **J02 — Jalon 0.2** : Prototype CE1 (« L’atelier des compléments » : `38 + 25` avec stratégies équivalentes `38 + 20 + 5` et `40 + 23`, affichage des transformations intermédiaires dans Phaser 4 `4.3.0`, DOM accessible, tests Vitest + Playwright).

# Journal de reprise — Les Mondes de Luma

## Lot 0 — Cadrage, spécifications et matrice de couverture (2026-12-29)

### 1. État du dépôt vérifié avant intervention
- **Dépôt** : `https://github.com/superpawpatrol/les-mondes-de-Luma`
- **Branche** : `main` (commit initial `a7393466aec93f28a3adb130646583ad5c7f2585` du 2026-12-29)
- **Fichiers initiaux** : `LICENSE`, `README.md` (aucun `AGENTS.md`, aucun code existant).

### 2. Livrables préparés dans ce lot
- `specs/01-constitution.md` : constitution pédagogique (France 2026-2027), gouvernance GitHub et architecture technique imposée (Phaser 4.3.0, Vite, TypeScript strict, DOM accessible, Fastify, Zod, SQLite, Vitest, Playwright).
- `specs/02-fonctionnel.md` : spécification fonctionnelle (boucle 5 défis sans chronomètre, apprentissage adaptatif, passerelles, bilan adulte, persistance locale).
- `specs/couverture.csv` : inventaire de 51 entrées couvrant tous les enseignements obligatoires du CP au CM2, les enseignements transversaux (EDD, CRCN, CPS, EMI) et les modules complémentaires (EDUCFI, Class'Échecs, LSF), avec marquage explicite des classes en transition 2026-2027.
- `specs/passerelles.csv` : table des 5 passerelles facultatives « En route vers… » (CP->CE1 à CM2->6e).
- `scripts/verifier-couverture.mjs` : script Node.js autonome vérifiant identifiants, URL/sources, doublons, validité des prérequis, cycles (DFS) et domaines sans jeu propriétaire.

### 3. Contrôles réellement exécutés
- Contrôle automatique équivalent exécuté en Python sur `specs/couverture.csv` et `specs/passerelles.csv` :
  - `objectifs=51`, `passerelles=5`, `erreurs=0`, `sans_proprietaire=51`.
- Aucune installation npm ni exécution Node.js/Vitest/Playwright n'a encore été lancée (le socle applicatif sera initialisé au jalon suivant).

### 4. Limites et divergences signalées
- Les 51 domaines sont actuellement `NON_ATTRIBUE` (aucun jeu codé à ce stade).
- Les pages Éduscol 2026-2027 et les pages BO principales ont été vérifiées, mais les **annexes PDF détaillées** (notamment BO n° 12 du 19 mars 2026 LVER, BO n° 22 du 28 mai 2026 EPS/HG, BO n° 24 du 11 juin 2026 Sciences et annexes fines Français/Maths C2-C3) restent à joindre ou inspecter pour renseigner les bornes exactes et numéros de pages avant passage en `valide`.

### 5. Prochain jalon
- Initialiser le monorepo / socle technique (Node.js LTS, Vite, TypeScript strict, `npm install --save-exact phaser@4.3.0`, Fastify, Zod, SQLite, Vitest, Playwright) dans ce même dépôt, vérifier `npm ls phaser`, puis exécuter `node scripts/verifier-couverture.mjs`.

## Lot 1 — Socle modulaire Phaser 4, API Fastify/SQLite et tests (2026-12-29)

### 1. Livrables créés localement
- Workspace racine : `package.json`, `tsconfig.base.json`, `README.md`, `scripts/verifier-phaser.mjs`, `docs/brancher-un-jeu.md`, `e2e/startup.spec.ts`.
- `@luma/shared` : schémas Zod partagés (`SettingsSchema`, `ContentVersionSchema`, `SessionCreateSchema`, `AttemptSubmitSchema`, `BackupPayloadSchema`).
- `@luma/server` : migrations SQLite (`src/db/migrations.ts`), persistance transactionnelle idempotente avec révision optimiste, politique sans journal individuel pour modules sensibles et restauration validée avec copie de sécurité (`src/db/store.ts`), API Fastify protégée par code admin et limitée à `127.0.0.1` par défaut (`src/app.ts`, `src/index.ts`), tests Vitest (`test/server.test.ts`).
- `@luma/client` : `package.json` verrouillé sur `"phaser": "4.3.0"`, `index.html` sémantique sans CDN, registre des jeux (`src/core/registry.ts`), audio `fr-FR` local (`src/core/audio.ts`), exemple technique hors bilan Phaser 4 (`src/scenes/DemoLumaScene.ts`, `src/main.ts`).

### 2. Contrôles réellement exécutés et limites
- Vérification de validité JSON sur les 8 fichiers `package.json` / `tsconfig*.json` : **OK**.
- **Non exécutés dans cet environnement (sans accès Internet)** : `npm install --save-exact phaser@4.3.0 -w packages/client`, génération de `package-lock.json`, `npm ls phaser`, `npm run typecheck`, `npm test` (Vitest) et `npm run test:e2e` (Playwright).
- **Dépôt distant** : ces 24 fichiers (23 nouveaux + `specs/journal-reprise.md` mis à jour) sont produits localement et non encore poussés sur `main`.

## Lot 2 — Moteur pédagogique pur, révisions espacées et profil Dys/TDAH (2026-12-29)

### 1. Livrables créés localement
- `packages/shared/src/pedagogy/engine.ts` : moteur pur indépendant de Phaser 4 avec horloge (`Clock`) et graines (`createSeededRng`) injectables, phases d'exercices fermés, distinction stricte `aide_acces` vs `indice_pedagogique`, hypothèse paramétrable 8/10 + réussite différée, paliers `J+1, 3, 7, 14, 30, 60` avec plafonnement au retour, observations séparées pour productions ouvertes (sans note automatique), parcours sans collecte et bilan adulte (`buildAdultReport`).
- `packages/client/src/core/accessibility.ts` : profils d'âge (`cp`, `ce1_ce2`, `cm1_cm2`), preset Dys/TDAH, application DOM (taille >= 20 px, interligne >= 1,5, mode calme, réduction des mouvements, alternative au glisser-déposer).
- `packages/shared/test/pedagogy.test.ts` : tests Vitest couvrant changement de date, absence prolongée (+90 j), plafonnement au retour, parcours sans collecte, graines et distinction aide d'accès / indice pédagogique.

### 2. Limites observées
- Tests Vitest non encore exécutés dans le sandbox (sans accès Internet pour `npm install`).
- Fichiers produits localement et non encore publiés sur `main`.

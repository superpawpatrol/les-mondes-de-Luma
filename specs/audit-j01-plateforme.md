# Rapport d’audit et de remédiation — Plateforme & J01 (2026-12-30)

- **Dépôt** : `https://github.com/superpawpatrol/les-mondes-de-Luma`
- **Branche** : `main` (base auditée : commit `88a68bf2bef5ddde5254e43969cedfff01eb16c4`)
- **Moteur** : Phaser `4.3.0` verrouillé dans `packages/client/package.json` (sans CDN)
- **Référentiel** : France 2026-2027 (BO n° 41 du 31 octobre 2024 pour le Cycle 2 ; BO n° 16 du 17 avril 2025 pour le Cycle 3)

## 1. Tableau avant / après des anomalies classées par impact

| Priorité / Catégorie | Anomalie constatée (Avant) | Action menée & Preuve (Après) | Statut |
| :--- | :--- | :--- | :--- |
| **1. Blocage (Compilation)** | 3 erreurs `TS2345`/`TS2322` (`noUncheckedIndexedAccess`) dans `@luma/shared`, 2 erreurs `TS2307` d'imports dans `@luma/client` et 1 erreur `TS2532` dans `mountJ01Dom.ts`. | Corrigé dans les commits `2c3c90b`, `cd2c89d` et `88a68bf`. À confirmer localement par `git pull origin main && npm run typecheck`. | **Corrigé (à revalider localement)** |
| **2. Exactitude (Pédagogie)** | Les ateliers 2 (« Le phare des écritures ») et 3 (« La rivière graduée ») sont codés et testés sur 1 000 tirages dans `@luma/shared`, mais pas encore montés dans l'interface DOM `mountJ01Dom.ts`. | Écart documenté et non masqué. Aucun seuil abaissé. Intégration UI planifiée au prochain lot. | **Ouvert** |
| **3. Exactitude (Référentiel BO)** | L'annexe PDF complète (28 pages) du BO n° 16 du 17 avril 2025 (Cycle 3) n'a pas été inspectée page par page pour les repères P1–P5 CM1/CM2/6e. | Entrées maintenues en `a_verifier_annexe` dans `specs/couverture.csv` et `specs/passerelles.csv`. | **Ouvert** |
| **4. Protection de l’enfant** | Vérification de l'absence de données personnelles, de traceurs, de CDN et de divulgation de réponse par l'audio `fr-FR`. | `J01ResumeState` ne stocke que `stepIndex`, `cargo`, `phareAllume`, `modeAccompagne`, `suiviAutorise`, `seed`. Zéro télémétrie, zéro CDN. | **Conforme** |
| **5. Perte de progression** | Reprise locale assurée via `localStorage` (`luma:j01:resume:v1`), mais non encore reliée à la persistance SQLite de `@luma/server`. | Reprise locale opérationnelle ; branchement API Fastify/SQLite maintenu ouvert pour le lot de persistance client↔serveur. | **Partiel (Ouvert)** |
| **6. Accessibilité & Finition** | Commandes clavier/DOM, taille ≥ 20 px, interligne 1,5, mode calme et version accompagnée présents ; rendu visuel Phaser 4 et voix `fr-FR` dépendants de l'OS. | Vérification automatisée prévue par `e2e/j01-un-coffre-dix-sacs.spec.ts` et `e2e/j01-ce1-parcours.spec.ts` + observation humaine requise. | **À observer** |

## 2. Éléments nécessitant une observation humaine

- **Accessibilité réelle (Windows & Debian 13)** : vérifier visuellement le focus clavier (`Tab`), le contraste des boutons DOM, la lisibilité à 20 px / interligne 1,5 et la présence d'une voix locale `fr-FR` hors ligne.
- **Pratique réelle hors écran** : utiliser `docs/fiches/j01-ce1-fiche-imprimable.md` pour observer les manipulations de matériel (groupements par 10), la dictée sur ardoise (`0`, `100`, `243`, `304`, `1 000`) et la lecture à voix haute, sans inventer de validation automatique.
- **Tests de régression à exécuter sur l'hôte** : `npm ls phaser`, `node scripts/verifier-couverture.mjs`, `npm run typecheck`, `npm test`, `npm run test:e2e`.

# 01 — Constitution du projet « Les Mondes de Luma »

## 1. Identité et gouvernance du dépôt
- **Dépôt de référence** : `https://github.com/superpawpatrol/les-mondes-de-Luma`
- **Branche de référence** : `main`
- **Règle de travail** : aucun dépôt parallèle ; toute évolution passe par ce dépôt et préserve les développements, modifications locales et sauvegardes existantes.
- **Traçabilité** : distinguer systématiquement les modifications locales, les commits réalisés et les changements effectivement publiés sur GitHub. Ne jamais déclarer un test, un apprentissage ou une publication sans preuve observée.

## 2. Cadre pédagogique (France 2026-2027)
- **Public** : élèves du CP au CM2 (cycles 2 et 3), avec passerelles facultatives « En route vers… » jusqu’à la 6e.
- **Sources officielles** : Bulletins officiels (BO) et pages Éduscol Cycle 2 (`https://eduscol.education.gouv.fr/4347/enseigner-au-cycle-2`) et Cycle 3 (`https://eduscol.education.gouv.fr/4356/enseigner-au-cycle-3`).
- **Séparation stricte** : chaque ligne du référentiel distingue `objectif_annuel`, `objectif_cycle`, `exemple` et `enrichissement`, ainsi que les modules complémentaires (`oui`/`non`).
- **Classes en transition en 2026-2027** :
  - **CP** : nouveaux programmes EPS (BO n° 22 du 28 mai 2026), Histoire-géographie (BO n° 22 du 28 mai 2026, remplaçant QLM espace/temps), LVER (BO n° 12 du 19 mars 2026), Sciences et technologie (BO n° 24 du 11 juin 2026, remplaçant QLM vivant/matière/objets). Français et Mathématiques relèvent du BO n° 41 du 31 octobre 2024.
  - **CE1 et CE2** : conservent en 2026-2027 les programmes du BO n° 31 du 30 juillet 2020 pour EPS, QLM (espace/temps et vivant/matière/objets) et LVER ; EMC (BO n° 24 du 13 juin 2024) est nouveau en CE2 ; Français et Mathématiques relèvent du BO n° 41 du 31 octobre 2024.
  - **CM1** : nouveaux programmes EPS et Histoire-géographie (BO n° 22 du 28 mai 2026), LVER (BO n° 12 du 19 mars 2026), Sciences et technologie (BO n° 24 du 11 juin 2026). Français et Mathématiques relèvent du BO n° 16 du 17 avril 2025.
  - **CM2** : nouveaux programmes Français et Mathématiques (BO n° 16 du 17 avril 2025) ; conserve EPS, Histoire-géographie et LVER du BO n° 31 du 30 juillet 2020, et Sciences et technologie du BO n° 25 du 22 juin 2023.
  - **6e (destination passerelle CM2→6e)** : EMC (BO n° 24 du 13 juin 2024, nouveau en 6e), LVR (BO n° 21 du 21 mai 2026, nouveau), LVE (BO n° 22 du 29 mai 2025), Français et Mathématiques (BO n° 16 du 17 avril 2025), Sciences (BO n° 25 du 22 juin 2023), EPS et Histoire-géographie (BO n° 31 du 30 juillet 2020).
- **Contenus non vérifiés** : tout objectif dont les bornes fines dépendent d’une annexe PDF non encore inspectée reste à l’état `a_verifier_annexe` et demeure hors parcours publié.

## 3. Architecture technique imposée
- **Moteur graphique obligatoire** : **Phaser 4** (`npm install --save-exact phaser@4.3.0` à la première installation). Aucune dépendance Phaser 3, aucun CDN, vérification systématique dans `package.json`, `package-lock.json` et via `npm ls phaser`.
- **Front-end** : TypeScript strict, Vite, HTML sémantique, CSS responsive, Phaser 4 pour les scènes 2D, consignes/réponses/commandes dans le DOM accessible.
- **Back-end hôte** : Node.js LTS, Fastify, Zod (validation des entrées), SQLite (requêtes paramétrées, migrations, transactions). Build statique et API JSON servis sur la même origine.
- **Exploitation** : un seul joueur anonyme ; exécution sur PC hôte Windows ou Debian 13, navigateur local (`127.0.0.1` par défaut) ou réseau familial privé sur activation explicite ; fonctionnement 100 % hors Internet après installation ; zéro compte externe, zéro télémétrie, zéro IA en jeu.
- **Séparation des couches** : rendu (Phaser 4 + DOM), logique pédagogique pure (générateurs reproductibles par graine), contenus, progression adaptative, persistance.

## 4. Accessibilité et éthique
- Une tâche par écran, phrases courtes, police locale lisible (taille initiale 20 px, interligne 1,5, espacement réglable), contraste vérifié, focus visible, grandes commandes.
- Mode calme, réduction des mouvements, sons désactivables, alternative au glisser-déposer, utilisation complète au clavier, à la souris et au toucher.
- Aucune information codée par la couleur ou le son seuls.
- Audio français (`fr-FR`) rejouable, local, sans lire la réponse ni le contenu dont le décodage est évalué.
- Aucune vie perdue, aucune série quotidienne pénalisante, aucune récompense aléatoire, aucun classement, aucune publicité.

## 5. Qualité, tests et livraison
- **Tests unitaires et d’intégration** : Vitest (générateurs par graine, corrections, transitions, sauvegardes).
- **Tests bout-en-bout** : Playwright (parcours, clavier, reprise après redémarrage, perte de connexion, mode hors Internet).
- **Contrôle du référentiel** : `node scripts/verifier-couverture.mjs` vérifie les identifiants, sources manquantes, doublons et prérequis cycliques.

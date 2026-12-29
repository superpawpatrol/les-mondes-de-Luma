# 02 — Spécification fonctionnelle « Les Mondes de Luma »

## 1. Univers et promesse pédagogique
*Les Mondes de Luma* est un ensemble de jeux web éducatifs en français (CP au CM2) où l’enfant aide Luma à explorer et restaurer des mondes thématiques en mobilisant directement la compétence visée (construire, classer, mesurer, lire, calculer, déduire).

## 2. Boucle de session par défaut
1. **Objectif visible** : présentation courte de la mission et de la compétence travaillée.
2. **Démonstration courte** : un exemple animé/guidé avant le premier défi.
3. **Mission jouable** : 5 défis reproductibles par graine, en 3 à 5 minutes, **sans limite de temps**.
4. **Évolution du décor** : le décor Phaser 4 évolue entre les défis, jamais pendant le raisonnement.
5. **Fin satisfaisante** : synthèse valorisant la stratégie et les progrès personnels, sans score punitif.
6. **Contrôle continu** : pause, reprise et sortie possibles à tout instant, avec sauvegarde immédiate après chaque réponse et à la pause.

## 3. Apprentissage adaptatif et suivi
- **Progression didactique** : manipulation -> représentation -> abstraction.
- **Boucle d’erreur bienveillante** : 1) indice ciblé -> 2) nouvel essai -> 3) démonstration guidée -> 4) exercice analogue. Les réussites sont également expliquées.
- **Suivi par compétence** : distinction entre première réponse autonome, réussite aidée et correction montrée ; révisions espacées et vérification différée sur un autre exemple ; aucune perte d’acquis après une absence.
- **Seuils** : tous les seuils adaptatifs sont paramétrables, documentés comme hypothèses et testables.
- **Bilan adulte** : vue simple affichant réussites, difficultés observées et prochaine activité conseillée, sans diagnostic médical ou scolaire.

## 4. Passerelles facultatives « En route vers… »
- Cinq passerelles prévues : `CP->CE1`, `CE1->CE2`, `CE2->CM1`, `CM1->CM2`, `CM2->6e` (référencées dans `specs/passerelles.csv`).
- Chaque passerelle présente la nouveauté du programme de destination via un **exemple guidé**, suivi d’une **tâche autonome**.
- Les résultats des passerelles sont isolés du bilan courant et l’enfant peut revenir librement à son niveau initial à tout moment.

## 5. Persistance, export et résilience
- Sauvegarde transactionnelle SQLite sur l’hôte après chaque réponse et à la pause, avec protection contre les doubles validations et écrasements entre appareils.
- Signalement explicite de tout échec d’enregistrement avec possibilité de réessayer sans perdre la réponse saisie.
- Export local, restauration validée (schéma Zod) et confirmation explicite avant tout effacement.

## 6. Statut du catalogue de jeux
Aucun jeu n’est encore implémenté à ce jalon. Tous les objectifs de `specs/couverture.csv` portent temporairement `jeu_responsable=NON_ATTRIBUE` et `etat=a_verifier_annexe` ou `planifie`, afin de signaler explicitement les domaines sans propriétaire avant le démarrage du premier lot de développement.

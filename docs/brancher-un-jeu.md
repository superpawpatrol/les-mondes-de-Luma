# Comment brancher un nouveau jeu dans « Les Mondes de Luma »

1. **Vérifier le référentiel** : identifiez l'identifiant stable dans `specs/couverture.csv` (ou `specs/passerelles.csv`) et assurez-vous que les bornes du BO sont vérifiées.
2. **Créer la logique pédagogique pure** : écrivez un générateur reproductible par graine (`seed`) et sa fonction de correction avec tests Vitest.
3. **Créer la scène Phaser 4** : implémentez une sous-classe de `Phaser.Scene` dans `packages/client/src/scenes/` en utilisant exclusivement les API Phaser 4 (sans CDN, consignes et réponses dans le DOM accessible).
4. **Enregistrer le jeu** : déclarez le `GameDescriptor` dans `GameRegistry` (`packages/client/src/core/registry.ts`) en précisant `horsBilan` et `sensitiveModule`.
5. **Mettre à jour la matrice** : renseignez `jeu_responsable` dans `specs/couverture.csv` et lancez `npm run check:couverture` puis `npm run check:phaser`.

# Fiche familiale — J01 • L’Archipel des Nombres (CP à CM2)

Cette fiche accompagne les familles utilisant **Les Mondes de Luma** hors ligne sur un ordinateur Windows ou Debian 13.

## 1. Mission concrète selon la classe
- **CP** : constituer `47` avec des sacs de 10 et des cristaux, comparer et placer sur une piste jusqu'à `100` (sans exiger la lecture autonome).
- **CE1** : livrer `243` (accepter `24 sacs + 3 cristaux` en libre, puis regrouper en `2 coffres + 4 sacs + 3 cristaux`), lire `304`, ranger et graduer jusqu'à `1 000`.
- **CE2** : franchir `1 000` (`10 coffres = 1 caisse`) et repérer `4 050` sur une droite jusqu'à `10 000`.
- **CM1** : lire, écrire et encadrer `405 070` parmi les entiers jusqu'à `999 999`.
- **CM2** : comparer les populations fictives de ports jusqu'à `999 999 999` (+ passerelle facultative 6e sur le milliard, hors bilan).

## 2. Rôle de l'adulte
- **Aucun chronomètre, aucune pénalité** : l'enfant peut mettre en pause, passer un défi ou utiliser les aides audio `fr-FR` librement.
- **Accompagner la verbalisation** : demander « Comment sais-tu que 10 sacs font 1 coffre ? » plutôt que de donner la réponse.
- **Compléter hors écran** : utiliser les fiches imprimables (`docs/fiches/j01-*-fiche-imprimable.md`) avec de vrais jetons, des ardoises ou des bandes graduées.

## 3. Interpréter le bilan (sans diagnostic)
Le bilan distingue trois états par compétence :
- **Autonome** : réussite au premier essai sans aide.
- **Aidée** : réussite après indice ou démonstration.
- **Correction montrée** : la solution a été expliquée ; une révision espacée sera proposée plus tard.

Ce bilan sert uniquement à choisir la prochaine activité. **Il ne constitue jamais un diagnostic scolaire ou médical.**

## 4. Limites connues (version 1.0 partielle)
- Les 5 niveaux (`CP` à `CM2`) et les 5 passerelles sont implémentés et couverts par tests dans `@luma/shared`, mais le sélecteur visuel multi-classes dans l'interface navigateur (`mountJ01Dom.ts`) reste à finaliser.
- La validation finale des apprentissages repose toujours sur l'observation humaine (gestes, échanges oraux, productions sur papier).

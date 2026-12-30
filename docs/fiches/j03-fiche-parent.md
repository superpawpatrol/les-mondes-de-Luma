# Fiche familiale (Parent / Adulte) — J03 • La Pâtisserie des Fractions

## 1. Mission concrète du jeu
Dans **La Pâtisserie des Fractions**, votre enfant prépare des commandes de galettes, biscuits et rubans de pâte du **CP au CM2** (avec passerelles facultatives « En route vers… » jusqu’à la 6e). Il manipule trois ateliers complémentaires :
- **La table des partages** : distribuer équitablement des biscuits entiers au CP (sans notation fractionnaire), puis découper des galettes de **même taille** en parts égales, former `3/4`, reconstituer `1` unité et dépasser l’unité (`5/4 = 1 + 1/4`).
- **Le ruban de mesure** : mesurer une longueur avec une bande fractionnée, placer des fractions puis des décimaux sur une graduation et comparer par superposition.
- **Le livre des équivalences** : relier fractions simples, fractions décimales (dixièmes, centièmes) et écritures à virgule dans une recette (`1/2 = 5/10 = 50/100 = 0,5 = 0,50`).

## 2. Rôle de l’adulte (sans pression ni notation)
- **Séances courtes** : 5 défis (3 à 5 minutes), sans chronomètre, sans vies perdues, avec pause et sortie libres à tout instant.
- **Vérifier le piège des parts inégales** : au CE1–CE2, demandez à votre enfant de vérifier si les morceaux ont bien la **même taille** avant de dire « trois quarts ». Trois morceaux sur quatre de tailles différentes ne font jamais `3/4`.
- **Relier à la vie réelle** : utilisez les 5 fiches imprimables (`docs/fiches/j03-cp-imprimable.md` à `docs/fiches/j03-cm2-imprimable.md`) pour plier de vraies bandes de papier identiques ou lire un verre doseur (`0,5 L = 50 cL`).
- **Accessibilité** : activez librement le mode calme, la police agrandie (dès 20 px), la navigation au clavier ou la lecture audio locale `fr-FR` (elle n’annonce jamais la réponse).

## 3. Interpréter le bilan sans diagnostic
Le bilan adulte distingue trois états pour chaque compétence, sans jamais pénaliser la lenteur :
1. **Réussite autonome** : l’enfant a réussi dès le premier essai.
2. **Réussite aidée** : l’enfant a réussi après un indice ciblé (ex. `parts_inegales`, `comptage_traits_au_lieu_intervalles`, `confusion_dixieme_centieme`, `comparaison_partie_decimale_comme_entier`).
3. **Correction montrée** : la solution a été expliquée ; un exercice analogue sera proposé ultérieurement par révision espacée.

*Les passerelles facultatives « En route vers… » sont strictement isolées (`horsBilan: true`) : elles ne modifient jamais le bilan de la classe en cours.*

## 4. Limites connues (version `0.3.0-j03` partielle)
- Les données sont stockées localement sur l’hôte (SQLite), sans compte externe ni télémétrie, et le jeu fonctionne sans Internet après installation.
- La validation finale sur les annexes PDF détaillées des BO n° 41 (2024) et n° 16 (2025) reste à confirmer par relecture humaine (`a_verifier_annexe`).
- Ce jeu est un outil d’entraînement familial qui ne remplace pas l’observation de l’enseignant ni les manipulations réelles sur papier ou en cuisine.

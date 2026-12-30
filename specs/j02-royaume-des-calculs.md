# J02 • Le Royaume des Calculs — Spécification (Jalon 0.1)

## 1. Identité et cadrage pédagogique (France 2026-2027)

- **Identifiant interne** : `J02-royaume-des-calculs`
- **Matière et domaine** : Mathématiques — Calcul (mental, en ligne, posé et instrumenté/vérifié)
- **Classes couvertes** : CP, CE1, CE2, CM1, CM2 + passerelle facultative « En route vers la 6e »
- **Moteur et socle** : Phaser 4 verrouillé sur `phaser@4.3.0` dans `packages/client/package.json` (sans CDN), TypeScript strict, Vite, DOM accessible, Fastify + Zod + SQLite, sans Internet après installation, compatibilité Windows et Debian 13.
- **Références officielles vérifiées (année scolaire 2026-2027)** :
  - **Cycle 2 (CP, CE1, CE2)** : Programme de mathématiques du cycle 2, **BO n° 41 du 31 octobre 2024** (NOR `MENE2415135A`, Annexe 4), en vigueur depuis la rentrée 2025-2026. URL : `https://www.education.gouv.fr/bo/2024/Hebdo41/MENE2415135A`
  - **Cycle 3 (CM1, CM2, 6e)** : Programme de mathématiques du cycle 3, **BO n° 16 du 17 avril 2025** (NOR `MENE2504620A`), en vigueur depuis la rentrée 2025-2026 en CM1 et 6e, et **nouveau à la rentrée 2026-2027 en CM2**. URL : `https://www.education.gouv.fr/bo/2025/Hebdo16/MENE2504620A`
- **Distinction des statuts** :
  - *Objectif annuel* : prescription de classe issue du BO en vigueur.
  - *Objectif de cycle* : attendu consolidé sur le cycle 2 ou le cycle 3.
  - *Exemple* : situation concrète ou donnée d’illustration (Éduscol / pistes proposées dans le cadrage, à valider sur annexe).
  - *Enrichissement / choix de conception* : mise en scène des automates, affichage des transformations intermédiaires, fiche d’atelier de calcul posé sur papier.
- **Limite documentaire** : les annexes PDF intégrales (repères fins P1–P5 par procédure et livrets d’accompagnement Éduscol par niveau) n’ont pas été dépouillées page par page dans cet environnement ; les entrées correspondantes restent marquées `a_verifier_annexe` dans `specs/couverture.csv` et `specs/passerelles.csv`. Joindre les annexes PDF du BO n° 41 (2024) et du BO n° 16 (2025) pour clore la vérification fine par période.

## 2. Univers, boucle de jeu et règle spécifique prioritaire

- **Univers** : Dans **Le Royaume des Calculs**, l’enfant répare des automates mécaniques en choisissant une stratégie de calcul adaptée. Chaque étape de calcul actionne des engrenages et affiche **les transformations intermédiaires** (arbres à calcul, décompositions, retenues, restes) dans la scène 2D Phaser 4, tandis que les consignes, saisies et commandes restent dans le DOM accessible.
- **Atelier de calcul posé sur papier** : dès le CE1 (addition/soustraction) puis CE2–CM2 (multiplication, division, décimaux), un mode dédié invite l’enfant à poser l’opération sur papier/ardoise, puis à saisir ou vérifier les retenues, résultats intermédiaires et le résultat final à l’écran.
- **Boucle par défaut** : 5 défis en 3 à 5 minutes, sans limite de temps, pause/reprise/sortie à tout instant, aucune vie perdue, aucun classement, aucune publicité ni télémétrie.
- **Règle spécifique prioritaire** :
  - **Équivalence des stratégies** : accepter toute décomposition mathématiquement valide (ex. pour `38 + 25`, accepter `38 + 20 + 5` ET `40 + 23` ET `30 + 20 + 8 + 5`).
  - **Contrôles mathématiques stricts** : vérifier explicitement les **retenues**, les **passages de dizaines** (et centaines/milliers), la condition **reste strictement inférieur au diviseur** (`0 <= reste < diviseur`) et **l’exclusion absolue de la division par zéro** (`diviseur === 0` interdit dans les générateurs et rejeté avec explication si saisi).
  - **Séparation exactitude / procédure observée** : chaque réponse enregistre séparément :
    1. `exactitude` : résultat final exact ou erroné ;
    2. `procedure_observee` : stratégie effectivement utilisée (`complement_10`, `decomposition_additive`, `compensation`, `calcul_pose`, `operation_inverse`, `ordre_de_grandeur`, `essai_erreur`) afin d’adapter l’indice et le bilan adulte sans jamais pénaliser une procédure valide différente de la procédure attendue.

## 3. Les trois ateliers

1. **Atelier 1 — « L’atelier des compléments »** : compléments à 10, 100, 1 000 ; passages de dizaines ; décompositions additives et soustractives ; transformations intermédiaires visibles (ex. `8 + 5 = 8 + 2 + 3 = 10 + 3 = 13`, `38 + 25 = 38 + 20 + 5` ou `40 + 23`).
2. **Atelier 2 — « La forge des opérations »** : groupes égaux et rangées, tables d’addition et de multiplication dans les deux sens, multiplication et division (entiers puis décimaux), calcul posé guidé + **atelier de calcul posé sur papier** avec vérification des retenues et des restes.
3. **Atelier 3 — « Le moteur à vérifier »** : comparaison entre calcul mental, calcul posé et estimation ; vérification par opération inverse ; contrôle d’opérations déjà effectuées par un automate (entiers et décimaux) ; explication d’un ordre de grandeur ; choix de procédure dans un problème inédit (passerelle 6e).

## 4. Carte des objectifs et des prérequis pour les trois ateliers

| Classe | ID S01 | Type | Objectifs couverts par J02 (3 ateliers) | Prérequis | Progression annuelle (P1–P5, à vérifier sur annexe) | Objectifs confiés à un autre module et liens |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **CP** | `MA-CP-CAL-01` | Objectif annuel | **Compléments** : former 10, mémoriser les sommes `< 10` puis dépassant 10 (`8 + 5 = 8 + 2 + 3`), ajouter/retirer unités et dizaines (≤ 100). **Forge** : explorer des groupes égaux, doubles/moitiés simples, addition par décomposition (arbre à calcul). **Moteur** : vérifier une somme ou un écart simple par recomptage ou décomposition. | `MA-CP-NUM-01` (numération ≤ 100) | P1 : sommes ≤ 10, compléments à 10 ; P2 : passage de la dizaine (`8 + 5`) ; P3 : additions/soustractions ≤ 59 ; P4–P5 : calculs ≤ 100, groupes égaux, doubles/moitiés. | Numération (`J01`, `MA-CP-NUM-01`), grandeurs/géométrie (`MA-CP-02`), problèmes de recherche complexes (futur module Résolution de problèmes). Lien : groupements par 10 de J01. |
| **CE1** | `MA-CE1-CAL-01` | Objectif annuel | **Compléments** : faire `38 + 25` par décomposition (`38 + 20 + 5` ou `40 + 23`), retirer `17` par étapes, compléments à la dizaine/centaine (champ ≤ 1 000). **Forge** : constituer quatre rangées de cinq (`4 × 5`), partager des jetons (sens de la division), tables d’addition et premières tables de multiplication (`×2, ×3, ×4, ×5, ×10`), addition/soustraction posées sur papier avec retenues. **Moteur** : vérifier une soustraction par addition, repérer une retenue oubliée. | `MA-CP-CAL-01`, `MA-CE1-NUM-01` | P1 : compléments à 10/100, additions ≤ 100 ; P2 : soustractions (`- 17`), addition posée ; P3 : rangées/multiplication (`4 × 5`), soustraction posée ; P4–P5 : partage de jetons, calculs ≤ 1 000. | Numération ≤ 1 000 (`J01`, `MA-CE1-NUM-01`), mesures/durées et fractions introductives (`MA-CE1-02`). Lien : échanges 10 unités = 1 dizaine de J01 = retenue. |
| **CE2** | `MA-CE2-CAL-01` | Objectif annuel | **Compléments** : compléments à 100 et 1 000, calcul mental additif/soustractif dans le champ ≤ 10 000, `×10, ×100`. **Forge** : mobiliser les tables d’addition et de multiplication **dans les deux sens** (`7 × 8 = 56` et `56 = 7 × ?`), multiplication posée (par 1 puis 2 chiffres) sur papier, division simple exacte ou avec reste (`r < d`). **Moteur** : comparer calcul mental, calcul posé et estimation ; choisir le mode le plus efficace. | `MA-CE1-CAL-01`, `MA-CE2-NUM-01` | P1 : révision tables et additions/soustractions ≤ 1 000 ; P2–P3 : tables complètes dans les deux sens, multiplication posée ; P4–P5 : champ ≤ 10 000, comparaison mental/posé/estimation, division simple. | Numération ≤ 10 000 (`J01`, `MA-CE2-NUM-01`), fractions simples (`MA-CE2-01`), périmètres/durées (`MA-CE2-02`). Lien : glissement de rangs `×10 / ×100`. |
| **CM1** | `MA-CM1-CAL-01` | Objectif annuel | **Compléments** : stratégies mentales sur grands entiers et premiers décimaux simples, distributivité implicite (`24 × 5 = 24 × 10 ÷ 2`). **Forge** : préparer des lots par multiplication ou division euclidienne (`D = d × q + r` avec `0 <= r < d`, `d ≠ 0`), calcul posé sur papier (addition/soustraction de décimaux, multiplication d’entiers, division euclidienne par 1 chiffre). **Moteur** : vérifier une division ou multiplication par **opération inverse**, contrôler `r < d`. | `MA-CE2-CAL-01`, `MA-CM1-NUM-01` | P1 : multiplication d’entiers, multiples/diviseurs ; P2–P3 : division euclidienne (`r < d`), préparation de lots ; P4–P5 : opérations sur décimaux simples, vérification par opération inverse. | Numération ≤ 999 999 (`J01`, `MA-CM1-NUM-01`), fractions/décimaux en numération (`MA-CM1-01`), aires/angles (`MA-CM1-02`). Lien : valeur positionnelle des dixièmes/centièmes. |
| **CM2** | `MA-CM2-CAL-01` | Objectif annuel (nouveau BO 2026-2027) | **Compléments** : calcul mental rapide sur entiers et décimaux (`×10, ×100, ×1 000`, `÷10, ÷100`, compléments à l’unité supérieure). **Forge** : opérations posées sur papier avec entiers et décimaux (addition, soustraction, multiplication d’un décimal par un entier ou deux décimaux selon annexe, division euclidienne et décimale avec `d ≠ 0`). **Moteur** : **contrôler des opérations** d’automates (entiers et décimaux) et **expliquer un ordre de grandeur** pour valider ou rejeter un résultat. | `MA-CM1-CAL-01`, `MA-CM2-NUM-01` | P1 : révision division euclidienne et décimaux ; P2–P3 : multiplication/division avec décimaux ; P4–P5 : contrôle d’erreurs (virgule, retenue, reste) et explication d’ordres de grandeur. | Numération ≤ 999 999 999 (`J01`, `MA-CM2-NUM-01`), proportionnalité et problèmes complexes (`MA-CM2-01`), volumes/conversions (`MA-CM2-02`). Lien : ordres de grandeur et proportionnalité. |
| **Passerelle 6e** | `PAS-CM2-6E-MA-CAL` | Passerelle facultative (cycle 3) | **Exemple guidé puis tâche autonome** : choisir une procédure de calcul (mental, posé, ordre de grandeur, opération inverse) avec des nombres décimaux dans un **problème inédit** multi-étapes (ex. budget de pièces d’automate). Résultats isolés du bilan CM2, retour libre au CM2. | `MA-CM2-CAL-01` | Facultatif « En route vers la 6e » (BO n° 16 du 17 avril 2025). | Pourcentages (`PAS-CM2-6E-MA`), fractions opérateurs, priorités opératoires de 6e. |

## 5. Interactions, erreurs typiques, ressources et preuves hors écran

- **Interactions accessibles** :
  - Clic, toucher et clavier complet (`Tab`, flèches, `Entrée`, `Espace`) ; toute action de regroupement ou de placement de retenue dispose d’une alternative par boutons (aucun glisser-déposer obligatoire).
  - Affichage pas à pas des **transformations intermédiaires** (ex. `38 + 25` → `[38 + 20 = 58]` → `[58 + 5 = 63]` ou `[38 + 2 = 40]` → `[40 + 23 = 63]`).
  - Police locale lisible (taille initiale ≥ 20 px, interligne 1,5, espacement réglable), mode calme, réduction des mouvements, sons désactivables, lecture audio `fr-FR` locale rejouable ne lisant jamais la réponse.
- **Erreurs typiques ciblées** :
  - **CP–CE1** : oubli de retenue ou retenue ajoutée deux fois ; erreur de passage de dizaine (`38 + 5 = 33` ou `42`) ; soustraction « du plus grand moins le plus petit » chiffre par chiffre (`32 - 17 = 25`).
  - **CE2** : confusion entre addition et multiplication ; tables sues dans un seul sens ; mauvaise estimation d’un ordre de grandeur.
  - **CM1–CM2** : **reste supérieur ou égal au diviseur** (`r >= d`) ; tentative de **division par zéro** ; non-alignement de la virgule en addition/soustraction de décimaux ; placement erroné de la virgule dans un produit ; confusion entre quotient entier et quotient décimal.
- **Ressources** :
  - Sprites SVG/PNG locaux d’automates, engrenages, jetons et cadrans ; polices locales embarquées ; effets sonores courts locaux et désactivables ; fichier `LICENSES.md` mis à jour avant toute livraison.
- **Preuves hors écran** :
  - **Atelier de calcul posé sur papier** : fiche imprimable par niveau (grilles d’alignement des rangs et virgules, cases de retenues, potence de division) réalisée sur papier ou ardoise, puis vérifiée avec l’automate ou un adulte.
  - Manipulation réelle de jetons / paquets (CP–CE1) pour groupes égaux et partages.
  - Verbalisation à l’oral d’un ordre de grandeur ou d’une stratégie mentale avec un adulte (CE2–CM2).

## 6. Scénarios de recette (avant le code)

1. **Vitest — Équivalence des stratégies et distinction exactitude / procédure** :
   - Sur `38 + 25` (CE1), soumettre la décomposition `38 + 20 + 5` retourne `{ exact: true, procedure_observee: 'decomposition_additive' }` ; soumettre `40 + 23` retourne `{ exact: true, procedure_observee: 'compensation' }`.
   - Un résultat final juste obtenu par une procédure valide différente n’est jamais marqué faux ; un résultat final faux avec une première étape juste distingue l’étape valide de l’erreur finale.
2. **Vitest — Retenues, passages de dizaines, reste et division par zéro** :
   - Vérifier la détection explicite d’une retenue oubliée (`38 + 25 = 53`) et d’une soustraction inversée (`32 - 17 = 25`).
   - En division euclidienne (CM1–CM2), rejeter tout couple `(q, r)` où `r >= diviseur` ou `r < 0` avec un indice ciblé (`reste_superieur_au_diviseur`).
   - Rejeter systématiquement toute génération ou saisie avec `diviseur === 0` (`division_par_zero_interdite`).
   - Vérifier la reproductibilité par graine (1 000 tirages par classe), les bornes du BO et l’unicité des choix.
3. **Playwright — Parcours 5 défis au clavier, transformations intermédiaires et hors ligne** :
   - Session complète CE1 et CM2 sans souris (navigation clavier), affichage lisible des transformations intermédiaires dans le DOM accessible, utilisation de l’atelier de calcul posé sur papier, sauvegarde SQLite après chaque réponse, reprise après rechargement et fonctionnement sans Internet.
4. **Playwright + Vitest — Passerelle 6e isolée** :
   - Exemple guidé puis tâche autonome de choix de procédure avec décimaux dans un problème inédit (`PAS-CM2-6E-MA-CAL`), sans modification du bilan CM2, avec retour libre au CM2.

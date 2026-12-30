# J03 • La Pâtisserie des Fractions — Spécification (Jalon 0.1)

## 1. Identité et cadrage pédagogique (France 2026-2027)

- **Identifiant interne** : `J03-patisserie-des-fractions`
- **Matière et domaine** : Mathématiques — Fractions et nombres décimaux
- **Classes couvertes** : CP, CE1, CE2, CM1, CM2 + passerelle facultative « En route vers la 6e »
- **Moteur et socle** : Phaser 4 verrouillé sur `phaser@4.3.0` dans `packages/client/package.json` (sans CDN), TypeScript strict, Vite, DOM accessible, Fastify + Zod + SQLite, sans Internet après installation, compatibilité Windows et Debian 13.
- **Références officielles vérifiées (année scolaire 2026-2027)** :
  - **Cycle 2 (CP, CE1, CE2)** : Programme de mathématiques du cycle 2, **BO n° 41 du 31 octobre 2024** (NOR `MENE2415135A`, Annexe 4), en vigueur depuis la rentrée 2025-2026. URL : `https://www.education.gouv.fr/bo/2024/Hebdo41/MENE2415135A` (vérifié sur [Éduscol Cycle 2](https://eduscol.education.gouv.fr/4347/enseigner-au-cycle-2)).
  - **Cycle 3 (CM1, CM2, 6e)** : Programme de mathématiques du cycle 3, **BO n° 16 du 17 avril 2025** (NOR `MENE2504620A`), en vigueur depuis la rentrée 2025-2026 en CM1 et 6e, et **nouveau à la rentrée 2026-2027 en CM2**. URL : `https://www.education.gouv.fr/bo/2025/Hebdo16/MENE2504620A` (vérifié sur [Éduscol Cycle 3](https://eduscol.education.gouv.fr/4356/enseigner-au-cycle-3)).
- **Distinction des statuts** :
  - *Objectif annuel* : prescription de classe issue du BO en vigueur.
  - *Objectif de cycle* : attendu consolidé sur le cycle 2 ou le cycle 3.
  - *Exemple* : situation concrète ou donnée d’illustration (Éduscol / pistes proposées dans le cadrage, à valider sur annexe).
  - *Enrichissement / choix de conception* : mise en scène de la pâtisserie, découpe de galettes identiques, superposition de bandes-unités, carnet de recettes.
- **Limite documentaire** : les annexes PDF intégrales (repères fins P1–P5, liste exacte des dénominateurs attendus par période et livrets d’accompagnement Éduscol par niveau) n’ont pas été dépouillées page par page dans cet environnement ; les entrées correspondantes restent marquées `a_verifier_annexe` dans `specs/couverture.csv` et `specs/passerelles.csv`. Joindre les annexes PDF du BO n° 41 (2024) et du BO n° 16 (2025) pour clore la vérification fine par période.

## 2. Univers, boucle de jeu et règle spécifique prioritaire

- **Univers** : Dans **La Pâtisserie des Fractions**, l’enfant prépare des commandes de galettes, biscuits et rubans de pâte. Il découpe des galettes de **même taille**, déplace les parts puis **superpose des bandes** pour justifier une comparaison ou une équivalence dans la scène 2D Phaser 4, tandis que les consignes, saisies et commandes restent dans le DOM accessible.
- **Boucle par défaut** : 5 défis en 3 à 5 minutes, sans limite de temps, pause/reprise/sortie à tout instant, aucune vie perdue, aucun classement, aucune publicité ni télémétrie.
- **Règle spécifique prioritaire** :
  - **Refus des parts inégales** : refuser systématiquement trois morceaux sur quatre de tailles inégales comme preuve de trois quarts (`3/4`). Le moteur vérifie l’égalité stricte des aires/longueurs des parts issues de la même unité.
  - **Même unité de référence** : toute comparaison ou addition de fractions porte sur des galettes ou bandes de **même unité de référence** (même diamètre ou même longueur unitaire `1 u`), affichée de manière explicite et vérifiable par superposition.
  - **Arithmétique exacte** : calculer exclusivement par **entiers et fractions exactes** (`{ num: number, den: number }`, `den > 0`, PGCD / forme irréductible interne), sans flottants binaires IEEE 754 pour les tests d’égalité ou de comparaison.
  - **Écritures décimales équivalentes** : accepter `0,5` et `0,50` (ainsi que `1,2` et `1,20`, ou `0.5` si saisi au clavier numérique tout en affichant la virgule française) lorsque pertinent pour la compétence évaluée, en séparant la valeur exacte de la précision demandée.

## 3. Les trois ateliers

1. **Atelier 1 — « La table des partages »** : partage équitable d’objets discrets entiers sans notation fractionnaire (CP) ; découpe de galettes identiques en parts égales, reconnaissance de parts égales vs inégales, formation de fractions (`3/4`) et reconstitution de l’unité (CE1) ; construction de quantités supérieures à l’unité (`5/4 = 1 + 1/4`) et partages guidés menant à la fraction quotient (CM1, passerelle 6e).
2. **Atelier 2 — « Le ruban de mesure »** : mesure d’une longueur de pâte ou de ruban à l’aide d’une bande-unité fractionnée, report et superposition de bandes de même unité, placement de fractions puis de nombres décimaux sur une demi-droite graduée (CE2, CM1, CM2).
3. **Atelier 3 — « Le livre des équivalences »** : mise en relation d’écritures multiples d’une même quantité dans une recette (fraction simple, fraction décimale, décomposition entier + fraction, écriture à virgule), comparaison par superposition de bandes et justification (`1/2 = 5/10 = 50/100 = 0,5 = 0,50`) (CM1, CM2, passerelle 6e).

## 4. Carte des objectifs et des prérequis pour les trois ateliers

| Classe | ID S01 | Type | Objectifs couverts par J03 (3 ateliers) | Prérequis | Progression annuelle (P1–P5, à vérifier sur annexe) | Objectifs confiés à un autre module et liens |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **CP** | `MA-CP-FRA-01` | Objectif annuel | **Table des partages** : distribuer équitablement des objets entiers (ex. huit biscuits entiers à deux personnages, ou partages en 2 ou 4 parts égales de petites collections), **sans notation fractionnaire**, vérifier l’égalité des parts obtenues. **Ruban** : comparer des longueurs par superposition directe (plus long, plus court, même longueur). **Livre** : non activé (hors programme CP). | `MA-CP-NUM-01` (dénombrement ≤ 100) | P1–P2 : égalité de deux collections, doubles/moitiés manipulés ; P3–P4 : partage équitable en 2 puis en 4 sans reste (ex. 8 biscuits pour 2) ; P5 : réinvestissement sur petites collections et bandes identiques. | Numération (`J01`, `MA-CP-NUM-01`), calcul additif et groupes égaux (`J02`, `MA-CP-CAL-01`), mesures/géométrie (`MA-CP-02`). Lien : doubles et moitiés de J02. |
| **CE1** | `MA-CE1-FRA-01` | Objectif annuel | **Table des partages** : former trois quarts (`3/4`) d’une galette, **reconnaître les parts égales** (et rejeter les découpes inégales), reconstituer une unité (`4/4 = 1`, `2/2 = 1`), utiliser les fractions unitaires et usuelles simples (demis, tiers, quarts, etc. selon annexe). **Ruban** : plier ou juxtaposer des bandes égales pour retrouver l’unité. **Livre** : associer nom verbal (« trois quarts »), représentation partagée et écriture fractionnaire introduite. | `MA-CP-FRA-01`, `MA-CE1-NUM-01` | P1–P2 : partage de l’unité en parts égales (demis, quarts), rejet des parts inégales ; P3–P4 : nommer et former `3/4`, reconstituer `1` ; P5 : comparaison simple de fractions de même dénominateur ou unitaires sur même unité. | Numération ≤ 1 000 (`J01`), calcul mental/posé (`J02`), mesures usuelles et géométrie (`MA-CE1-02`). Lien : partage de jetons de J02. |
| **CE2** | `MA-CE2-FRA-01` | Objectif annuel | **Table des partages** : fractions inférieures ou égales à l’unité (dénominateurs usuels du cycle 2 selon annexe), recomposition de l’unité et comparaison sur même galette. **Ruban de mesure** : **mesurer une longueur avec une bande fractionnée** et **placer les fractions prévues sur une graduation** (demi-droite graduée). **Livre des équivalences** : premières équivalences visuelles par superposition de bandes (`1/2 = 2/4`, `2/2 = 4/4 = 1`). | `MA-CE1-FRA-01`, `MA-CE2-NUM-01` | P1–P2 : consolidation parts égales et fractions ≤ 1 ; P3 : mesure de longueurs par bande-unité fractionnée ; P4–P5 : placement sur graduation et premières équivalences par superposition. | Numération ≤ 10 000 (`J01`), tables et multiplication (`J02`), périmètres et durées (`MA-CE2-02`). Lien : repérage sur droite graduée de J01. |
| **CM1** | `MA-CM1-FRA-01` | Objectif annuel | **Table des partages** : **construire une quantité supérieure à l’unité** (`5/4 = 1 + 1/4`, `13/10 = 1 + 3/10`), encadrer une fraction entre deux entiers consécutifs. **Ruban de mesure** : repérer et placer fractions simples, fractions décimales (dixièmes, centièmes) et premiers décimaux sur une demi-droite graduée. **Livre des équivalences** : **relier dixièmes, centièmes et écriture décimale** (`3/10 = 0,3`, `5/10 = 50/100 = 0,5 = 0,50`, `1 + 2/10 + 5/100 = 1,25`). | `MA-CE2-FRA-01`, `MA-CM1-NUM-01` | P1–P2 : fractions `> 1`, décomposition `entier + fraction < 1` ; P3 : fractions décimales (dixièmes, centièmes) ; P4–P5 : passage à l’écriture à virgule, repérage et comparaisons simples. | Grands entiers (`J01`), multiplication/division euclidienne (`J02`), aires et angles (`MA-CM1-02`). Lien : valeur positionnelle décimale et échanges par 10 de J01. |
| **CM2** | `MA-CM2-FRA-01` | Objectif annuel (nouveau BO 2026-2027) | **Table des partages** : composer, décomposer et additionner des fractions de même dénominateur ou liées dans une recette (avec même unité). **Ruban de mesure** : placer, intercaler et encadrer des nombres décimaux (jusqu’aux millièmes selon annexe) sur une graduation zoomable. **Livre des équivalences** : **comparer des décimaux** (ex. `0,5` vs `0,45` vs `0,50`) et **relier plusieurs écritures d’une quantité dans une recette** (fraction, somme d’entier et fractions décimales, écriture décimale). | `MA-CM1-FRA-01`, `MA-CM2-NUM-01` | P1–P2 : consolidation fractions décimales et écriture à virgule ; P3 : comparaison, rangement et intercalation de décimaux ; P4–P5 : équivalences multiples dans des recettes et problèmes de mesures. | Grands entiers (`J01`), opérations posées sur décimaux (`J02`, `MA-CM2-CAL-01`), proportionnalité et volumes (`MA-CM2-01`, `MA-CM2-02`). Lien : opérations sur décimaux de J02. |
| **Passerelle 6e** | `PAS-CM2-6E-MA-FRA` | Passerelle facultative (cycle 3) | **Exemple guidé puis tâche autonome** : **interpréter une fraction comme quotient** dans un partage guidé (ex. partager équitablement 3 galettes entre 4 personnages donne `3/4` de galette chacun, car `4 × 3/4 = 3`), puis transférer sur 3 partages nouveaux (`a` galettes pour `b` personnages). Résultats isolés du bilan CM2, retour libre au CM2. | `MA-CM2-FRA-01`, `MA-CM2-CAL-01` | Facultatif « En route vers la 6e » (BO n° 16 du 17 avril 2025). | Pourcentages (`PAS-CM2-6E-MA`), calcul littéral/priorités et opérations sur fractions de dénominateurs quelconques au collège. |

## 5. Interactions, erreurs typiques, ressources et preuves hors écran

- **Interactions accessibles** :
  - Clic, toucher et clavier complet (`Tab`, flèches, `Entrée`, `Espace`) ; boutons dédiés pour découper une galette en `n` parts égales, sélectionner/déplacer une part vers une assiette, et **superposer** deux bandes-unités sans glisser-déposer obligatoire.
  - Affichage simultané de l’unité de référence (`1 galette` / `1 bande-unité`) pour empêcher toute comparaison sur des unités de tailles différentes.
  - Police locale lisible (taille initiale ≥ 20 px, interligne 1,5, espacement réglable), mode calme, réduction des mouvements, sons désactivables, lecture audio `fr-FR` locale rejouable ne lisant jamais la réponse.
- **Erreurs typiques ciblées** :
  - **CP** : partage inéquitable (un personnage a plus de biscuits que l’autre) ; oubli de distribuer tous les biscuits.
  - **CE1** : accepter **3 morceaux sur 4 de tailles inégales** comme `3/4` ; confondre numérateur et dénominateur ; croire que `1/4 > 1/2` parce que `4 > 2`.
  - **CE2** : compter les traits (graduations) au lieu des intervalles sur la droite graduée ; changer de bande-unité en cours de mesure.
  - **CM1** : bloquer devant une fraction supérieure à `1` (`5/4` jugé « impossible ») ; écrire `3/10 = 3,10` ou `1 + 5/100 = 1,5`.
  - **CM2** : comparer les parties décimales comme des entiers (`0,45 > 0,5` parce que `45 > 5`) ; croire que `0,5` et `0,50` sont deux quantités différentes ; oublier la même unité de référence.
  - **Passerelle 6e** : confondre « partager 3 galettes entre 4 » (`3/4`) et « partager 4 galettes entre 3 » (`4/3`).
- **Ressources** :
  - Sprites SVG/PNG locaux de galettes, biscuits, assiettes, bandes-unités graduées et pages de carnet de recettes ; polices locales embarquées ; effets sonores courts locaux et désactivables ; fichier `LICENSES.md` mis à jour avant toute livraison.
- **Preuves hors écran** :
  - **CP–CE1** : pliage réel de bandes de papier de même longueur en 2 puis en 4, et distribution de vrais jetons/biscuits avec un adulte.
  - **CE2** : mesure d’un objet de la maison avec une bande-unité en papier pliée en quarts ou huitièmes.
  - **CM1–CM2** : lecture d’une vraie recette (verre doseur, masse en g/kg, `0,5 L = 50 cL`) et justification orale de l’égalité `0,5 = 0,50` avec un adulte.

## 6. Scénarios de recette (avant le code)

1. **Vitest — Refus des parts inégales et conservation de l’unité de référence** :
   - Sur CE1, une galette découpée en 4 parts de tailles `[0.15, 0.25, 0.25, 0.35]` avec 3 parts sélectionnées est **systématiquement rejetée** comme preuve de `3/4`, avec un indice ciblé (`parts_inegales`).
   - Deux fractions issues d’unités de tailles différentes ne peuvent pas être comparées directement sans ramenée à la même unité de référence (`unite_reference_differente`).
2. **Vitest — Arithmétique exacte et équivalences décimales (`0,5` / `0,50`)** :
   - Toutes les opérations internes utilisent des entiers et fractions exactes (`{ num, den }`, `den > 0`), sans dérive flottante (`1/10 + 2/10 === 3/10` exact).
   - En CM1–CM2, `0,5` et `0,50` (ainsi que `5/10` et `50/100` selon le format attendu) sont reconnus comme quantités égales ; le piège `0,45 > 0,5` est détecté avec indice ciblé (`comparaison_partie_decimale_comme_entier`).
   - Reproductibilité par graine (1 000 tirages par classe), respect strict des bornes du BO et unicité des choix.
3. **Playwright — Parcours 5 défis au clavier, superposition de bandes et hors ligne** :
   - Session complète CE1 (table des partages) et CM2 (ruban de mesure + livre des équivalences) sans souris (navigation clavier), superposition visuelle et textuelle des bandes dans le DOM accessible, sauvegarde SQLite après chaque réponse, reprise après rechargement et fonctionnement sans Internet.
4. **Playwright + Vitest — Passerelle 6e isolée (`PAS-CM2-6E-MA-FRA`)** :
   - Exemple guidé puis tâche autonome d’interprétation de la fraction comme quotient (`3` galettes pour `4` personnages → `3/4`), sans modification du bilan CM2, avec retour libre au CM2.

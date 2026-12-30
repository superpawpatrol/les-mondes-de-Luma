# J04 • Les Architectes du Cristal — Spécification (Jalon 0.1)

## 1. Identité et cadrage pédagogique (France 2026-2027)

- **Identifiant interne** : `J04-architectes-du-cristal`
- **Matière et domaine** : Mathématiques — Espace et géométrie
- **Classes couvertes** : CP, CE1, CE2, CM1, CM2 + passerelle facultative « En route vers la 6e »
- **Moteur et socle** : Phaser 4 verrouillé sur `phaser@4.3.0` dans `packages/client/package.json` (sans CDN), TypeScript strict, Vite, DOM accessible, Fastify + Zod + SQLite, sans Internet après installation, compatibilité Windows et Debian 13.
- **Références officielles vérifiées (année scolaire 2026-2027)** :
  - **Cycle 2 (CP, CE1, CE2)** : Programme de mathématiques du cycle 2, **BO n° 41 du 31 octobre 2024** (NOR `MENE2415135A`, Annexe 4), en vigueur depuis la rentrée 2025-2026. URL : `https://www.education.gouv.fr/bo/2024/Hebdo41/MENE2415135A` (vérifié sur [Éduscol Cycle 2](https://eduscol.education.gouv.fr/4347/enseigner-au-cycle-2)).
  - **Cycle 3 (CM1, CM2, 6e)** : Programme de mathématiques du cycle 3, **BO n° 16 du 17 avril 2025** (NOR `MENE2504620A`), en vigueur depuis la rentrée 2025-2026 en CM1 et 6e, et **nouveau à la rentrée 2026-2027 en CM2**. URL : `https://www.education.gouv.fr/bo/2025/Hebdo16/MENE2504620A` (vérifié sur [Éduscol Cycle 3](https://eduscol.education.gouv.fr/4356/enseigner-au-cycle-3)).
- **Distinction des statuts** :
  - *Objectif annuel* : prescription de classe issue du BO en vigueur.
  - *Objectif de cycle* : attendu consolidé sur le cycle 2 ou le cycle 3.
  - *Exemple* : situation concrète ou donnée d’illustration (Éduscol / pistes proposées dans le cadrage, à valider sur annexe).
  - *Enrichissement / choix de conception* : univers du palais de cristal à reconstruire à partir de plans et de messages, fiches de manipulation papier systématiques.
- **Limite documentaire** : les annexes PDF intégrales (repères fins P1–P5, liste exacte des solides et patrons par période, formulations exactes du vocabulaire géométrique attendu par niveau) n’ont pas été dépouillées page par page dans cet environnement ; les entrées correspondantes restent marquées `a_verifier_annexe` dans `specs/couverture.csv` et `specs/passerelles.csv`. Joindre les annexes PDF du BO n° 41 (2024) et du BO n° 16 (2025) pour clore la vérification fine par période.

## 2. Univers, boucle de jeu et règle spécifique prioritaire

- **Univers** : Dans **Les Architectes du Cristal**, l’enfant reconstruit les ailes d’un palais de cristal à partir de plans, de croquis et de messages codés. Chaque défi consiste à lire, coder, trier, tracer ou vérifier une figure ou un solide dans la scène 2D Phaser 4, tandis que les consignes, contrôles d’instruments, messages et validations restent dans le DOM accessible.
- **Boucle par défaut** : 5 défis en 3 à 5 minutes, sans limite de temps, pause/reprise/sortie à tout instant, aucune vie perdue, aucun classement, aucune publicité ni télémétrie.
- **Règle spécifique prioritaire** :
  - **Rotations et orientations inhabituelles** : tester systématiquement les figures et angles droits dans des orientations non prototypiques (ex. carré posé sur une pointe / tourné de 45°, triangle rectangle dont l’hypoténuse est horizontale, axe de symétrie oblique ou horizontal).
  - **Symétrie et précision au zoom** : fournir un zoom précis sur le plan/quadrillage avec tolérance documentée et vérification exacte des coordonnées/distances.
  - **Plusieurs constructions valides** : accepter toute construction ou programme géométriquement équivalent (ex. ordre différent de tracé de deux côtés, choix d’un autre sommet de départ, plusieurs parcours valides sur quadrillage ou plusieurs patrons valides d’un même cube).
  - **Distinction écran vs instruments réels** : une figure reconnue ou construite à l’écran **ne valide jamais** le maniement physique du compas, de l’équerre ou de la règle. Toute construction numérique nécessitant des instruments est associée à une **fiche de manipulation sur papier** et tracée séparément dans le bilan adulte.

## 3. Les trois ateliers

1. **Atelier 1 — « Le plan perdu »** : repérage et codage/décodage d’un parcours sur quadrillage (CP), reproduction d’une façade sur quadrillage (CE1), rédaction et lecture de messages pour décrire une figure à un partenaire (CE2), tracé de droites parallèles et perpendiculaires et exécution de programmes de construction (CM1, CM2), exploration des points équidistants de deux tours pour découvrir la médiatrice (passerelle 6e).
2. **Atelier 2 — « Les miroirs du palais »** : tri de formes planes dans toutes orientations (CP), repérage d’angles droits et recherche d’axes de symétrie par pliage (CE1), reconnaissance et propriétés de figures planes et symétrie axiale sur quadrillage (CE2), complétion d’une figure symétrique par rapport à un axe vertical, horizontal ou oblique (CM1, CM2).
3. **Atelier 3 — « Le chantier sur papier »** : reconnaissance de solides manipulés et association objet réel / solide usuel (CP), reconnaissance de solides à partir de leurs faces et empreintes (CE1, CE2), étude et validation de patrons de solides usuels (CM1), écriture puis exécution d’un programme de construction complet avec règle, équerre et compas sur fiche papier imprimable associée (CM2) ; liaison explicite vers les preuves hors écran.

## 4. Carte des objectifs et des prérequis pour les trois ateliers

| Classe | ID S01 | Type | Objectifs couverts par J04 (3 ateliers) | Prérequis | Progression annuelle (P1–P5, à vérifier sur annexe) | Objectifs confiés à un autre module et liens |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **CP** | `MA-CP-GEO-01` | Objectif annuel | **Le plan perdu** : **suivre un parcours quadrillé** (avancer, tourner, repérer une case/nœud), coder un déplacement court. **Les miroirs du palais** : **trier des formes** planes usuelles (carré, rectangle, triangle, disque) y compris en **orientations inhabituelles** (carré tourné à 45°), alignement de points. **Le chantier sur papier** : **reconnaître des solides manipulés** (cube, pavé droit, boule, cylindre, cône, pyramide selon annexe) et associer une fiche de manipulation réelle. | `MA-CP-NUM-01` (dénombrement pour compter les pas) | P1–P2 : repérage spatial et tri de formes en orientations variées ; P3–P4 : parcours sur quadrillage et solides manipulés ; P5 : alignements et reproduction très simple sur quadrillage. | Numération (`J01`), calcul (`J02`), partages (`J03`), longueurs/masses/monnaie (`MA-CP-02` grandeurs). Lien : repérage spatial en QLM/HG (`HG-CP-01`). |
| **CE1** | `MA-CE1-GEO-01` | Objectif annuel | **Le plan perdu** : **reproduire une façade sur quadrillage** (nœuds ou cases), coder et décoder un déplacement. **Les miroirs du palais** : **repérer un angle droit** (y compris dans des figures tournées) avec gabarit/équerre, **chercher une symétrie par pliage** (axe vertical/horizontal) et reconnaître des figures planes par leurs propriétés simples. **Le chantier sur papier** : distinguer faces planes/courbes des solides usuels et réaliser le pliage réel sur papier. | `MA-CP-GEO-01`, `MA-CE1-NUM-01` | P1–P2 : reproduction sur quadrillage et alignements ; P3 : repérage d’angles droits (gabarit/équerre) en orientations inhabituelles ; P4–P5 : symétrie par pliage et solides usuels. | Numération (`J01`), calcul (`J02`), fractions (`J03`), mesures usuelles (`MA-CE1-02`). Lien : plans familiers en QLM (`QLM-CE1-ET-01`). |
| **CE2** | `MA-CE2-GEO-01` | Objectif annuel | **Le plan perdu** : **décrire une figure à un partenaire** (vocabulaire géométrique précis : sommet, côté, angle droit, milieu, centre, rayon) pour la reconstruire sans la voir, reproduire sur quadrillage ou papier pointé. **Les miroirs du palais** : compléter ou vérifier une symétrie axiale simple sur quadrillage, reconnaître carré, rectangle, losange, triangle rectangle et cercle en toute orientation. **Le chantier sur papier** : **reconnaître des solides à partir de leurs faces** (nombre et nature des faces) et manipuler règle/équerre/compas sur fiche papier. | `MA-CE1-GEO-01`, `MA-CE2-NUM-01` | P1–P2 : vocabulaire géométrique et reconnaissance de figures en orientations variées ; P3 : jeu du portrait / description à un partenaire ; P4–P5 : solides à partir de leurs faces et symétrie sur quadrillage. | Numération (`J01`), calcul (`J02`), fractions (`J03`), périmètres et durées (`MA-CE2-02`). Lien : lecture de cartes/plans (`QLM-CE2-ET-01`). |
| **CM1** | `MA-CM1-GEO-01` | Objectif annuel | **Le plan perdu** : **tracer parallèles et perpendiculaires** (avec vérifications au zoom et orientations non horizontales/verticales), suivre un programme de construction court. **Les miroirs du palais** : **compléter une figure symétrique** par rapport à un axe (vertical, horizontal, oblique) sur quadrillage puis papier uni. **Le chantier sur papier** : **étudier des patrons** (cube, pavé droit : accepter plusieurs patrons valides, rejeter les patrons impossibles) et tracer aux instruments réels sur fiche papier. | `MA-CE2-GEO-01`, `MA-CM1-NUM-01` | P1–P2 : perpendicularité et parallélisme (orientations variées) ; P3 : symétrie axiale (axes variés) ; P4–P5 : patrons de solides usuels et premiers programmes de construction. | Numération (`J01`), calcul (`J02`), fractions/décimaux (`J03`), aires et angles (`MA-CM1-02`). Lien : repères spatiaux en géographie (`HG-CM1-01`). |
| **CM2** | `MA-CM2-GEO-01` | Objectif annuel (nouveau BO 2026-2027) | **Le plan perdu** : **écrire puis exécuter un programme de construction** (séquences ordonnées, acceptation de plusieurs ordres valides) mobilisant cercle, parallèles, perpendiculaires et figures composées. **Les miroirs du palais** : construire le symétrique d’une figure complexe et vérifier les propriétés conservées (longueurs, angles, alignement). **Le chantier sur papier** : réaliser la construction réelle avec **règle, équerre et compas** sur fiche imprimable (preuve hors écran obligatoire pour le maniement du compas), reconnaître et compléter des patrons/solides. | `MA-CM1-GEO-01`, `MA-CM2-NUM-01` | P1–P2 : consolidation parallèles, perpendiculaires, cercle et codages ; P3 : lecture et exécution de programmes de construction ; P4–P5 : rédaction de programmes de construction et transfert papier aux instruments. | Numération (`J01`), calcul (`J02`), fractions/décimaux (`J03`), volumes et conversions (`MA-CM2-02`). Lien : proportionnalité / agrandissement (`MA-CM2-01`). |
| **Passerelle 6e** | `PAS-CM2-6E-MA-GEO` | Passerelle facultative (cycle 3) | **Exemple guidé puis tâche autonome** : **trouver les points équidistants de deux tours** (repérage au compas/cercle puis alignement) pour **explorer la médiatrice** d’un segment comme ensemble des points équidistants des extrémités et droite perpendiculaire passant par le milieu. Résultats isolés du bilan CM2, retour libre au CM2. | `MA-CM2-GEO-01` | Facultatif « En route vers la 6e » (BO n° 16 du 17 avril 2025). | Symétrie centrale, démonstrations déductives et géométrie dans l’espace approfondie au collège (cycle 4). |

## 5. Interactions, erreurs typiques, ressources et preuves hors écran

- **Interactions accessibles** :
  - Clic, toucher et clavier complet (`Tab`, flèches, `Entrée`, `Espace`, raccourcis zoom `+`/`-` et rotation d’instrument) ; aucune dépendance exclusive au glisser-déposer.
  - Contrôle de **zoom précis** (`100 %`, `150 %`, `200 %`) avec repérage des nœuds/sommets et affichage textuel des coordonnées ou propriétés vérifiées dans le DOM accessible.
  - Police locale lisible (taille initiale ≥ 20 px, interligne 1,5, espacement réglable), mode calme, réduction des mouvements, sons désactivables, lecture audio `fr-FR` locale rejouable ne lisant jamais la réponse.
- **Erreurs typiques ciblées** :
  - **CP** : rejeter un carré tourné à 45° (« c’est un losange, pas un carré ») ; confondre droite/gauche dans le sens de marche sur le quadrillage ; confondre figure plane (carré) et solide (cube).
  - **CE1** : ne pas reconnaître un angle droit lorsque ses côtés ne sont pas horizontaux/verticaux ; compter les cases au lieu des nœuds en reproduisant une façade ; confondre translation et symétrie par pliage.
  - **CE2** : description ambiguë d’une figure (oublier l’angle droit ou les longueurs égales) ; confondre face, arête et sommet ; associer un prisme/pyramide à un pavé droit.
  - **CM1** : tracer une « fausse parallèle » à l’œil sans contrôle d’écartement constant ; tracer le symétrique horizontalement alors que l’axe est oblique ; accepter un patron de cube dont deux faces se superposent au pliage.
  - **CM2** : oublier une étape ou un codage dans un programme de construction ; confondre rayon et diamètre au compas ; croire que la réussite à l’écran vaut maîtrise du compas papier.
  - **Passerelle 6e** : ne trouver que le milieu du segment comme point équidistant des deux tours, sans percevoir que tous les points de la médiatrice vérifient `MA = MB`.
- **Ressources** :
  - Sprites SVG/PNG locaux de façades de cristal, tuiles quadrillées, gabarit d’angle droit, équerre/règle/compas schématiques, solides en perspective et patrons dépliables ; polices locales embarquées ; effets sonores courts locaux et désactivables ; fichier `LICENSES.md` mis à jour avant toute livraison.
- **Preuves hors écran (obligatoires pour les instruments)** :
  - **CP** : manipulation réelle de solides (boîtes, dés, balles, tubes) et tri de formes découpées tournées dans tous les sens.
  - **CE1** : pliage réel d’une feuille pour trouver un axe de symétrie et vérification d’angles droits avec un gabarit en papier plié.
  - **CE2** : empreintes de faces de solides sur papier et jeu du portrait oral avec un adulte.
  - **CM1** : découpage et pliage réel de patrons de cube/pavé droit, tracé de parallèles/perpendiculaires sur papier uni.
  - **CM2** : exécution complète d’un programme de construction sur fiche imprimable avec **règle graduée, équerre et compas réels**, vérifiée par un adulte (le bilan numérique distingue explicitement « validé à l’écran » et « validé sur papier aux instruments »).

## 6. Scénarios de recette (avant le code)

1. **Vitest — Rotations, orientations inhabituelles et symétrie** :
   - Un carré tourné de 45° est reconnu comme carré (et non rejeté) ; un angle droit orienté à 30°/120° est validé par le contrôleur géométrique.
   - En symétrie axiale (axe vertical, horizontal et oblique à 45°), le symétrique exact est vérifié par transformation géométrique exacte, et l’erreur de translation simple est détectée avec indice ciblé (`confusion_translation_symetrie`).
2. **Vitest — Acceptation de plusieurs constructions valides et précision au zoom** :
   - Plusieurs programmes de construction équivalents (ex. tracé des côtés dans un ordre différent) et plusieurs patrons valides d’un même cube (parmi les 11 patrons du cube) sont acceptés ; un patron chevauchant est rejeté avec indice ciblé (`faces_superposees`).
   - La tolérance de placement s’adapte de façon déterministe au niveau de zoom sans accepter un tracé géométriquement faux.
   - Reproductibilité par graine (1 000 tirages par classe), respect strict des bornes du BO et unicité des choix.
3. **Vitest — Séparation écran vs maniement des instruments** :
   - Le bilan pédagogique enregistre `ecranValide` et `fichePapierInstrumentsValidee` séparément : une réussite à l’écran ne passe jamais `maniementCompasValide` à `true`.
4. **Playwright — Parcours 5 défis au clavier, zoom et hors ligne** :
   - Session complète CE1 (reproduction de façade / angle droit / symétrie) et CM2 (programme de construction) sans souris (navigation clavier + zoom clavier), sauvegarde SQLite après chaque réponse, reprise après rechargement et fonctionnement sans Internet.
5. **Playwright + Vitest — Passerelle 6e isolée (`PAS-CM2-6E-MA-GEO`)** :
   - Exemple guidé puis tâche autonome de recherche de points équidistants de deux tours (médiatrice), sans modification du bilan CM2, avec retour libre au CM2.

# J01 • L’Archipel des Nombres — Spécification (Jalon 0.1)

## 1. Identité et cadrage pédagogique (France 2026-2027)

- **Identifiant interne** : `J01-archipel-des-nombres`
- **Matière et domaine** : Mathématiques — Numération des nombres entiers
- **Classes couvertes** : CP, CE1, CE2, CM1, CM2 + passerelle facultative « En route vers la 6e »
- **Références officielles vérifiées** :
  - **Cycle 2 (CP, CE1, CE2)** : Programme de mathématiques du cycle 2, BO n° 41 du 31 octobre 2024 (NOR `MENE2415135A`, Annexe 4), en vigueur depuis la rentrée 2025. URL : `https://www.education.gouv.fr/bo/2024/Hebdo41/MENE2415135A`
  - **Cycle 3 (CM1, CM2, 6e)** : Programme de mathématiques du cycle 3, BO n° 16 du 17 avril 2025 (NOR `MENE2504620A`), en vigueur depuis la rentrée 2025 en CM1 et 6e, et nouveau à la rentrée 2026 en CM2. URL : `https://www.education.gouv.fr/bo/2025/Hebdo16/MENE2504620A`
- **Limite documentaire** : les repères fins par période (P1–P5) issus de l'annexe PDF complète du BO n° 16 du 17 avril 2025 (28 pages) restent à vérifier page par page (`etat: a_verifier_annexe`).

## 2. Univers, boucle de jeu et règle spécifique prioritaire

- **Univers** : L’enfant rallume les phares d'un archipel en composant et en vérifiant des cargaisons de **cristaux** (unités), **sacs** (dizaines), **coffres** (centaines), puis **caisses / barges / convois** (milliers, millions, milliards). Chaque échange de 10 objets transforme visiblement la cargaison dans la scène Phaser 4 (`phaser@4.3.0`, sans CDN).
- **Boucle par défaut** : 5 défis en 3 à 5 minutes, sans limite de temps, pause/reprise/sortie libres, aucune vie perdue, aucun classement. Consignes, réponses et commandes dans le DOM accessible.
- **Règle spécifique prioritaire** :
  - **Décomposition libre** : accepter toute décomposition mathématiquement équivalente (ex. `24 dizaines et 3 unités` pour `243`).
  - **Écriture canonique** : exiger le regroupement maximal ; si l'enfant propose `24 dizaines et 3 unités`, valider la valeur totale puis expliquer le regroupement (`10 sacs = 1 coffre`, donc `20 sacs = 2 coffres`, reste `4 sacs` et `3 cristaux` → `2c 4d 3u`).
  - **Cas limites obligatoires** : `0`, `100`, `1 000` et zéros intercalés (`304`, `4 050`, `405 070`, `1 000 000 000`).

## 3. Les trois ateliers

1. **Atelier 1 — « Un coffre, dix sacs »** : manipulation, groupements par 10, échanges (regrouper 10 en 1, casser 1 en 10), composition et décomposition libre puis canonique.
2. **Atelier 2 — « Le phare des écritures »** : lecture, écriture chiffrée (espaces de classes), écriture lettrée, tableau de numération, chiffre des vs nombre de, zéros intercalés.
3. **Atelier 3 — « La rivière graduée »** : comparaison (`<`, `>`, `=`), rangement, encadrement (dizaine, centaine, millier, million) et repérage sur piste ou demi-droite graduée.

## 4. Carte des objectifs et des prérequis par classe

| Classe | ID S01 | Objectifs couverts par J01 (3 ateliers) | Prérequis | Progression annuelle (P1–P5) | Objectifs confiés à un autre module et liens |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **CP** | `MA-CP-NUM-01` | Constituer `47` avec dizaines/unités ; échanger 10 cristaux = 1 sac ; lire/écrire jusqu'à 100 (`0`, `100`) ; comparer et placer sur une piste graduée jusqu'à 100. | Dénombrement ≤ 10 | P1 : 0–30 ; P2 : ≤ 59 ; P3 : ≤ 100 ; P4–P5 : 60–99, comparaison, piste graduée. | Calculs additifs/soustractifs (`MA-CP-01`), grandeurs/géométrie (`MA-CP-02`). Lien : groupements par 10. |
| **CE1** | `MA-CE1-NUM-01` | Livrer `243` (libre `24d 3u` et canonique `2c 4d 3u`) ; échanger 10 sacs = 1 coffre ; lire/écrire `304`, `1 000` ; ranger et graduer jusqu'à 1 000. | `MA-CP-NUM-01` | P1 : 60–99 et 100–200 ; P2–P3 : ≤ 500 ; P4–P5 : ≤ 1 000, zéros intercalés, droite graduée. | Multiplication, opérations posées (`MA-CE1-01`), mesures (`MA-CE1-02`). Lien : retenue = échange par 10. |
| **CE2** | `MA-CE2-NUM-01` | Franchir `1 000` (10 coffres = 1 caisse) ; composer/décomposer jusqu'à `10 000` ; lire/écrire `4 050` ; repérer et encadrer sur une droite jusqu'à 10 000. | `MA-CE1-NUM-01` | P1 : 0–1 000 et franchissement 1 000 ; P2–P3 : ≤ 5 000 ; P4–P5 : ≤ 10 000, encadrements. | Opérations, fractions simples (`MA-CE2-01`), périmètres/durées (`MA-CE2-02`). Lien : ×10, ×100. |
| **CM1** | `MA-CM1-NUM-01` | Lire, écrire (espace des milliers), décomposer et encadrer `405 070` jusqu'à `999 999` ; comparer et placer sur demi-droite graduée ; chiffre des / nombre de. | `MA-CE2-NUM-01` | P1 : ≤ 10 000 et classe des milliers ; P2–P3 : ≤ 999 999 ; P4–P5 : encadrements variés. | Fractions, décimaux, problèmes (`MA-CM1-01`), aires/angles (`MA-CM1-02`). Lien : base 10 vers décimaux. |
| **CM2** | `MA-CM2-NUM-01` | Lire, écrire et décomposer jusqu'à `999 999 999` ; comparer des populations fictives de ports ; encadrer au million / centaine de milliers ; demi-droite graduée. | `MA-CM1-NUM-01` | P1 : milliers et entrée millions ; P2–P3 : ≤ 999 999 999 ; P4–P5 : ordres de grandeur. | Proportionnalité, décimaux, division (`MA-CM2-01`), volumes (`MA-CM2-02`). Lien : ordres de grandeur. |
| **Passerelle 6e** | `PAS-CM2-6E-MA-NUM` | Introduire le milliard (`1 000 000 000`) sur une carte de populations fictives : exemple guidé puis tâche autonome isolée du bilan CM2, retour libre. | `MA-CM2-NUM-01` | Facultatif « En route vers la 6e ». | Décimaux, pourcentages, division euclidienne (6e, BO n° 16 du 17 avril 2025). |

## 5. Interactions, erreurs typiques, ressources et preuves hors écran

- **Interactions accessibles** : clic, toucher et clavier complet (Tab, flèches, Entrée, alternative au glisser-déposer), boutons « Regrouper 10 en 1 » / « Casser 1 en 10 », audio `fr-FR` local rejouable ne lisant jamais la réponse.
- **Erreurs typiques** : confusion chiffre/nombre (`24` dizaines vs chiffre `4`), omission du zéro intercalé (`304` → `34`), lecture 70–99, comparaison erronée sur le premier chiffre (`989` > `1 002`), mauvaise lecture du pas de graduation.
- **Ressources** : sprites SVG/PNG locaux, police locale (taille ≥ 20 px, interligne 1,5), sons courts désactivables, licences documentées.
- **Preuves hors écran** : dictée de nombres sur ardoise/papier avec un adulte, manipulation réelle par paquets de 10 (CP–CE1), lecture à voix haute de grands nombres sur carte (CM1–CM2).

## 6. Scénarios de recette (avant le code)

1. **Vitest — Décomposition libre vs canonique** : sur `243` (CE1), `{ centaines: 0, dizaines: 24, unites: 3 }` retourne `valide: true` en mode libre et `valide: false, raison: 'regroupement_requis'` avec explication du regroupement en mode canonique.
2. **Vitest — Cas limites et zéros intercalés** : génération reproductible par graine et correction exacte pour `0`, `100`, `304`, `1 000`, `4 050`, `405 070`, `999 999 999`, `1 000 000 000`, unicité des choix.
3. **Playwright — Parcours 5 défis au clavier et hors ligne** : session CP/CE1 sans souris, échange `10 sacs → 1 coffre`, sauvegarde après réponse, reprise après rechargement, mode sans Internet.
4. **Playwright + Vitest — Passerelle 6e isolée** : tâche autonome sur le milliard sans altérer le bilan CM2 et retour libre au CM2.

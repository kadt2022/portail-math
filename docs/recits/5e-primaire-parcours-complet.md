# Récit — Parcours complet de mathématiques, 5e primaire

Branche : `feat/primaire-5e-parcours-complet`, créée depuis `origin/main` @ `68595c3`. Un seul récit, une seule branche, réalisé en plusieurs étapes. Aucun commit, push, PR, fusion ni déploiement sans l'accord du Capitaine.

## Récit utilisateur

**En tant qu'** élève de 5e primaire (ou enseignant qui l'accompagne),
**je veux** suivre sur le portail tout le parcours de mathématiques de l'année, leçon par leçon,
**afin de** comprendre, m'entraîner et vérifier mes acquis sur les dix unités du programme, comme en 1re, 2e, 3e et 4e primaire.

### Critères d'acceptation

1. Le niveau « 5e primaire » est **disponible** dans la navigation, le tableau de bord et le lecteur de cours (il était « à venir »).
2. **10 modules, 40 leçons, 10 évaluations et 1 grand bilan**, tous publiés, avec les identifiants du livre (`MATH-5P-U01-L01` … `MATH-5P-U10-L04`, `MATH-5P-UXX-EVAL`, `MATH-5P-BILAN`).
3. Chaque leçon suit les neuf étapes du moteur commun : situation, découverte, manipulation, exemple guidé, entraînement, réflexion, mini-jeu, règle, vérification. Chaque évaluation a quatre questions puis l'auto-évaluation ; le bilan en a dix.
4. **Aucune réponse fausse** : chaque réponse numérique est recalculée par un test indépendant ; chaque leçon, évaluation et le bilan sont joués de bout en bout par l'interface dans un test.
5. Nombres à virgule saisis avec une virgule ou un point, espaces entre les milliers acceptées ; mesures en plusieurs unités (« 2 h 35 min », « 7 km 250 m ») ; opérations posées jusqu'à sept chiffres.
6. Tout le texte existe en français et en anglais, avec la même structure de clés.
7. Lisible sur un téléphone de 320–360 px, sans débordement horizontal.
8. Ni compte, ni stockage local : la progression reste en mémoire de session, comme les autres niveaux.

## Sources

| Source | Rôle |
| --- | --- |
| **Je découvre les maths autour de moi — 5e primaire RDC** (71 p., « Fiche portail » par leçon) | **Ossature** : les 10 unités, les 40 leçons et leurs identifiants, objectifs, situations, exemples guidés, exercices Facile / Intermédiaire / Réflexion, mini-jeux, règles, évaluations, grand bilan et corrigés. |
| **Manuel Yamba Academy — 5ème, Unité 1 « Nombres et calcul »** (93 p., = livre de la bibliothèque) | **Inspiration** : personnages (Yamba, Mbuyi, Chantal, Tshala, Kasongo…), situations de la vie courante, explications « Je comprends », pièges fréquents (2,45 > 2,5 ?), méthode en cinq étapes pour résoudre un problème. Utilisé pour enrichir les unités 1, 2, 3, 5, 6 et 7. |

Le programme national reste le cadre : les objectifs et la progression du livre « Je découvre » ont été conservés tels quels ; la pédagogie (manipulation, mini-jeux, aides progressives) est celle du portail.

## Choix techniques (suivre le modèle existant)

- **Moteur commun** (`courses/course-engine`) et **pages génériques** (`GenericCoursePage`, `GenericModulePage`, `GenericLessonPage`), comme la 4e primaire : la 5e ne fournit que son catalogue, son contenu et le rendu de chaque étape.
- **Contenu livré avec le portail** (`primary-five/content/unit-01.ts` … `unit-10.ts`, `final-assessment.ts`), comme la 1re, la 2e et la 3e. La 4e lit son contenu par l'API (`ACCES-07`) ; la 5e pourra suivre le même chemin le jour où ce récit sera généralisé.
- **Kit d'exercices partagé** réutilisé (comparer, ranger, mots ↔ chiffres). Formes propres à la 5e dans `primary-five/exercises` : valeur de position à six rangs, question numérique décimale, nombre compris entre deux bornes, choix rédigé, mesure en plusieurs unités, fraction à colorier, opération posée (plusieurs termes, jusqu'à 7 chiffres), quadrillage avec obstacles, étapes à ordonner, illustrations (bandes de fractions, figures et solides, patrons, tableau, diagramme en bâtons, droite graduée).
- Champ de réponse en texte avec clavier décimal (`inputMode="decimal"`) plutôt que `type="number"`, qui refuse la virgule dans certains navigateurs. Une case de mesure laissée vide vaut 0 (« 11 h » est juste pour 11 h 0 min).
- Le grand bilan est rattaché au module 10 (`finalEvaluation`), comme en 2e primaire.
- Chaque exercice reçoit une clé React par étape : deux questions de même forme qui se suivent (évaluations) repartent d'un état vierge.

## Correspondance avec le livre

Pages du livre « Je découvre » (corrigés p. 65-70). Chaque leçon : *Facile* → « À toi de jouer », *Intermédiaire* → « Je vérifie », *Réflexion* → « Je réfléchis » ; « Je manipule » et le mini-jeu reprennent les rubriques du même nom.

| Unité | Leçons (identifiant · titre) | Pages | Enrichissement Yamba Academy |
| --- | --- | --- | --- |
| 1 Nombres jusqu'au million | L01 Valeur de position · L02 Lire et écrire · L03 Comparer et encadrer · L04 Arrondir et estimer · évaluation | 5-9 | Leçons 1, 2, 9, 11 (Mbuyi, Chantal, stade) |
| 2 Addition et soustraction | L01 Calcul mental · L02 Addition posée · L03 Soustraction posée · L04 Problèmes additifs · évaluation | 11-15 | Leçons 3, 15, 23 (Kasongo, cinq étapes) |
| 3 Multiplier et diviser | L01 Multiples et facteurs · L02 Multiplication posée · L03 Division posée · L04 Quotient et reste · évaluation | 17-21 | Leçons 14, 23 |
| 4 Fractions | L01 Fractions équivalentes · L02 Comparer · L03 Additionner · L04 Fraction d'une quantité · évaluation | 23-27 | — |
| 5 Nombres décimaux | L01 Dixièmes et centièmes · L02 Comparer · L03 Additionner et soustraire · L04 Multiplier un décimal · évaluation | 29-33 | Leçons 4, 9, 24, 25 (Esther, Fiston, Neema) |
| 6 Proportionnalité et monnaie | L01 Prix unitaire · L02 Tableau proportionnel · L03 Budget et monnaie · L04 Échelles simples · évaluation | 35-39 | Leçons 27, 28 (papeterie de Tonton Kasongo) |
| 7 Mesures et conversions | L01 Longueurs · L02 Masses et capacités · L03 Durées · L04 Mesures composées · évaluation | 41-45 | Leçon 19 (conversions) |
| 8 Géométrie, périmètre et aire | L01 Triangles et quadrilatères · L02 Construire avec précision · L03 Périmètre · L04 Aire · évaluation | 47-51 | — |
| 9 Solides, volume et repérage | L01 Solides usuels · L02 Patrons · L03 Volume · L04 Coordonnées · évaluation | 53-57 | — |
| 10 Données et problèmes | L01 Tableaux et graphiques · L02 Moyenne · L03 Problèmes à plusieurs étapes · L04 Créer, expliquer, vérifier · évaluation | 59-63 | Leçon 3 (plan de résolution) |
| Bilan | 10 questions | 64 | — |

### Écarts volontaires avec le livre (à valider par l'expert)

- **U01-L03, exemple guidé** : le livre écrit « 425 980 > 425 908 car **9** dizaines > 0 dizaine ». Le chiffre des dizaines de 425 980 est **8** : le portail écrit « 8 dizaines > 0 dizaine ».
- **U01-L02** : ajout de la règle d'accord « deux cent mille », « quatre-vingt mille » (cent et vingt sans s devant mille).
- **U09-L04** : la convention « (colonne, ligne), (0, 0) en bas à gauche » est annoncée dans la découverte, comme le demande la question de réflexion du livre.
- Les questions ouvertes du livre (« Invente une histoire… », « Pourquoi indiquer l'échelle ? ») deviennent des choix rédigés avec une seule réponse juste ; la rédaction libre reste au cahier.
- Les nombres des situations restent imaginaires, comme l'indiquent les deux livres.

## Vérifications

- `content/answers.test.ts` : **170 calculs** recalculent chaque réponse numérique, chaque case de mesure et chaque opération posée (`answer-checks.ts`).
- `content/content-integrity.test.ts` : 40 leçons, 10 évaluations, bilan ; chaque clé existe et n'est pas vide en français et en anglais ; même structure fr/en ; choix sans doublon contenant la réponse ; quadrillages faisables ; identifiants uniques ; bonne réponse répartie entre les positions ; formes d'exercice variées par unité.
- `PrimaryFiveJourney.test.tsx` : **les 51 éléments** (40 leçons, 10 évaluations, bilan) joués de bout en bout par l'interface.
- `PrimaryFivePages.test.tsx` : niveau disponible, 10 modules sur 40 leçons, bilan au module 10, progression, indice après erreur puis réponse décimale acceptée (virgule ou point), affichage à 320 px, cours et leçon en anglais sans repli français.
- `exercises/exercises.test.tsx` : saisie décimale, bornes strictes, case de minutes vide, opération posée, obstacle du quadrillage, étapes dans le désordre, six compteurs CM → U.
- `number-words.test.ts` : nombres en lettres jusqu'au million, formatage et lecture des décimaux.
- Tests existants mis à jour : tableau de bord (5 niveaux disponibles, 1 en préparation) et lecteur (5 parcours).
- Captures à 360 px des pages et des principales manipulations : aucun débordement horizontal.
- **Relecture indépendante** (relecteur qui n'avait pas écrit le contenu) : tous les calculs, réponses et indices refaits, unité par unité. Corrections appliquées : un indice faux (U01-L03 « cinq premiers chiffres » → quatre), le sens du rangement désormais annoncé dans la consigne (croissant / décroissant), « trois groupes » → « deux groupes » (U04-L02), le nombre de parts à colorier n'est plus affiché quand c'est la question, la droite graduée de U05-L02 ne donne plus la réponse dans l'énoncé, l'indice d'échange de U02-L03, la situation chiffrée de U08-L04, l'ordre des étapes harmonisé entre U02-L04 et U10-L03, une vraie décomposition en U02-L01, des unités de réponse plus justes, « dizaine de mille » partout, des noms accessibles des figures qui ne donnent plus la réponse, et la typographie française (espaces insécables dans les nombres et devant « ; : ? ! »).

## Fiche de relecture pour l'expert

Pour chaque unité, relire dans le portail (ou dans `i18n/locales/fr/primaryFive.json`, clés `content.uXXlYY`) :

1. L'objectif correspond-il au programme national pour la 5e primaire ?
2. La situation de départ est-elle claire et proche de la vie des élèves ?
3. La découverte et l'exemple guidé sont-ils justes et compréhensibles à 10-11 ans ?
4. Les énoncés, indices et réponses attendues sont-ils exacts ? (Une réponse corrigée doit l'être aussi dans `answer-checks.ts`, sinon le test échoue : c'est voulu.)
5. Le vocabulaire est-il celui utilisé en classe en RDC ?

Toute remarque peut être notée par identifiant (ex. `MATH-5P-U03-L02`, étape « Je réfléchis »).

## Suites possibles (hors de ce récit)

- Servir ce contenu par l'API comme la 4e primaire (`ACCES-07`), le jour où ce chantier est généralisé.
- Illustrations définitives (Crochet) à la place des figures géométriques simples.
- Partager dans le kit commun les widgets de la 5e (choix rédigé, fraction, opération posée, quadrillage) avec la 3e primaire, qui en a ses propres copies.

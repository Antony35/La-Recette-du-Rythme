# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

<!--
  ⚠️ SECTION TEMPORAIRE — « Mode binôme » ci-dessous.
  Elle décrit une façon de travailler pendant la phase d'apprentissage, pas une
  propriété du dépôt. À SUPPRIMER une fois le site terminé, en même temps que
  BUILD_AN_ASTRO_WEBSITE.md.
-->

## Mode binôme (temporaire — voir le commentaire ci-dessus)

Antony construit ce site pour monter en niveau. L'objectif n'est pas d'obtenir un
site le plus vite possible : c'est qu'il sache écrire lui-même celui d'après.

**Répartition des rôles — Antony écrit le code, Claude relit.** Ne pas prendre
la main sur une tâche qu'il est en train de faire, même si c'est plus rapide.

Boucle de relecture, dans cet ordre :

1. Il écrit le code.
2. Relecture : dire **ce qui ne va pas et pourquoi**, en pointant `fichier:ligne`.
   Donner la direction, pas la solution recopiable.
3. Il corrige.
4. Deuxième relecture. **Si c'est toujours faux, corriger directement** — et
   expliquer ce qui manquait dans l'indication précédente.

Quelques principes à tenir :

- **Toujours donner le « pourquoi ».** « Ça ne marchera pas » n'apprend rien ;
  « le frontmatter s'exécute dans Node, où `window` n'existe pas » s'applique
  ailleurs.
- **Vérifier avant d'affirmer.** Lancer `pnpm check`, `pnpm build`, `grep` dans
  `dist/`. Les faits mesurés valent mieux que les souvenirs de documentation.
- **Signaler les pièges silencieux** en priorité : îlot non hydraté, samples
  absents, `pattern` de loader trop étroit. Ce sont ceux qui coûtent des heures,
  parce qu'ils ne produisent aucune erreur.
- Ne pas élargir le périmètre sans le dire. S'il demande une correction, ne pas
  refactorer trois fichiers au passage.

**Trois documents à tenir à jour à chaque étape :**

| Fichier | Contenu | Public |
|---|---|---|
| `README.md` | ce que le projet **est** et comment y contribuer | versionné |
| `CLAUDE.md` | conventions, idiomes, écarts connus | versionné |
| `BUILD_AN_ASTRO_WEBSITE.md` | le cours : **comment** on l'a construit, et pourquoi | ignoré par git, personnel |

`BUILD_AN_ASTRO_WEBSITE.md` suit l'historique des commits, un chapitre par étape.
Toute décision d'architecture non triviale, tout piège rencontré et tout refactor
(y compris les changements d'avis) y ont leur place.

## Commandes

Gestionnaire de paquets : **pnpm** (Node >= 24, déclaré dans `.nvmrc` et
`engines`). La CI lit `.nvmrc` via `node-version-file` : une seule source de
vérité pour la version de Node.

```bash
pnpm dev                       # serveur de dev (http://localhost:4321)
pnpm build                     # build statique dans dist/
pnpm preview                   # prévisualiser le build
pnpm check                     # astro check — types dans les .astro et le contenu
pnpm lint                      # biome check .
pnpm lint:fix                  # biome check --write .
pnpm test                      # vitest en mode watch
pnpm test:coverage             # vitest run --coverage (couvre src/lib/**)
```

**Ne pas lancer `pnpm build` pendant qu'un `pnpm dev` tourne.** Le build
réécrit le cache de dépendances de Vite (`node_modules/.vite/deps/`) ; le
serveur de dev garde l'ancienne empreinte en mémoire et répond **504
(Outdated Optimize Dep)** au `import("@strudel/repl")` du premier clic. Le
bloc affiche alors « L'éditeur n'a pas pu être chargé », alors que la
connexion n'y est pour rien. Constaté le 2026-12-01 (`_metadata.json` daté
de la minute du build). Remède : redémarrer `pnpm dev`.

Lancer un seul test :

```bash
pnpm vitest run src/lib/course.test.ts
pnpm vitest run -t "trie les séquences par order"   # filtre par nom de test
```

## Architecture

Site de cours statique **Astro 7** + **Tailwind v4** (via le plugin Vite, pas
d'intégration Astro) + **Vue 3** (uniquement pour les îlots interactifs Strudel).

Le cours est un arbre à deux niveaux : **séquences → parties**. Une partie = une
page. Tout est piloté par le contenu ; ajouter un fichier Markdown suffit à créer
une page, son URL et sa place dans le sommaire.

### Chaîne de données
 
1. `src/content.config.ts` déclare deux collections chargées par `glob()` et
   validées par Zod. Un frontmatter invalide **fait échouer le build**.
2. Le nom de fichier fait office d'`id` et de segment d'URL (kebab-case).
3. `parts.sequence` est un `reference("sequences")` : Astro vérifie l'existence au
   build, mais le champ contient un **pointeur** `{ collection, id }`, pas les
   données. Pour la séquence elle-même : `await getEntry(part.data.sequence)`
   (et `getEntries()` pour un tableau de références). Pour un simple regroupement,
   comparer `part.data.sequence.id` suffit.
4. `src/lib/course.ts` contient la logique d'ordonnancement, volontairement
   **pure** : `buildCourse(sequences, parts)` (arbre trié), `flattenCourse(course)`
   (liste plate dans l'ordre de lecture) et `getNeighbours(flat, id)`
   (précédent/suivant, y compris à cheval sur deux séquences).

Autres collections : `quizzes` (quiz de fin de partie), `placementTests` (test
de positionnement, voir plus bas) et `sources` — un **seul fichier YAML**
chargé par `file()`, qui prend le champ `id` de chaque élément.

`course.ts` n'importe jamais `astro:content` — c'est ce qui rend `course.test.ts`
testable sans runtime Astro. Conserver cette séparation : les pages appellent
`getCollection()`, `lib/` ne fait que transformer des données reçues en argument.

**Les trois fonctions sont génériques**, et ça n'est pas décoratif : les types
`Sequence` et `Part` déclarent le *minimum* nécessaire au tri, pas la forme d'une
entrée. Sans génériques, `flattenCourse` rendrait des `Part` et `part.data.title`
ne compilerait plus dans les pages, alors que la donnée est bien là. Avec, on
passe des `CollectionEntry<"parts">` et on récupère des `CollectionEntry<"parts">`.

**`getNeighbours` rend `P | undefined`**, type écrit à la main. Aux deux
extrémités du cours l'index sort du tableau, mais TypeScript type `parts[i - 1]`
comme `P` (`noUncheckedIndexedAccess` n'est pas activé) : sans annotation
explicite, `previous.data.title` compile et casse sur la première page. Et pas
de `.at()` pour l'écrire plus court — `.at(-1)` renvoie le *dernier* élément.

### Routage et layouts

- `src/pages/` **ne fait que du routage** : charger les données, choisir un layout,
  passer des props. Deux routes dynamiques génèrent toutes les pages du cours
  (`cours/[sequence]/index.astro` et `cours/[sequence]/[part].astro`).
- **Un seul fichier écrit `<html>`** : `layouts/BaseLayout.astro`. `Sequence.astro`
  et `Lesson.astro` s'imbriquent dedans ; aucune page ne contient de balise de
  document.
- La mise en forme vit dans `layouts/`, jamais dans `pages/`.
- **Les layouts ne chargent pas de données** : pas de `getCollection()` dans
  `layouts/`. Un layout reçoit tout par props, sinon la même page dépend de deux
  sources de données et devient impossible à raisonner (et à tester).
- Le contenu n'est jamais écrit en `.astro` : tout le cours est en Markdown dans
  `src/content/`.

### Déploiement et `base`

Le site est servi par GitHub Pages sous `/La-Recette-du-Rythme/`, pas à la racine
d'un domaine. `site` et `base` sont réglés dans `astro.config.mjs`.

**Astro ne réécrit pas les `href`.** Tout chemin interne — liens de navigation
comme fichiers de `public/` — passe par `withBase()` (`src/lib/url.ts`), qui
préfixe avec `import.meta.env.BASE_URL`. Un chemin en dur marche en local et
donne un 404 en ligne : c'est une panne que seul le build publié révèle.
Vérification : après `pnpm build`, aucun `href`/`src` de `dist/` ne doit
commencer par `/` sans être suivi de `La-Recette-du-Rythme/`.

`withBase` prend la base en **second paramètre à valeur par défaut** plutôt que
de lire l'environnement dans son corps : la fonction reste pure vis-à-vis de ses
arguments, donc testable sans simuler un build Astro. Même principe que
`course.ts` — `lib/` ne dépend jamais du runtime Astro.

### Style : la direction « SKOLAE »

Tout le système de design tient dans `src/styles/global.css`. Il s'inspire de la
charte de [skolae.fr](https://skolae.fr/), relevée **dans sa feuille de styles**
(pas à l'œil) : noir `#171717`, surfaces `#F4F4F4`, jaune `#FFF388`, pastels
pour les grands aplats, titres en capitales condensées très grasses, coins
arrondis (`rounded-xl` 0,75 rem, `rounded-3xl` 1,5 rem), boutons en pilule.

- **Les couleurs se déclarent dans `@theme`**, jamais en dur dans un composant
  (pas de `bg-white` : c'est `bg-snow`).
- **Les valeurs écrites en `rem` ont au maximum une décimale** : `1.3rem`,
  pas `1.25rem`.
- **Trois familles de jetons, trois règles :**
  - `ground`, `surface`, `ink`, `muted`, `rule` **changent avec le thème** ;
  - `accent` aussi, et c'est voulu : noir en clair, jaune en sombre. Le jaune
    ne fait que 1,1:1 sur blanc, il ne peut pas servir de couleur de texte en
    thème clair. Bouton principal = `bg-accent text-ground`, lisible des deux
    côtés (17,9:1 et 15,7:1) ;
  - `lemon`, `mint`, `sky`, `lilac`, `peach`, `night`, `night-soft`, `snow`
    sont **fixes**. Sur un aplat de marque, le texte est toujours `night`
    (≥ 11:1) ou `night-soft` (≥ 7:1), **jamais `ink`**, qui deviendrait blanc
    en thème sombre sur un pastel.
- **`pulse` (orange) ne marque que ce qui est actif ou faux** : la
  sous-séquence qu'on lit, le pas qui sonne, la mauvaise réponse, le focus.
  `#C2410C` (5,18:1 sur blanc), `#FB923C` (7,9:1 sur `#171717`).
- **Les pastels portent un sens** : un par niveau (`lib/levels.ts` — 1 menthe,
  2 ciel, 3 lilas), toujours doublé du libellé « Niveau 1 ». Les classes y sont
  écrites en toutes lettres : Tailwind lit le source comme du texte, un
  `bg-${couleur}` assemblé n'aurait aucun style.
- **`display-title`** (déclaré en `@utility`, donc compatible `sm:`…) : Archivo
  condensée 900 italique, capitales. **Réservé aux titres courts et aux
  chiffres.** Un titre « Titre — précision » est coupé par `splitTitle()` :
  le titre en `display-title`, la précision en Manrope. Les intertitres du
  Markdown restent en Manrope.
- **`word-spacing: 0.12em`** sur `display-title` : l'espace d'Archivo condensée
  est si étroite que « CRÉER DE LA » se lisait « CRÉERDELA ».
- **Une citation Markdown (`>`) est une consigne d'exercice** : aplat jaune.
  Un vrai extrait cité devra passer par un autre balisage.
  Dans ces encadrés, `--tw-prose-counters`, `--tw-prose-bullets`,
  `--tw-prose-bold` et `--tw-prose-links` restent sur `night` : les couleurs
  de texte du thème sombre seraient illisibles sur le jaune fixe. Vérifier
  les `::marker` des listes, pas seulement la couleur des paragraphes.
- **Les corrigés dépliables** gardent le HTML natif `<details>/<summary>`.
  Leur style partagé dans `global.css` utilise un en-tête `accent`/`ground`,
  une bordure contrastée et un corps `surface`. Garder le marqueur natif et
  le focus visible : le corrigé doit être repérable et ouvrable au clavier.
  En MDX, écrire le corps du corrigé en Markdown avec des lignes vides et
  des backticks pour le code : deux `<code>~</code>` bruts peuvent être
  interprétés comme du texte barré et casser les paragraphes.
- **Les anecdotes « Le saviez-vous ? »** utilisent un `<aside>` HTML dans le
  Markdown, avec `course-fun-fact not-prose` : encadré pêche, texte `night`,
  styles dans `global.css`. Elles restent distinctes des exercices jaunes.
- **`components/Steps.astro`** rend une pastille par partie réelle, `aria-hidden`
  (l'information est écrite à côté).
- **Le témoin de lecture (`.playhead`) n'existe que pendant la lecture**, et
  s'arrête sous `prefers-reduced-motion`.
- **`--color-rule` est décoratif** (1,25:1 en clair) : WCAG n'impose rien aux
  séparateurs. Aucune information ne doit reposer sur lui seul.
- **Le Markdown rendu** porte `class="prose prose-cours"` ; `prose-cours` ne fait
  que passer les couleurs par les variables `--tw-prose-*`.

#### Polices

Toutes auto-hébergées dans **`src/assets/fonts/`**, appelées par chemin
relatif depuis `global.css` (`url("../assets/fonts/…")`), préchargées dans
`BaseLayout` via un import `?url` (`crossorigin` obligatoire, sinon double
téléchargement). Les licences OFL restent dans `public/fonts/`, pour être
publiées avec le site.

**Pas dans `public/`.** Un `url("/fonts/…")` vers `public/` n'était préfixé
par la base qu'au build : en `pnpm dev`, Astro 7 refusait la requête (« Request
URLs for public/ assets must also include your base ») et toute la page
s'affichait dans la police de repli, sans rien de visible en ligne. Un fichier
de `src/` passe par Vite, qui gère la base dans les deux modes. L'import `?url`
rend le chemin final, haché et préfixé : pas de `withBase()` dessus. Contrôle
après build — le `href` du préchargement doit être identique à l'`url()` du
CSS : `grep -oE 'rel="preload"[^>]*' dist/index.html`.

| Rôle | Police | Poids servi |
|---|---|---|
| texte | Manrope variable 200–800, latin | 23 Ko |
| titres | Archivo figée `wdth=62 wght=900` italique, latin | 12 Ko |
| code | JetBrains Mono 400/700 | 64 Ko |

SKOLAE utilise Basier Circle et GT Walsheim Condensed, **commerciales** : on
prend les équivalents libres qu'elle déclare elle-même en repli. Recette pour
Archivo (fichier variable de fontsource, `latin-wdth-italic.woff2`) :

```bash
fonttools varLib.instancer archivo-wdth-italic.woff2 wdth=62 wght=900 --static -o ac900.ttf
pyftsubset ac900.ttf --flavor=woff2 --layout-features='*' \
  --unicodes="U+0000-00FF,U+0131,U+0152-0153,U+02C6,U+02DA,U+02DC,U+2013-2014,U+2018-201E,U+2026,U+2192,U+20AC" \
  --output-file=archivo-condensed-black-italic.woff2
```

Biome ne parse `@theme` et `@plugin` qu'avec `css.parser.tailwindDirectives`
activé dans `biome.json` — sans ça, `pnpm lint` échoue sur `global.css`.

**Thème sombre : aucune classe `dark:` dans les composants.** Les utilitaires
Tailwind v4 s'écrivent `var(--color-ground)`, donc redéfinir les jetons suffit à
retourner tout le site. C'est le bénéfice concret d'avoir tout fait passer par
`@theme`. `color-scheme: light dark` fait suivre barres de défilement et
contrôles natifs.

**Trois états, et ils doivent cohabiter :**

```css
@media (prefers-color-scheme: dark) { :root:not([data-theme]) { … } }
:root[data-theme="dark"]  { … }
:root[data-theme="light"] { … }   /* indispensable, voir ci-dessous */
```

- Le `:not([data-theme])` sur la règle média n'est pas décoratif : sans lui, un
  visiteur ayant choisi « clair » sur un système sombre resterait en sombre.
- La variante `light` doit être **réécrite explicitement**. Sans elle, choisir
  « clair » sur un système sombre ne rétablirait rien : il n'y aurait aucune
  règle à appliquer.

Le choix est posé sur `<html>` par un `<script is:inline>` **dans le `<head>`**.
`is:inline` est ce qui compte : Astro laisse le script tel quel au lieu d'en
faire un module, donc il s'exécute avant le premier rendu. Un script différé
laisserait un flash de thème clair. Les accès à `localStorage` sont sous
`try/catch` — l'API lève en navigation privée sur certains navigateurs.

Le bouton lui-même est une vingtaine de lignes sans framework : pas besoin d'un
îlot, donc pas d'îlot. Son libellé dit **l'action** (« Sombre »), son
`aria-label` dit **l'état** (« Thème clair actif. Passer au thème sombre »).

Corollaire : **une couleur écrite en dur dans un composant ne suivra pas le
thème.** Tout passe par un jeton — et un jeton *fixe* (`night`, `lemon`) ne
suit pas le thème non plus, c'est précisément son rôle.

### La page d'accueil

`pages/index.astro` charge et passe, `layouts/Home.astro` met en forme — même
séparation que pour les séquences et les leçons. `Home.astro` héberge l'îlot
Strudel (0 octet tant qu'on ne clique pas), l'emplacement de la vidéo de
présentation, les chiffres clés et le sommaire **regroupé par niveau**.

La durée totale est la somme des `durationMinutes` **des séquences** (durée
prévue par la scénarisation), pas des parties : tant que le cours n'est pas
rédigé, la somme des parties afficherait 1 h 30 au lieu de 15 h.

`buildCourse` et `flattenCourse` sont enfin utilisés : l'arbre alimente le
sommaire, et `flattenCourse(course)[0]` donne le point de départ réel du cours —
pas la première partie du dossier, ni celle de la première séquence si elle est
vide.

Le type des props dérive de la fonction plutôt que d'être réécrit :

```ts
type Course = ReturnType<
	typeof buildCourse<CollectionEntry<"sequences">, CollectionEntry<"parts">>
>;
```

`typeof buildCourse<…>` instancie la fonction générique avec les types réels.
Sans les paramètres, `ReturnType` retomberait sur les contraintes `Sequence` /
`Part` et perdrait titres et durées.

### En-tête, pied de page et fil d'ariane

`BaseLayout.astro` porte la coquille commune : `<header>` avec le nom du site
cliquable, `<main>`, `<footer>`. Le corps est en `flex-col` et `<main>` en
`grow` — le pied de page reste en bas sur une page courte, sans hauteur fixe ni
positionnement absolu.

`components/Breadcrumb.astro` reçoit `items: { label, href? }[]`. **Le maillon
sans `href` est la page courante** : pas de booléen `isCurrent` à tenir à jour
en double, et c'est lui qui porte `aria-current="page"`.

Le fil d'ariane dit *où l'on est*, pas ce qu'on lit : « Accueil / Séquence 1 /
Partie 2 ». Les titres en toutes lettres sont déjà juste en dessous ; les
répéter allongerait l'ariane sur trois lignes sans rien apprendre.

`Lesson.astro` reçoit les **entrées** `part`, `sequence` et `parts`, pas une
liste de chaînes. Une liste de props qui s'allonge (`title`, `sequenceTitle`,
`sequenceId`, `sequenceOrder`…) est le signe qu'il fallait passer l'objet.
La règle « les layouts ne chargent pas de données » tient toujours : c'est
`getStaticPaths` qui prépare tout, une seule fois par build.

Un lien d'évitement (« Aller au contenu ») ouvre `<body>` : visible seulement au
focus clavier, il évite de retraverser l'en-tête à chaque page.

### Le rail de la page de cours

`Lesson.astro` affiche à gauche, à partir de 1024 px, la séquence courante et
ses parties. Trois principes :

- **La position se déduit, elle ne se stocke pas** :
  `parts.findIndex((entry) => entry.id === part.id) + 1`. Un champ `index` dans
  le frontmatter deviendrait faux dès l'insertion d'une partie. Même chose pour
  le numéro affiché « 1.2 » : `séquence.order` + `part.order`.
- **Une partie au corps vide** (frontmatter seul) affiche « Contenu en cours de
  rédaction » : `!part.body?.trim()`.
- **La barre de progression porte `role="progressbar"`** avec
  `aria-valuenow/min/max` : une largeur en CSS ne dit rien à un lecteur d'écran.
- **La liste complète est `hidden lg:flex`.** Sur mobile elle repousserait le
  cours sous un écran de sommaire ; un lien « Voir les N parties » la remplace,
  sans dupliquer le balisage.

Le titre de séquence n'est **pas** répété au-dessus du titre de partie : le rail
le porte déjà, et le fil d'ariane donne la position. Trois rappels du même texte
à quelques lignes d'intervalle n'apprennent rien.

### Commentaires dans un `.astro`

Un `<!-- commentaire HTML -->` est **envoyé au navigateur** dans chaque page ;
un `// commentaire` du frontmatter disparaît au build. Les explications
destinées au code vont dans le frontmatter.

Contrôle après un `pnpm build` — il ne doit rien renvoyer :

```bash
find dist -name '*.html' -exec grep -ohE '<!--.{0,60}' {} \; \
  | grep -vE 'astro:|^<!--(\[|\])?-->'
```

Les deux exclusions sont des marqueurs de machine, pas du texte rédigé :
`<!--astro:…-->` délimite les îlots, et `<!---->` / `<!--[-->` / `<!--]-->` sont
les ancres d'hydratation des fragments Vue. Les commentaires d'un `<template>`
Vue, eux, sont bel et bien retirés en production par le compilateur.

### Rappels de vocabulaire

`components/CourseTerm.astro` lit les définitions de `content/glossary.json`.
Usage MDX : importer le composant, puis `<CourseTerm term="piano-roll" />`.
Le bouton natif reste accessible au clavier et au toucher ; le rappel reste
visible lorsqu’on le survole et se ferme avec Échap ou au défilement.
Le positionnement tient dans la largeur de l’écran, les couleurs suivent les
jetons du thème. Pas d’îlot Vue ni de dépendance supplémentaire.
Les rappels complètent l’explication visible du cours, sans donner de réponse
dans les quiz. Les acronymes restent développés lors de leur introduction.

### Test de positionnement

La sous-séquence 1.1 porte un test en **trois axes** (culture musicale, MAO,
JavaScript), quatre questions chacun. Données dans
`src/content/placement/<slug>.md` (frontmatter seul), calcul dans
`lib/placement.ts` (pur, testé), affichage dans `components/PlacementTest.vue`.

La première question MAO porte sur le rôle d'un séquenceur, plutôt que sur
l'abréviation `bd`, pour évaluer une notion générale avant d'apprendre Strudel.

- Un axe a un `threshold` et un booléen `skippable`. **Tous les axes
  `skippable` acquis → recommander de sauter la séquence.** JavaScript n'est
  pas `skippable` : la séquence 1 ne l'enseigne pas, elle le suppose ; un score
  faible donne un conseil (`advice`), pas un détour.
- `recommend()` refuse explicitement le cas « aucun axe sautable » :
  `[].every()` vaut `true` et recommanderait de sauter.
- Le schéma a **trois contrôles** : `answer` existe, chaque question désigne un
  axe déclaré, aucun seuil ne dépasse le nombre de questions de son axe. Les
  deux premiers vérifiés en cassant volontairement le fichier.
- `[part].astro` passe `nextSequence: course[index + 1]` ; `Lesson.astro`
  n'affiche le test que si la partie suivante est **dans la même séquence** et
  qu'une séquence suivante existe — sinon « continuer » et « sauter » se
  confondent.
- Les libellés de la recommandation viennent des données (`Intl.ListFormat`
  sur les axes), pas du gabarit : renommer un axe ne laisse pas une phrase fausse.
- Après validation, le focus va sur « Tes résultats » (`tabindex="-1"`) : sans
  ça, clavier et lecteur d'écran ne sauraient pas qu'un bloc est apparu.

Vérifié dans un vrai navigateur (playwright-core + chromium headless) : saut
recommandé avec musique et MAO à 4/4 et JS à 0/4, séquence 1 recommandée avec
musique à 0/4, focus sur le titre des résultats, aucune erreur console.

### Vidéos

**Une vidéo courte par sous-séance**, placée en tête de la page, juste après les
imports et avant l'accroche. Il n'y a pas de vidéo de séquence. Le plan complet
(durées, sous-séances sans vidéo, sujets complexes) est dans
`scripts-video/PLAN-VIDEOS.md`, et les scripts sont rangés par séquence dans le
même dossier.

- **Tournées** : présentation de l'équipe et du cours (`layouts/Home.astro`,
  `intro-v1.mp4`), prérequis (1.1, `pre-requis.mp4`) et **toutes les
  sous-séances des séquences 1 à 5**. Le fichier porte le nom de la page :
  `parts/resonance.mdx` → `public/videos/resonance.mp4`. Durées réelles dans
  `scripts-video/PLAN-VIDEOS.md`. Toutes sous-titrées sur boîte noire, via
  `components/Video.astro`.
- **Montage par script depuis le 2026-12-03** (hors dépôt,
  `~/Documents/FYC/_commun/auto/`) : le code est tapé en direct dans
  strudel.cc par un navigateur piloté, la voix est celle d'Antony, débruitée.
  Sont refaites ainsi les 1.2 à 1.5 et les S2 à S5 entières. Seuls la 1.1 et
  l'accueil restent les montages d'origine. Le zoom lent sur les images passe
  par le filtre `perspective` de ffmpeg, pas par `zoompan`, qui arrondit la
  position au pixel entier et fait trembler l'image.
- **À tourner** : `components/VideoPlaceholder.astro` en occupe exactement la
  place (16/9, aplat `night`, « Ici vidéo » en `lemon`), avec titre, durée et
  format. Il reste sur les pages de la S6. L'ADSR,
  d'abord prévue en une vidéo de 8 min placée en 4.1, est passée en deux
  vidéos de 4 min, une par page (décision d'Antony, 2026-11-20 : **une vidéo
  par sous-séance**). Le cahier des charges fixe 8 min **au maximum** et
  « 1/3 vidéo » sur l'ensemble ; il n'impose aucune vidéo de 8 min. Le jour du
  tournage, on remplace l'emplacement par `<Video>` au même endroit.
- **Le son de Strudel est capturé trop bas** par OBS (−31 à −44 LUFS quand il
  joue seul, contre −19 pour la voix). Le montage par script ramène chaque
  passage joué au niveau de la voix ; dans Kdenlive, il faut le remonter à la
  main.
- **La vidéo montre, elle ne résume pas la page** : le cahier des charges veut
  un contenu vidéo différent du texte. Seule exception : la 1.2 (histoire,
  images d'archives).
- Un composant dans le contenu impose le `.mdx` : la 1.2 est passée de `.md` à
  `.mdx` pour son emplacement. La page de la séquence 1 est revenue en `.md`,
  sans corps, comme les autres séquences.

L'accueil reprend l'accroche et les **trois promesses** de la vidéo de
présentation (version V2 des scripts de la scénarisation) : ce que la page
annonce doit être ce que la vidéo annonce.

### Images

Les images de contenu vivent dans **`src/assets/`**, jamais dans `public/` et
jamais chez un hébergeur tiers (postimages et compagnie) : un lien externe
pourrit sans prévenir, aucun build ne le détecte, et chaque visiteur verrait son
adresse IP partir chez un tiers. GitHub Pages publie jusqu'à ~1 Go par site : la
place n'est pas le sujet.

L'import d'asset donne le chemin haché, **déjà préfixé par `base`**, plus les
dimensions d'origine :

```mdx
import drumKit from "@/assets/Drum_set.svg";

<img src={drumKit.src} width={drumKit.width} height={drumKit.height} alt="…" />
```

- **Pas de `<Image />` pour un SVG.** Le composant cherche à rastériser, donc
  réclame `sharp`, et le build échoue sur `MissingSharp` — alors qu'un
  vectoriel n'a rien à optimiser. Pour une photo, `<Image />` serait le bon
  choix **si** `sharp` était installé ; il ne l'est pas, et la photo de la 2.3
  (901 px, Wikimedia Commons) est déjà à la bonne taille : `<img>` simple.
- **Une photo de vente n'est pas libre de droits.** La première TR-909 proposée
  portait le filigrane d'un magasin : refusée. Wikimedia Commons d'abord, et
  comparer l'empreinte SHA-1 du fichier avec celle qu'annonce l'API.
- **`width` et `height` sont obligatoires** : sans eux le texte sous l'image
  saute au chargement.
- **Un schéma sur fond transparent se pose sur un aplat fixe** (`bg-snow`) :
  sinon ses traits noirs disparaissent en thème sombre. Mais **la légende reste
  en dehors de cet aplat** — `figcaption` utilise `--tw-prose-captions`
  (`muted`) et ses liens `accent`, qui deviennent gris clair et jaune en thème
  sombre : illisibles sur du blanc. Erreur commise et corrigée en 1.4.
- **Une image sous licence se crédite deux fois** : une `<figcaption>` visible
  sous l'image, et une entrée dans `sources.yaml` rubrique `illustrations`.
  CC BY l'exige ; un site qui affiche une page « Sources » n'a aucune excuse.
  Le crédit est aussi copié dans le `<desc>` du SVG, pour qu'il voyage avec le
  fichier.

### Page Sources

**Obligatoire : toute source utilisée ou citée lors de la rédaction ou de la
modification d'un contenu de cours doit aussi figurer dans
`src/content/sources.yaml`, dans la même modification.** Un lien dans le
Markdown ne suffit pas. Réutiliser l'entrée existante si l'URL est déjà présente ;
sinon, ajouter une entrée avec un `id` unique, `title`, `url`, `category`,
`checkedAt` (date réelle de vérification) et `addedAt` (date d'ajout), ainsi que
`author` et `note` si utiles.
Avant de terminer, vérifier que toutes les sources du contenu ajouté ou modifié
sont bien présentes dans ce fichier, sans doublons.

`/sources` : `pages/sources.astro` charge, `layouts/Sources.astro` groupe par
rubrique. **Chaque URL est contrôlée avant d'être ajoutée** et `checkedAt`
reçoit la date : HTTP 200 pour une page, API oEmbed de YouTube pour une vidéo
(elle renvoie aussi le vrai titre et l'auteur). Medium répond 403 aux robots :
URL confirmée par un index de recherche, dit dans la `note`. La page affiche la
date `addedAt` la plus récente.

Une rubrique peut porter une `description` (facultative, dans
`layouts/Sources.astro`) quand son intitulé ne suffit pas — un nom propre ne dit
pas pourquoi il est là. **Toute affirmation sur une personne y est traitée comme
une URL** : elle n'est publiée que si une source de la page l'atteste, et la
`note` de cette source le dit. « Mainteneuse du projet Strudel » tient sur le
portrait WebExpo (« Jade is a maintainer of Strudel », 4 février 2026), recoupé
par le dépôt `tidalcycles/strudel` où son compte `daslyfe` est le deuxième
contributeur. Hackaday, la source citée au départ, ne dit que son usage de
l'outil : elle ne suffisait pas.

### Pièges `astro check`

Dans `BaseLayout.astro`, `interface Props` placée *après* du code utilisant
`Astro.url` a donné « Property 'title' is missing in type
'Record<string, any>' ». La remonter juste sous les imports a suffi.

### Idiomes Astro 7 à utiliser

Ces API existent dans la version installée ; ne pas les réimplémenter à la main.

- **Types d'entrées : `CollectionEntry<"parts">` / `CollectionEntry<"sequences">`**,
  générés dans `.astro/content.d.ts`. Ne jamais redécrire à la main la forme d'une
  entrée (`{ id, data, body, rendered, filePath }`) — le type dérive du schéma Zod
  et suit ses évolutions tout seul.
- **Filtrage : `getCollection("parts", (part) => part.data.sequence.id === id)`**.
  Le second argument est un prédicat ; pas de boucle `map` + `push` pour filtrer.
- **Tri : `Array.prototype.toSorted()`** (Node >= 22), qui ne mute pas le tableau
  reçu — c'est ce que fait `byOrder` dans `lib/course.ts`.
- **Routes dynamiques :** `export const getStaticPaths = (async () => {…})
  satisfies GetStaticPaths` pour le typage des params, et
  `type Props = InferGetStaticPropsType<typeof getStaticPaths>` pour celui des
  props. Les deux types viennent de `astro`.
- **Zod :** importer `z` depuis **`astro/zod`** — c'est **Zod v4** dans Astro 7.
  `import { z } from "astro:content"` est officiellement déprécié.
  Utiliser les affinements plutôt qu'un `z.number()` nu quand le domaine l'exige
  (`z.number().int().positive()` pour `order`).
- Pas de `console.log` laissé dans le frontmatter d'une page : il s'exécute au
  build et pollue la sortie de `astro build`.

### Îlots Strudel

`src/components/StrudelRepl.vue` enveloppe **le REPL officiel de Strudel** — le
même éditeur que sur strudel.cc : `@strudel/repl` fournit l'élément personnalisé
`<strudel-editor>`, code modifiable, coloration, surlignage des notes jouées,
`Ctrl+Entrée` pour réévaluer.

Le paquet pèse **1,8 Mo** une fois bundlé. Il est donc chargé par `await import()`
**au premier clic**, jamais par un import en tête de fichier. Deux raisons
cumulatives : le poids, et le fait qu'un import statique serait exécuté par Astro
dans Node au moment du build, où Strudel plante.
Contrôle : `grep -oE 'rel="modulepreload"[^>]*' dist/index.html` doit rester vide.

Trois pièges propres à ce composant :

- **`initAudioOnFirstClick()`** est appelé à l'import du paquet et s'abonne au
  *prochain* clic. Le nôtre est déjà passé quand l'import se termine, donc le
  composant réveille lui-même le contexte : `await getAudioContext().resume()`.
  Sans ça, l'`AudioContext` reste `suspended` et rien ne sort.
- **`<strudel-editor>` insère son éditeur en frère suivant**, pas en enfant
  (`parentElement.insertBefore(container, this.nextSibling)`). Il lui faut donc
  un conteneur parent bien à lui.
- **Les styles de l'éditeur ne peuvent pas être `scoped`** : CodeMirror est
  inséré par l'élément personnalisé, pas par Vue, donc sans attribut de portée.
  Les quelques règles d'encombrement vivent dans `global.css`.

Un `onUnmounted` coupe le scheduler, sinon le son continue après la disparition
du composant.

Le composant a besoin d'une directive `client:*` **partout** où il est utilisé,
sinon le bouton s'affiche mais reste inerte. Dans un `.astro` (`Home.astro`) il
s'importe et s'utilise directement : MDX n'a jamais été nécessaire pour ça, il
l'était uniquement parce que le contenu du cours est du Markdown. Un composant
framework inséré dans un `.md` n'est pas rendu : il faut du `.mdx`. `mdx()` est branché dans `astro.config.mjs`
et le `pattern` des deux loaders accepte `**/*.{md,mdx}` ; dans un `.mdx` le
composant doit être **importé explicitement**, rien n'est implicite comme en
`.astro`. Vérification qui tranche, sur le build et pas dans le navigateur :
`grep -c astro-island dist/…/index.html` doit renvoyer ≥ 1.

**Mais compter les îlots ne suffit pas.** Un îlot peut être présent dans le HTML
et ne jamais s'hydrater : Astro sérialise les props pour les rejouer dans le
navigateur, et une prop qu'il ne sait pas sérialiser fait échouer l'hydratation
avec un `TypeError` en console — l'îlot s'affiche quand même, rendu côté
serveur, et reste **inerte**. Constaté en passant l'objet `ImageMetadata`
complet d'un import d'asset à un composant Vue : « Error parsing props … t is
not iterable ». Correctif : ne passer que des **valeurs simples**
(`src`, `width`, `height`), jamais un objet venu d'une API d'Astro.

Le seul contrôle qui tranche est donc un **clic dans un vrai navigateur**, avec
la console surveillée. Compter `astro-island` ne détecte que l'oubli de
`client:*`.

### Les visualisations de Strudel ne s'intègrent pas dans un bloc

`.pianoroll()`, `.punchcard()` et `._scope()` dessinent dans un canvas
`#test-canvas` ajouté à `<body>`, en `position: fixed` et plein écran. C'est
conçu pour l'éditeur plein écran de strudel.cc, où ce canvas **est** le fond.

Dans une page de cours, mesuré : le canvas peint un lavis clair par-dessus le
texte et le rend illisible, et aucune marque n'y apparaît — relevé de densité
sur tout le tampon, **zéro pixel sombre**. Le cours ne les utilise donc pas dans
ses blocs : il explique la vue et renvoie à strudel.cc pour la voir. Le lien `https://strudel.cc/#IA%3D%3D` charge un espace encodé en base64 :
l’éditeur est visuellement vide et ne restaure pas le dernier motif enregistré.
Un fragment vide ne suffit pas. Vérifié dans le navigateur et dans le décodeur
public du REPL. La 1.5 utilise `c4` après `c d e f g a b` : l’octave implicite
est 3 ; son clavier reçoit aussi `octave={3}`.
Les grilles du cours sont dessinées par `components/PatternStrip.astro`.

**La frise d'arrangement** (`components/ArrangementStrip.astro`, 7.3) montre
un `arrange()` en mesures × pistes. Les plages « 5–12 » sont calculées par
`barSpans()` (`lib/arrangement.ts`, testé) : on ne les écrit jamais à la main.
Les repères (`marks`) et les pistes jouées viennent d'un `queryArc` sur le
motif réel, pas d'une lecture du code. Vérifié le 2026-12-19 :
**`arrange()` fait repartir chaque section de son cycle 0**. Un `lastOf(8)`
dans une montée de huit mesures commençant en 5 tombe donc en 12, et pas en 8
ou en 16. Une piste qui ne joue qu'un coup (la voix) n'est pas listée dans la
section : seul son repère apparaît.

**`#test-canvas { display: none }`**, toujours. Le canvas n'existe pas
seulement quand on l'appelle : `<strudel-editor>` exécute `getDrawContext()`
dès son installation, donc il est créé sur toute page où un bloc a été chargé.
Une ancienne règle le montrait dans un panneau d'angle pendant la lecture (avec
un marqueur `data-strudel-playing` sur `<html>`) : les apprenants voyaient un
rectangle blanc vide à chaque Play. Pas de `!important` : le style en ligne de
la bibliothèque fixe taille et position, jamais `display`.

### Un seul bloc sonore à la fois

Une page de cours porte plusieurs `StrudelRepl`. Sans arbitrage, lancer le
second pendant que le premier tourne superpose deux rythmes sans rapport, et
l'apprenant croit avoir mal écrit son code. `lib/exclusive.ts` tient le lecteur
actif au niveau du module : `playback.claim(stop)` arrête le précédent,
`playback.release(stop)` ne libère que si l'appelant est bien l'actif — sans
cette garde, un composant démonté en arrière-plan effacerait le lecteur qui
vient de prendre sa place.

La fonction passée à `claim` doit être une **référence stable** (`stopHere`,
déclarée une fois) : une fonction recréée à chaque appel ne serait jamais
reconnue, et le bloc s'arrêterait lui-même.

### Les sons de batterie sont servis par le site

`public/samples/uzu-drumkit/` est une copie du dépôt `tidalcycles/uzu-drumkit`
(Unlicense, 41 fichiers, 2,7 Mo) : c'est le kit que le REPL charge par défaut
pour `s("bd")`. `loadDrumKit(samples)` (`lib/strudel-sound.ts`) l'enregistre.

- **La base est passée en second argument de `samples()`**, via `withBase()`,
  et le `_base` est retiré du `strudel.json`. Strudel sait la déduire de l'URL
  du fichier, mais `getBaseURL()` en retire la barre finale : le dossier se
  collerait au nom du son (`uzu-drumkitbd/…`). Un test le verrouille.
- **La page contient deux copies de Strudel.** `@strudel/repl` est publié déjà
  assemblé, avec la sienne (« @strudel/core was loaded more than once » en
  console). Chaque copie a **son propre registre de sons** : appeler le
  `samples` de `@strudel/webaudio` ne change rien à ce que joue le REPL — vérifié,
  `bd` partait toujours chez GitHub. `StrudelRepl` passe donc à `loadDrumKit` le
  `samples` que le REPL publie sur `globalThis` (pour le code de l'apprenant),
  **après** `editor.prebaked` : le dernier enregistrement d'un nom l'emporte.
- **`.bank()` reste sur GitHub** : `ritchse/tidal-drum-machines` enregistre de
  vraies machines du commerce, licence floue. On ne le copie pas.
- Avant ce changement, la carte de la 1.4 chargeait `tidalcycles/dirt-samples`,
  qui n'a ni `rim`, ni `oh`, ni `rd` : trois boutons muets, **aucune erreur**.
  Un nom absent de la banque ne lève rien ; seule une écoute (ou la liste des
  requêtes `.wav` dans un navigateur) le révèle.
- **Un nom inconnu s'encadre quand même.** Le surlignage suit les événements
  du motif, pas les sons trouvés : `ohh` s'encadre à son temps, muet, avec
  seulement « sound ohh not found » en console. Le cours (2.5) affirmait le
  contraire ; vérifié par captures d'écran pendant la lecture. Attention :
  compter les `[style*="outline"]` par sondage en JavaScript a donné un faux
  « jamais encadré » — se fier à l'image. Même piège avec les synthés :
  `s("sinus")` (au lieu de `sine`) se tait, sans erreur.
- **Les virgules d'un accord ont besoin de crochets.** Dans
  `note("<a2,c3,e3 f2,a2,c3>")`, les virgules découpent tout le motif : les
  notes des deux accords se mélangent à chaque cycle, sans erreur. La bonne
  écriture est `<[a2,c3,e3] [f2,a2,c3]>`. Hors chevrons, la virgule seule suffit :
  `n("0,2,4")` et `n("[0,2,4]")` jouent le même accord (vérifié dans le REPL
  du site) ; la 3.5 introduit donc l'accord sans crochets, et les crochets
  avec les chevrons.
- **Commenter `setcpm()` ne remet pas le tempo par défaut.** Le bloc garde
  le dernier tempo réglé, même après Stop puis Play (`scheduler.cps` reste à
  0,533 après `setcpm(128 / 4)`) ; seul un rechargement de la page revient à
  120 BPM. Pour comparer deux tempos, changer le nombre. La 3.1 affirmait le
  contraire ; vérifié dans le REPL du site.
- **Pour vérifier un motif sans l'écouter**, interroger le motif évalué :
  `editor.repl.state.pattern.queryArc(0, 2)` rend les événements (instant,
  durée, note, son). C'est ce qui a servi à vérifier chaque note de la S3.
- **Pour vérifier un réglage de son sans l'écouter**, mesurer la sortie : en
  enveloppant `AudioNode.prototype.connect` *avant* le premier clic, chaque
  connexion vers `ctx.destination` est doublée vers un `ScriptProcessor`
  (niveau) et un `AnalyserNode` (spectre par bandes). Le serveur de dev
  recharge la page à chaque fichier de contenu créé : mesurer après avoir
  écrit, pas entre deux fichiers. C'est ce qui a servi pour la S4.

### Sound design (S4) : ce que les mesures ont montré

Chaque affirmation sonore de la S4 a été mesurée dans le REPL du site.

- **Un filtre sur un `sine` ne fait rien d'audible.** Une sinusoïde n'a que
  sa fréquence : de `lpf(8000)` à `lpf(1000)`, moins de 1 dB d'écart et aucun
  changement de timbre. Le pad passe donc en `sawtooth` à partir de la 4.3
  (synthèse soustractive) ; sur la dent de scie, la bande 3–6 kHz perd 24 dB.
- **Les charlestons de la TR-808 n'ont presque rien sous 6 kHz** (−30 dB
  sous 3 kHz). `hpf(4500)` ne s'y entend presque pas, l'effet n'apparaît que
  vers 8 000–10 000. La 4.3 le dit, et fait d'abord entendre le passe-haut sur
  le pluck.
- **La grosse caisse 808 est déjà courte** (−40 dB en 85 ms). Une enveloppe
  ne peut que raccourcir un sample : `.decay(0.1)` la rend à peine plus sèche.
  L'exercice de la 4.2 était donc inaudible (retour d'Antony, 2026-11-20) : il
  utilise **`bd:1`**, le « boum » long de la 808 (1,2 s seul, environ 1 s
  avec `decay(1.2)` à 128 BPM, 0,34 s à `0.4`, 0,14 s à `0.15`). La 4.2
  présente l'écriture `son:numéro` (enregistrements numérotés à partir de 0) ;
  le morceau garde `bd`.
- **Enveloppe par défaut d'un synthé** : `[0.001, 0.05, 0.6, 0.01]`. Un
  `decay` écrit **sans** `sustain` met le sustain à ~0 : le son s'éteint.
  Un sample sans enveloppe joue en entier.
- **Une attaque plus longue que la note** l'empêche d'atteindre son maximum :
  note de 0,125 s avec `attack(0.5)`, −13 dB.
- **Une note du pluck dure 0,117 s**, pas 0,23 : `[0 ~ 1 ~ 2 ~ 4 ~]` occupe un
  demi-cycle, donc une case = 1/16 de cycle (vérifié par `queryArc`). C'est
  l'**écart entre deux notes** qui vaut 0,234 s, soit le `delaytime(60 / 128 / 2)`
  de l'équipe : l'écho retombe sur la note suivante, pas dans les silences. La
  première rédaction de la 4.1 et de la 4.5 affirmait le contraire.
- **Le decay se fait entendre sur une note longue** (`note("d4")`, 1,875 s),
  pas sur le pluck : avec `sustain(0)`, il reste `1 − 0,117 / decay` du volume
  à la fin d'une note du pluck (60 % à `0.282`, 90 % à `1.2`). La 4.1 fait donc
  entendre attack et decay sur une note longue en `triangle`, puis revient au
  pluck (retour d'Antony, 2026-11-20).
- **Un curseur d'enveloppe ne descend jamais à 0.** Antony a entendu un
  grésillement au casque en 4.1 (2026-11-20) : le curseur `attack` démarrait à
  `0.005` sur une course `0 → 0.5`, bouton collé au bord gauche, et le moindre
  geste l'envoyait vers 0. Mesuré sur un `sine` (dérivée seconde rapportée au
  pic, 0,0033 sans clic) : `attack(0)` 0,0218, `attack(0.005)` 0,0071,
  `attack(0.02)` 0,0042. Le fondu de fin (release minimal 0,01 s) ne clique
  pas, et déplacer un curseur ne retarde pas le séquenceur (aucune tâche
  longue). Minimums retenus : `attack` 0,005, `decay` du pluck 0,1, `decay` de
  la grosse caisse 0,05. **Non vérifié à l'oreille** : à confirmer au casque.
- **Le schéma des zones de fréquences** (`components/FrequencyZones.astro`, 4.3)
  est dessiné à partir de mesures, pas d'un manuel : spectre moyen de chaque
  couche avec les réglages de la 4.6, en tiers d'octave, zone à moins de
  10 dB du pic. Grosse caisse 40–200 Hz, sub 50–65, pad 200–1 300, pluck
  400–1 600 (notes du code S4 de l'équipe, sans filtre, remesuré le
  2026-11-20), clap 630–6 400, charleston 6 400–16 000. Aucune image libre de
  Commons ne montrait ces couches. Si un réglage du morceau change, remesurer.
- **`slider(valeur, min, max)`** : déplacer le curseur réécrit le premier
  nombre dans le code et s'applique à l'événement suivant, sans réévaluer.
  Le widget est `aria-hidden` : la page dit que taper le nombre puis
  `Ctrl + Entrée` revient au même.
- **`_nom:`** coupe un bloc nommé (et `_$:` un bloc `$:`) ; plusieurs blocs
  cohabitent, et un `.bank()` posé sur le bloc de batterie ne touche pas les
  synthés (vérifié avec `queryArc`).
- **Un tableau dans un `<details>` débordait** à droite : `prose` le met à
  `width: 100%`, et les marges latérales de 1,5 rem des encadrés s'y
  ajoutaient. Corrigé dans `global.css` (`width: calc(100% - 3rem)`). Sur
  mobile, garder ces tableaux à deux ou trois colonnes, sans long code :
  à 375 px tout tient, à 320 px un tableau dépasse encore légèrement.
- **Piège d'affichage** : chaque curseur s'accompagne d'une
  `<img class="cm-widgetBuffer">` que le préflight de Tailwind et `prose`
  transformaient en bloc avec marges (ligne de 94 px au lieu de 29).
  Corrigé dans `global.css` ; contrôle : aucune `.cm-line` de plus de 40 px.

### Samples personnels (S5) : le pack de Théo

Le pack est dans **`public/samples/s5/`** (sons Splice choisis par Théo, 2026-11-26 ; **licence non réglée**, voir « Écarts connus ») :
`drums/bd`, `drums/sd`, `loops/bass_loop`, `loops/bass_loop_SC`,
`loops/hh_percs_loop`, `vocals/shout`. Chaque bloc de la S5 l'importe
lui-même par `samples({…}, 'https://raw.githubusercontent.com/Antony35/La-Recette-du-Rythme/main/public/samples/s5/')` :
c'est le code que l'apprenant écrira ailleurs, et aucun composant ne change.
**Ne pas déplacer ce dossier** : l'adresse brute de `main` est écrite dans
toutes les pages de la S5.

- **Pas de pad ni de synthé** (décision d'Antony, 2026-11-30) : la
  scénarisation prévoyait « Basse et pad » (5.4) et « Synthé et variation »
  (5.5) ; les titres suivent le morceau de Théo (basse en boucle, voix et
  variation). Le pad et le synthé reviendront peut-être en S6.
- **`bd` et `sd` remplacent ceux de Strudel** sur la page dès l'import (le
  dernier enregistrement d'un nom l'emporte) : les motifs de la S2 jouent
  tels quels.
- **Les boucles tombent juste à 128 BPM** : basse 3,75 s (deux mesures,
  `.slow(2)`), charlestons 7,5 s (quatre mesures, `.slow(4)`). Sans `.slow()`,
  la boucle repart à chaque cycle et ses copies se superposent (un sample
  joue en entier). `.fit()` donne `speed 0.5, unit "c"` : la boucle remplit
  ses cycles à tout tempo, et sa hauteur change (−6 % à 120 BPM).
- **Une boucle lancée joue jusqu'au bout** : réévaluée avec `.gain(0)` à
  2 s, la boucle de charlestons a sonné jusqu'à 7,5 s, puis s'est tue
  (sortie coupée, analyseur). Un réglage ne s'entend qu'au prochain départ ;
  la 5.3 le dit.
- **`bass_loop_SC.wav` a un sidechain gravé** : creux d'environ 15 dB au
  début de chaque temps (enveloppe RMS comparée aux 32es de boucle). Il sert
  en 5.4, en 5.5 et dans le pattern de secours de la 5.6 : avec la basse
  brute, le grave y était brouillon (Antony, 2026-12-03). Seule la 5.6
  repart de `bass_loop.wav`, pour enseigner `.duckorbit()` ; jamais les deux
  à la fois.
- **Le sidechain en direct marche** : sortie coupée, grosse caisse en
  `postgain(0)`, basse seule sur l'orbite 2 : creux de 0 dB à `duckdepth(0)`,
  ~7 dB à `0.5`, ~25 dB à `0.95`, ~32 dB à `1`. **Le morceau utilise `0.62`**
  (≈ 8 dB), réglé à l'oreille par Antony (2026-12-03) : `0.95`, la valeur de
  Théo, était trop fort. `duckattack` est le temps de
  **remontée** (doc de Strudel), pas d'attaque.
- **`shout.wav` atteint son maximum à 120 ms** : `.early(0.03)` (56 ms à
  128 BPM) rapproche l'accent du temps.
- **`.lastOf(8, x => x.fast(2))`** : quatre `sd` sur les contretemps de la
  8e mesure (`queryArc`). Le commentaire « toutes les 4 mesures » du code de
  Théo était faux.
- **Le bouton Raw de GitHub ne marche pas dans Strudel.** Son lien
  (`github.com/…/raw/refs/heads/main/…`) répond 302 vers l'adresse brute, avec
  un `access-control-allow-origin` vide : le `fetch` échoue (« Failed to
  fetch »), le son reste muet (pic 0), aucune erreur dans l'éditeur. Seule
  `raw.githubusercontent.com` répond avec `*`. La 5.2 fait donc construire
  l'adresse (domaine changé, `/blob` retiré) et met en garde contre ce bouton.
- **Les deux erreurs de l'exercice 5.2 sont muettes** : `sn` n'est pas dans
  `soundMap`, et `vocal/shout.wav` répond 404 ; aucune erreur dans l'éditeur.

### Un seul moteur audio par page

`lib/strudel-sound.ts` garde son état **au niveau du module** : deux îlots qui
l'importent partagent un `AudioContext` et un téléchargement. C'est la promesse
à vérifier quand on ajoute un composant sonore — en instrumentant le
constructeur dans la page :

```js
await page.addInitScript(() => {
	window.__ctxs = [];
	const Orig = window.AudioContext;
	window.AudioContext = class extends Orig {
		constructor(...a) { super(...a); window.__ctxs.push(this); }
	};
});
// après avoir cliqué dans les deux îlots : window.__ctxs.length doit valoir 1
```

`superdough(value, time, durée)` est le déclencheur **ponctuel**, réexporté par
`@strudel/webaudio` ; `webaudioRepl()` ferait tourner une boucle, ce qui n'est
pas ce qu'on veut sur un clic.

Côté Vue : `<script setup lang="ts">` (le projet est en TypeScript strict),
`ref()` pour ce qui est affiché, une variable ordinaire pour ce qui ne l'est pas
(l'élément et son éditeur), et `onUnmounted` pour couper le son.

Avant l'arrivée du REPL, un `StrudelPlayer.vue` appelait `initAudio()`,
`samples()` et `webaudioRepl()` à la main. Il jouait, mais ne permettait rien
d'éditer. Son code, très commenté, reste consultable :
`git show 88fef30:src/components/StrudelPlayer.vue`.

## Conventions

- **Imports via l'alias `@/`** (déclaré dans `tsconfig.json`), jamais de `../..`.
- **Identifiants de code en anglais** (`parts`, `order`, `objective`,
  `durationMinutes`), **URLs et contenu en français** (`/cours/…`).
- Formatage Biome : **indentation par tabulations**, guillemets doubles, imports
  organisés automatiquement. Biome suit `.gitignore` et exclut `public/`.
- TypeScript en `astro/tsconfigs/strict`.
- Commentaires et messages d'erreur rédigés en français.
- Dans les textes du cours, développer les acronymes entre parenthèses à leur
  première apparition. Si leur sens est l'objet d'une question, placer le
  développement dans le corrigé pour ne pas donner la réponse.

## Types des paquets sans déclarations

Les trois paquets `@strudel/*` sont du JavaScript sans types. `src/types/strudel.d.ts`
déclare **uniquement ce que le projet appelle vraiment**. En ajouter un usage
(`setCps`, `pause`…) suppose de compléter ce fichier, pas de basculer en `any`.

## Écarts connus (état au 2026-11-18)

- **Séquences 1 à 7 rédigées** (1.1 à 1.5, 2.1 à 2.5, 3.1 à 3.6, 4.1 à
  4.6, 5.1 à 5.6, 6.1 à 6.6, 7.1 à 7.5), chaque partie avec son quiz.
  La S8 a un titre, un objectif, un niveau, une durée et un équipement.
  Dans les vidéos de la S4, la voix annonce le geste, puis le curseur bouge en silence.
- **La S7 n'a que cinq sous-séances**, contre six dans la scénarisation :
  « Raccourcis clavier » (ancienne 7.2) est supprimée (décision d'Antony,
  2026-12-19). Elle ne faisait que rappeler Ctrl + Entrée (1.3) et le `_`
  devant un nom (4.6, repris en 5.6). Seul **Ctrl + .** était nouveau : il
  est présenté en 1.3, à côté du bouton Stop, et rappelé en 7.5 pour
  arrêter la prise sur le temps.
- **La S4 enseigne `slider()`**, sur décision d'Antony (2026-11-18), alors que
  la scénarisation le réservait à la 7.1 (« Les sliders »). La 7.1 réutilise
  cette fonction pour caler l’ouverture d’un filtre sur un début de mesure.
- **La séquence 3 est entièrement en ré mineur** et construit le morceau fil
  rouge (voir plus bas) : *pluck* `note("d4 ~ e4 ~ f4 ~ a4 ~")` en 3.2, réécrit
  en numéros avec `.scale("D4:minor")` en 3.4, pad en 3.5, assemblage en 3.6.
  Les chevrons `< >` y sont introduits (3.3) ; le morceau de la 3.6 est le
  point de départ de la séquence 4. Tout son code a été évalué dans le REPL du
  site (notes produites vérifiées une à une) ; les volumes sont ceux de l'équipe.
- `components/ImagePlaceholder.astro` n'est plus utilisé (la photo de la 2.3
  est arrivée) ; gardé pour les prochaines images manquantes.
- **Deux copies de Strudel par page** (voir « Les sons de batterie… ») : le
  `getAudioContext().resume()` de `StrudelRepl` réveille le contexte de *notre*
  copie, pas forcément celui du REPL. Le son sort quand même ; à vérifier sans
  l'option d'autoplay du navigateur de test avant d'y toucher.
- **Contenu repris de zéro** d'après la scénarisation : 8 séquences (15 h).
  Les états « à venir » et « contenu en cours de rédaction » restent visibles
  pour les séquences 4 à 8.
- **Niveau sonore des vidéos** : −16 LUFS partout, sauf la 1.1 (−13) et
  l'accueil (−23), pics sous −1 dB. Viser −16 LUFS pour les suivantes ; `loudnorm` en mode dynamique peut créer des pics sur les sons percussifs (+0,9 dB mesuré en 5.3).
- Les **niveaux** (1 : S1–S3, 2 : S4–S5, 3 : S6–S8) sont une lecture de la
  vidéo de présentation, pas un découpage écrit dans la scénarisation : à valider.
- Les références historiques de la scénarisation (Xenakis, George Lewis,
  Collins & McLean) n'ont **pas d'URL** : absentes de `/sources` tant qu'aucune
  source vérifiée n'est choisie.
- **Les sons de la S5 viennent de Splice** (Théo, 2026-11-30), et non d'une
  création de l'équipe. Les conditions de Splice autorisent ces sons **dans
  un morceau**, mais interdisent de les redistribuer **seuls** ou dans un
  pack de samples. Or le dépôt public les sert fichier par fichier, et la S5
  les fait télécharger. À trancher avec Théo avant la mise en ligne.
- Il n'y a **pas de troisième état « système »** dans l'interrupteur de thème.
- **Deux avis `pnpm audit` restent ouverts** (`js-yaml`, `nanoid`), transitifs et
  cantonnés au build — voir la section Sécurité ci-dessous.

## Idées mises de côté

À reprendre **si le cours est fini en avance** (décision d'Antony, 2026-11-20 :
priorité à terminer les séquences).

- **S4 : beaucoup de paramètres pour un débutant en musique** (attack, decay,
  sustain, release, lpf, hpf, lpq, hpq, room, delay, delaytime,
  delayfeedback, orbit). Trois pistes, de la moins chère à la plus chère :
  1. ~~Un aide-mémoire~~ **fait le 2026-11-20** : dans le corps de
     `sequences/sound-design.md`, replié dans un `<details>` (une ligne
     au-dessus de la liste des parties), quatre tableaux par famille, et un
     renvoi en fin de 4.6 (lien par `withBase()`). Pas dans les pages de
     cours : en haut, il gênait la lecture ; en bas, il fallait le répéter.
     Modèle à reprendre pour les séquences suivantes si besoin.
  2. **Dans les vidéos, sans les allonger** : un « avant / après » de quelques
     secondes par paramètre, la même boucle avec l'effet coupé puis réglé.
  3. **Des exemples tirés de vraie musique**, de tous genres, pour chaque
     effet. C'est le plus parlant, mais aussi le plus coûteux : chaque
     référence doit être sourcée (voir « Page Sources »), et le cours ne doit
     reproduire aucun extrait protégé.

## Sécurité

Le site est statique : pas de serveur, pas de formulaire, pas d'entrée
utilisateur. La surface d'attaque tient en trois points, à garder en tête.

- **Un `.mdx` est du code exécuté**, au build (Node) comme dans le navigateur.
  Une partie de cours peut importer n'importe quoi. Relire les fichiers de
  `content/` comme du code, surtout s'ils viennent de l'extérieur.
- **Les sons de base sont servis par le site** (`public/samples/`), mais le
  REPL télécharge encore au clic ses index de sons et les machines de `.bank()`
  depuis `raw.githubusercontent.com`. Dépendance à un tiers, sans intégrité
  vérifiable ; acceptable pour un site de cours.
- **`pnpm audit` avant chaque montée de version.** Les avis transitifs qui ne
  touchent que le build (`js-yaml`, `nanoid`) ne sont pas des failles du site
  publié : rien de tout ça n'atterrit dans `dist/`. Ne pas les corriger à coups
  d'`overrides` majeurs. Les remontées **patch** sur une chaîne de dev, elles,
  sont gratuites : voir `overrides` dans `pnpm-workspace.yaml` (pnpm ≥ 10 lit les
  overrides là, pas dans `package.json`).

## Ajouter du contenu

### Ton du cours

- **Vouvoiement partout**, y compris dans les libellés d'interface et les
  messages d'erreur des composants. Le site s'adresse à un groupe d'apprenants,
  pas à un copain.
- L'impératif se met au pluriel (« tapez », « écoutez », « revenez à `4` »).
- Tourner la phrase plutôt que d'accorder au masculin : « vous êtes prêt·e·s »
  s'évite en écrivant « tout est prêt ».
- Contrôle, qui doit revenir vide :

  ```bash
  grep -rnE "\b([Tt]u|[Tt]on|[Tt]a|[Tt]es|[Tt]oi|te)\b" src/content src/components src/layouts
  ```

### Quatre temps, tout le cours

Le cours fait de la **techno** : tous les motifs sont en **quatre temps**,
de la séquence 2 à la fin. La vidéo 2.1 le promet aux apprenants (« pour la
suite du cours… ») ; la valse (`s("bd hh hh")`) n'y apparaît qu'une fois,
comme contre-exemple. `*8` et `*16` ne sont pas des « temps » mais des coups
plus serrés **dans** les quatre temps (le charleston de la techno).

### Le morceau fil rouge

Les séquences 2 et 3 mènent à un morceau composé par l'équipe. La S2 en
construit la batterie : `~ hh ~ hh ~ hh ~ hh` (charleston entre les temps) en
2.2, la TR-808 en 2.3, puis en 2.4 `setcpm(128 / 4)` et :

```js
stack(s("bd*4"), s("~ cp ~ cp"), s("~ hh ~ hh ~ hh ~ hh")).bank("RolandTR808")
```

La 2.5 fait réparer cette batterie. Chaque bloc `StrudelRepl` a son propre
tempo : un `setcpm()` ne déborde pas sur les autres blocs de la page (vérifié).
La S3 y ajoute, **en ré mineur**, le *pluck* (`sawtooth`) et le pad (`sine`).
Le code d'origine de l'équipe utilisait `$:`, `@`, `.slow(2)` et `bb4` ; le
cours n'en garde aucun. `[première moitié] <[fin A] [fin B]>` remplace
`.slow(2)` (un motif sur deux cycles), les numéros de `.scale()` évitent
d'écrire le bémol, et `stack()` reste l'écriture du cours (`$:` en S4).

La S4 joue **le code « S4 » de l'équipe, notes comprises** (décision
d'Antony, 2026-11-20, après une première version sur les notes de la 3.6) :
pluck `note("g#4 ~ ~ c5 ~ ~ a4 ~").fast(2)`, sub `note("g#1 ~ ~ c2 ~ ~ a1 ~").fast(2)`
(mêmes notes, trois octaves plus bas), pad
`note("[g#3,c4,d#4]@4 [c4,e4,g4]@3 [a3,c4,e4]@1").slow(2)` (la bémol majeur un
cycle, do majeur trois quarts, la mineur un quart ; vérifié avec `queryArc`).
Conséquences :

- **les notes restent en lettres** : ces six hauteurs (do, ré dièse, mi, sol,
  sol dièse, la, dont trois demi-tons consécutifs) n'appartiennent à aucune
  gamme de Strudel, donc `.scale()` ne peut pas les écrire sans changer de
  notes ;
- `.fast(2)` est expliqué en 4.1 (pluck), `@` et `.slow(2)` en 4.2 (pad) ;
- les pages le présentent comme **« le morceau de la séquence 4 »**, jamais
  comme « le morceau d'origine de l'équipe » (demande d'Antony, 2026-11-20).
  La fin de la 3.6 annonce « un nouveau morceau, avec les mêmes couches et
  d'autres notes ». La vidéo 3.6, déjà tournée, dit seulement « en séquence 4,
  on va le sculpter » : à vérifier si cette phrase reste juste ;
- le delay de l'équipe (`60 / 128 / 2`, deux cases) fait retomber l'écho deux
  fois sur trois dans un silence du pluck ;
- le **pad passe en `sawtooth`** en 4.3 (voir « Sound design (S4) ») ; son
  `gain` tombe à `0.1`, valeur de l'équipe ;
- la 4.6 écrit le morceau en **blocs nommés** (`batterie:`, `sub:`, `pluck:`,
  `pad:`), un par couche, plutôt qu'en `$:` (idée d'Antony, 2026-11-20 : le
  public est développeur). Le nom est un *label* JavaScript, pas une
  variable : le transpileur réécrit `nom: expr` en `expr.p('nom')`. Vérifié
  dans le REPL : `_nom:` et `nom_:` coupent le bloc ; **deux blocs du même nom
  s'écrasent sans erreur** (seul le dernier joue, `$` est le seul nom rendu
  unique) ; réutiliser le nom dans un autre bloc donne « … is not defined ».
  La batterie y garde un `.bank()` commun sans rendre les synthés muets ;
- **aucune dent de scie ne joue au-dessus de `.gain(0.12)` dans la S4** :
  pluck à `0.12` (l'équipe avait `0.18`), pad en `sawtooth` à `0.12` en solo
  et `0.1` dans le morceau, note longue `triangle` de la 4.1 à `0.12`. Les
  `sine` (pad de la 4.2 à `0.3`, sub à `0.5`) et la batterie gardent leurs
  valeurs. Origine : un « zzit » au casque d'Antony (2026-11-20). Il a semblé
  disparaître à `0.12`, puis il est **revenu à `0.12`** : le seuil de volume
  ne tient pas. Il est absent en 3.4 (pluck sans `.gain()`), et le timbre
  mesuré est identique à tous ces volumes (même part d'aigus au-dessus de
  8 kHz, à 2 dB près). **Cause inconnue, problème laissé ouvert** : piste de
  la chaîne d'écoute (casque, Bluetooth) non vérifiée. Un premier correctif,
  un passe-bas `lpf(2000)` sur le pluck, a été retiré. Les volumes à `0.12`
  sont gardés, sans dommage.

**Piège : un `.bank()` posé sur le grand `stack()` rend les synthés muets.**
Il préfixe aussi `sine` (`RolandTR808_sine`, introuvable, sans erreur dans
l'éditeur). La batterie garde donc son propre `stack()` et son `.bank()`.
Vérifié dans le REPL du site : seul « sound RolandTR808_sine not found » en
console.

### Gabarit d'une partie

Les colonnes du tableau de la scénarisation **sont** le plan de la page. On ne
réinvente pas une structure par sous-séance :

| Colonne de la scénarisation | Section de la page |
|---|---|
| *(titre de la sous-séance)* | `title` du frontmatter |
| — | accroche : 2 à 4 lignes sans titre, ce qu'on saura faire à la fin |
| Pourquoi | `## Pourquoi …` |
| Comment | `## …` suivi du visuel |
| Point info *(facultatif)* | `<aside class="course-fun-fact">` |
| Exercice de live coding | `## À vous` suivi d'une citation `>` |

Et les règles de rédaction qui vont avec : une idée par paragraphe, trois lignes
au plus ; le gras sur le **mot** à retenir, jamais sur une phrase entière ; le
« pourquoi » avant le « comment » ; aucune promesse de ce qui n'est pas sur la
page.

**Un renvoi à une autre partie est un lien** (retour de Théo, 2026-12-19) :
« les chevrons de la 3.3 » s'écrit
`la <a href={withBase("/cours/harmonie-de-base/synthes-natifs")}>3.3</a>`,
avec une ancre `#…` si le renvoi vise une section précise. Fait dans tout le
cours le 2026-12-19. Contrôle, qui doit revenir vide (hors code) :
`grep -nE '(en|la|partie) [1-8]\.[1-6]\b' src/content/parts/*.mdx | grep -v '</a>'`.

**Pas de « mesuré dans le site » dans les pages** (retour d'Antony,
2026-11-20) : l'apprenant n'a aucun moyen de refaire la mesure. On mesure pour
vérifier ce qu'on écrit, puis on énonce le fait tout simplement (« elle
s'éteint en six centièmes de seconde »). Les mesures et leur méthode restent
ici, dans CLAUDE.md.

**Un réglage à l'oreille se corrige par une fourchette, pas par un chiffre**
(retour d'Antony, 2026-11-20) : « entre 700 et 1 500 Hz », puis la valeur du
morceau comme un exemple dans cette fourchette (« pour le morceau de la
séquence, nous avons retenu `1000` »). **Jamais « l'équipe a retenu »** dans
une page : le cours parle du morceau de la séquence, et à la première
personne du pluriel quand il faut un auteur. Un chiffre unique laisse croire qu'il existe une seule bonne
réponse, alors qu'elle dépend des haut-parleurs et de l'oreille. Les
fourchettes de la S4 sont des estimations de rédaction, à valider à l'écoute.

Séquence — `src/content/sequences/<slug>.md`, corps facultatif :

```yaml
---
title: "Rythme"
objective: "Reproduire des parties rythmiques imposées avec les sons natifs (drum kits)"
order: 2
level: 1                      # 1, 2 ou 3 — voir lib/levels.ts
durationMinutes: 90           # durée prévue par la scénarisation
equipment: ["Éditeur Strudel"]
---
```

La **scénarisation** (document Google partagé par l'équipe) fait foi : titres,
objectifs, durées et découpage viennent de là. Les titres de partie gardent la
forme « Titre — précision ».

Quiz — `src/content/quizzes/<slug>.md`, **frontmatter seul**, rattaché à une
partie par `reference("parts")` :

```yaml
---
part: "le-repl"               # id d'une entrée de parts/
questions:
  - question: "Pourquoi… ?"
    options: ["…", "…", "…"]
    answer: 1                 # index dans options, à partir de 0
    explanation: >-
      Ce qu'il fallait comprendre.
---
```

Le schéma comporte un **`.refine()` qui vérifie que `answer` désigne une option
existante**. C'est le contrôle qui compte : un index décalé est indétectable à la
relecture et donnerait un quiz qui corrige faux, sans jamais planter. Vérifié en
cassant volontairement un fichier — le build s'arrête sur
`questions.0.answer: \`answer\` doit désigner une option existante`.

Les deux composants de quiz utilisent `lib/quiz.ts` : mélange Fisher–Yates
des **indices des options**, en conservant `answer`, les valeurs radio et les
questions dans leur ordre d’origine. Mélanger seulement dans `onMounted` et
sur « Recommencer » : un tirage au rendu serveur ou dans le setup provoquerait
une divergence d’hydratation. Aucun nouveau tirage lors du choix ou du corrigé.

Une partie sans quiz est normale : la prop est optionnelle côté layout, plutôt
que d'imposer un fichier vide partout.

Le texte des quiz est **brut, pas du Markdown rendu** : un `**gras**` s'y
affiche avec ses astérisques (erreur trouvée dans quatre quiz de S1–S2). `PartQuiz.vue` découpe sur
les accents graves pour produire des `<code>` — en construisant des nœuds de
texte, jamais avec `v-html`, donc sans risque d'injection depuis un fichier de
contenu.

Partie — `src/content/parts/<slug>.md` (ou `.mdx` si elle contient un composant),
le corps contient le cours :

```yaml
---
title: "Le REPL — lire, évaluer, afficher, recommencer"
sequence: "prerequis-et-decouverte"  # id d'une entrée de sequences/
order: 1
durationMinutes: 15                  # 15 par défaut
---
```

`order` s'écrit **sans zéro de tête** : YAML lit `01` comme de l'octal. `01`/`02`
passent par chance, `08`/`09` deviennent des chaînes et font échouer Zod au build.

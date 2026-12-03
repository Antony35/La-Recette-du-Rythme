# Vidéos S5 — Studio personnel

Six vidéos courtes, une par sous-séance, environ 15 minutes en tout. Capture
d'écran et voix off, sans visage. Premier jet à réécrire dans votre voix :
gardez le contenu et le code, changez les mots.

**Pour toutes les vidéos**

- l'éditeur vide de strudel.cc : `https://strudel.cc/#IA%3D%3D` ;
- zoom du navigateur à 150 % au moins, **5 à 6 lignes de code visibles au
  maximum**. Exception : le morceau complet de la 5.6 ;
- **l'import se colle, il ne se tape pas** (sauf en 5.2, où c'est le sujet).
  L'adresse de base est longue et dépasse à droite de l'écran : c'est normal,
  la voix n'y revient pas. Préparez dans un fichier texte le bloc
  `samples({…})` de chaque vidéo ;
- **jamais de voix quand la musique joue seule.** Un *(laisser entendre)*
  marque chaque passage muet ;
- **une boucle finit toujours sa lecture** : après `Ctrl + Entrée`, un
  changement sur la basse ou les *hi-hats* ne s'entend qu'au départ suivant,
  jusqu'à 7,5 secondes plus tard. Attendez-le à l'écran ; coupez l'attente
  au montage si elle est trop longue ;
- chaque vidéo se termine sur l'exercice de la page, pas sur un résumé ;
- la voix dit les **noms anglais** des sons : *bass drum*, *snare drum*,
  *hi-hat*, *shout*, jamais le code (« bd », « hhpercs ») ni le français. Les
  noms des boucles restent en français : « la boucle de basse », « la boucle
  de *hi-hats* » ;
- la voix dit les fonctions telles qu'elles s'écrivent : « samples »,
  « slow », « fit », « early », « lastOf », « duckorbit »…

**Le morceau de la séquence.** Celui de Théo, construit couche par couche :
*bass drum* et *snare drum* en 5.3, boucle de *hi-hats* en 5.3, basse en
5.4, *shout* et *break* en 5.5, sidechain en 5.6. La voix le présente comme
« le morceau de la séquence ». Le code final est celui de la page 5.6.

**Les sons du pack viennent de Splice** (licence de Théo). Les conditions de
Splice autorisent ces sons **dans un morceau**, pas seuls. Dans les vidéos,
on les entend surtout dans le morceau ; la 5.1 en fait écouter quelques-uns
isolément, comme la page. À revoir si la question de la licence se règle par
un remplacement des sons : seuls les noms de fichiers changeraient dans les
scripts.

**Le son de Strudel est capturé trop bas** par OBS (voir CLAUDE.md,
« Vidéos ») : prévoir dès le montage un effet Volume sur la piste des
captures, +6 dB sous la voix, +12 à +20 dB dans les silences de la voix.

**Images.** Même style que la S4 : fond `night`, titre jaune en Archivo,
3840 × 2160, rangées dans `FYC/S5-studio-personnel/<sous-séance>/3-images/`.
Elles sont décrites sous chaque vidéo ; `source/images.html` sert à les
refaire (`?v=<nom>&hi=1`).

**Projets Kdenlive.** Chaque `4-montage/` contient un projet prêt, généré par
`FYC/_commun/projets-kdenlive-s5.py`, comme pour la S4 : images sur V1 aux
temps du script (fondus et zoom lent), un guide par ligne du tableau. V2
(captures) et les pistes audio sont vides : les temps seront à recaler sur la
voix.

---

## Vidéo 5.1 — Le pack de samples (2 min)

**Une idée :** un pack de samples, c'est un **dossier rangé par familles**,
et chaque fichier est soit un **coup**, soit une **boucle**. On le parcourt
sur GitHub, puis on l'écoute. Images dans
`FYC/S5-studio-personnel/5.1-decouvrir-le-pack/3-images/`.

| Temps | Écran | Voix |
|---|---|---|
| 0:00 → 0:20 | `pack-0-titre.png` | Jusqu'ici, tous nos sons venaient de Strudel. Dans cette séquence, on repart de zéro, avec un **pack de samples** : des sons enregistrés, rangés dans des fichiers. |
| 0:20 → 0:50 | GitHub : le dépôt du cours, puis cliquer `public`, `samples`, `s5`. Survoler les trois dossiers | Le pack de samples est hébergé sur GitHub, dans le dépôt du cours. Trois dossiers, trois familles : `drums`, la batterie ; `loops`, les boucles ; `vocals`, la voix. |
| 0:50 → 1:15 | Page 5.1 du cours, les lecteurs audio : écouter `bd.wav`, puis `sd.wav` | Écoutons. La *bass drum*… *(laisser entendre)* la *snare drum*… *(laisser entendre)* Un seul son, court : c'est un **coup**. C'est le motif qui décidera quand il sonne. |
| 1:15 → 1:40 | Écouter `hh_percs_loop.wav` en entier | Et maintenant la boucle de *hi-hats*. *(laisser entendre)* Ici, le rythme est **déjà joué** dans le fichier : c'est une **boucle**, faite pour être répétée bout à bout. |
| 1:40 → 1:55 | `pack-1-duree.png` | Sa durée n'est pas un hasard : 7,5 secondes, c'est exactement quatre mesures à 128 BPM. La boucle de basse, elle, en fait deux. |
| 1:55 → 2:00 | Les lecteurs de la page 5.1 | À vous : écoutez un son de chaque famille, et classez-les : coup ou boucle ? |

`pack-1-duree.png` : une frise de quatre mesures à 128 BPM, « 1 mesure =
1,875 s » au-dessus de la première. Dessous, deux barres alignées sur la
frise : « boucle de basse — 3,75 s — 2 mesures » et « boucle de *hi-hats* —
7,5 s — 4 mesures ».

## Vidéo 5.2 — Importer des samples (3 min)

**Deux idées :** `samples()` donne un **nom** à chaque fichier, et il lui faut
l'**adresse brute** du fichier, qu'on construit soi-même. Le piège du bouton
*Raw* se montre en direct. Images dans
`FYC/S5-studio-personnel/5.2-importer-des-samples/3-images/`.

**Avant d'enregistrer :** ouvrir dans un onglet la page GitHub de
`shout.wav` ; garder les outils de développement fermés jusqu'au piège.

| Temps | Écran | Voix |
|---|---|---|
| 0:00 → 0:15 | `import-0-titre.png` | Regardons comment brancher notre pack de samples sur Strudel. |
| 0:15 → 0:45 | GitHub : la page de `shout.wav`. Sélectionner l'adresse dans la barre du navigateur | Sur GitHub, cette adresse ouvre une **page** : le nom du fichier, l'historique, des boutons. Strudel, lui, a besoin du **fichier seul**, à son adresse **brute**. |
| 0:45 → 1:10 | Dans la barre : remplacer `github.com` par `raw.githubusercontent.com`, effacer `/blob`, Entrée. Le fichier se télécharge | On la construit en deux gestes. Je remplace `github.com` par `raw.githubusercontent.com`, et je retire `/blob`. Le navigateur télécharge le fichier : c'est bon signe, c'est le son tout seul. |
| 1:10 → 1:40 | strudel.cc : coller le code 1, Play | Dans Strudel, `samples` reçoit deux choses : un **objet**, où chaque clé est le nom qu'on tapera dans `s`, et l'adresse du **dossier**, qui finit par une barre. *(laisser entendre)* |
| 1:40 → 2:15 | Retour sur GitHub, clic droit sur le bouton *Raw*, « Copier l'adresse du lien ». Dans Strudel, remplacer la base par ce lien coupé après `s5/`, renommer `shout` en `cri`, `Ctrl + Entrée`. Puis ouvrir la console (`F12`) | Attention à ce bouton *Raw*. Son lien a l'air de mener au même fichier… *(laisser entendre)* Silence. Et aucune erreur dans l'éditeur. Seule la console du navigateur dit que le téléchargement a échoué. Ce lien passe par une redirection que le navigateur interdit à Strudel de suivre. Retenez-le : **toujours** `raw.githubusercontent.com`. |
| 2:15 → 2:45 | Fermer la console. Coller le code 2 (tout le pack), Play | Je remets la bonne adresse, et j'importe tout le pack : une ligne par fichier. *(laisser entendre)* `bd` et `sd` sont des noms que Strudel connaissait déjà : ils jouent maintenant les sons du pack. |
| 2:45 → 3:00 | Bloc « Votre import » de la page 5.2 | À vous : deux erreurs se cachent dans cet import. Deux sons restent muets, sans aucun message. À vous de les trouver. |

Code 1 (bloc « Un premier sample importé » de la page) :

```js
samples({
  shout: 'vocals/shout.wav'
}, 'https://raw.githubusercontent.com/Antony35/La-Recette-du-Rythme/main/public/samples/s5/')

s("shout ~ ~ ~")
```

Le piège : la même chose avec la base du bouton *Raw*, et le nom `cri` pour
que Strudel ne réutilise pas le son déjà chargé.

```js
samples({
  cri: 'vocals/shout.wav'
}, 'https://github.com/Antony35/La-Recette-du-Rythme/raw/refs/heads/main/public/samples/s5/')

s("cri ~ ~ ~")
```

Code 2 : le bloc « Le pack complet » de la page, tel quel.

**Le renommage en `cri` compte** : avec `shout`, Strudel garderait le son
importé juste avant, et le piège ne se verrait pas. Vérifié dans le REPL du
site : avec la base *Raw*, aucun son, aucune erreur dans l'éditeur.

`import-1-adresses.png` n'est pas nécessaire : l'adresse se modifie en direct
dans la barre du navigateur.

## Vidéo 5.3 — Une rythmique avec ses sons (2 min)

**Une idée :** les motifs de la S2 marchent tels quels avec les nouveaux
sons, mais une **boucle** se déclenche autrement qu'un coup : une fois toutes
les quatre mesures, avec `.slow(4)`. Images dans
`FYC/S5-studio-personnel/5.3-une-nouvelle-rythmique/3-images/`.

| Temps | Écran | Voix |
|---|---|---|
| 0:00 → 0:10 | `rythmique-0-titre.png` | Avec nos propres sons, refaisons une batterie. |
| 0:10 → 0:35 | strudel.cc : coller le code 1 (l'import et le tempo). Taper `kick: s("bd*4")` puis `snare: s("~ sd ~ sd")`, Play | Les motifs de la séquence 2 n'ont pas changé : une *bass drum* sur chaque temps, une *snare drum* sur les temps 2 et 4. Seul le son est nouveau. *(laisser entendre)* |
| 0:35 → 1:05 | Taper `hats: s("hhpercs")`, `Ctrl + Entrée` | J'ajoute la boucle de *hi-hats*, comme un coup… *(laisser entendre, une dizaine de secondes)* Ça déraille. Strudel la relance à **chaque mesure**, alors qu'elle en dure quatre : les copies s'empilent. |
| 1:05 → 1:40 | Ajouter `.slow(4)`, `Ctrl + Entrée`. Attendre que les copies en cours finissent | Il faut la lancer une seule fois toutes les quatre mesures : `.slow(4)`. Une boucle lancée joue jusqu'au bout : il faut attendre la fin des copies en cours. *(laisser entendre)* Voilà : quatre mesures, et la boucle repart pile. |
| 1:40 → 2:00 | Bloc « Votre rythmique » de la page 5.3 | À vous : écrivez la *bass drum*, la *snare drum*, puis la boucle de *hi-hats*, d'abord sans `slow`, puis avec. |

Code 1, à coller avant de taper :

```js
samples({
  bd: 'drums/bd.wav',
  sd: 'drums/sd.wav',
  hhpercs: 'loops/hh_percs_loop.wav'
}, 'https://raw.githubusercontent.com/Antony35/La-Recette-du-Rythme/main/public/samples/s5/')

setcpm(128 / 4)
```

État final, celui du bloc « La rythmique du pack » de la page, **sans les
`.gain()`** pour garder l'écran lisible :

```js
kick: s("bd*4")
snare: s("~ sd ~ sd")
hats: s("hhpercs").slow(4)
```

**Ne pas laisser tourner la version sans `.slow()` plus de dix secondes** :
jusqu'à quatre copies se superposent, et le volume monte d'autant. Au passage à `.slow(4)`, il faut
jusqu'à 7,5 secondes pour que les copies en cours s'éteignent ; coupez au
montage.

`rythmique-1-slow.png` n'est pas nécessaire : on l'entend.

## Vidéo 5.4 — Une basse en boucle (3 min)

**Une idée :** un sample se lit toujours à la même vitesse ; quand le tempo
change, la boucle se décale, et **`.fit()`** la remet à la bonne durée. Images
dans `FYC/S5-studio-personnel/5.4-une-basse-en-boucle/3-images/`.

| Temps | Écran | Voix |
|---|---|---|
| 0:00 → 0:15 | `basse-0-titre.png` | La batterie tourne ; il lui manque une basse. |
| 0:15 → 0:45 | strudel.cc : coller le code 1 (la rythmique, la basse sans `.fit()`), Play | La boucle de basse dure deux mesures : `.slow(2)`. Elle joue une seule note, un do, en rythme. *(laisser entendre)* |
| 0:45 → 1:25 | Remplacer `128` par `120` dans `setcpm`, `Ctrl + Entrée`. Attendre deux ou trois départs de la basse | Ce calage ne tient qu'à 128 BPM. Passons à 120. *(laisser entendre)* Vous entendez le trou à la fin de chaque boucle ? Le sample dure toujours 3,75 secondes, mais deux mesures en durent maintenant quatre. |
| 1:25 → 1:35 | `basse-1-tempo.png` | À 120, la boucle est trop courte : un trou. À 140, elle est trop longue : les boucles se chevauchent. |
| 1:35 → 2:15 | Ajouter `.fit()` après `.slow(2)` sur la basse, et après `.slow(4)` sur les *hi-hats*, `Ctrl + Entrée` | La solution : `.fit()`. Strudel adapte la vitesse de lecture pour que la boucle remplisse **exactement** ses mesures. *(laisser entendre)* |
| 2:15 → 2:45 | Remplacer `120` par `140`, `Ctrl + Entrée` | Et à 140… *(laisser entendre)* Toujours calée. Comme un disque qu'on accélère, la basse monte un peu : changer la vitesse change aussi la hauteur. |
| 2:45 → 3:00 | Bloc « Votre basse calée » de la page 5.4 | À vous : à 120 BPM, repérez le trou, ajoutez `fit`, puis changez le tempo. Les boucles doivent rester calées. |

La basse est **`bass_loop_SC.wav`**, déjà creusée sous chaque temps, en 5.4 et
en 5.5. Seule la 5.6 repart de la version brute, pour montrer le sidechain.

Code 1 (bloc « La basse sur la rythmique » de la page, **sans les
`.gain()`**) :

```js
samples({
  bd: 'drums/bd.wav',
  sd: 'drums/sd.wav',
  bassloop: 'loops/bass_loop_SC.wav',
  hhpercs: 'loops/hh_percs_loop.wav'
}, 'https://raw.githubusercontent.com/Antony35/La-Recette-du-Rythme/main/public/samples/s5/')

setcpm(128 / 4)

kick: s("bd*4")
snare: s("~ sd ~ sd")
bass: s("bassloop").slow(2)
hats: s("hhpercs").slow(4)
```

`basse-1-tempo.png` : trois rangées, chacune avec une frise de deux mesures
et la boucle de basse dessous. « 128 BPM » : la boucle remplit la frise.
« 120 BPM » : elle s'arrête avant la fin, le trou est marqué en `pulse`.
« 140 BPM » : elle dépasse sur la boucle suivante, le chevauchement en
`pulse`.

## Vidéo 5.5 — Une voix et une variation (2 min)

**Deux idées :** placer un son **une fois par phrase**, au bon endroit, et
déclencher une **variation** sur la dernière mesure d'un groupe. Images dans
`FYC/S5-studio-personnel/5.5-une-voix-et-une-variation/3-images/`.

| Temps | Écran | Voix |
|---|---|---|
| 0:00 → 0:10 | `voix-0-titre.png` | Le morceau tourne… en rond. Donnons-lui une forme. |
| 0:10 → 0:40 | strudel.cc : coller le code 1 (le morceau de la 5.4, avec `.fit()`). Coller la ligne `vocal:` sans `.early()`, Play | D'abord, un *shout* en fin de phrase, une seule fois toutes les quatre mesures. *(laisser entendre, au moins un shout)* |
| 0:40 → 1:00 | `voix-1-grille.png` | Ce motif se lit de l'extérieur vers l'intérieur. Avec `slow(4)`, chaque pas dure une mesure : rien pendant trois mesures. La quatrième est coupée en quatre temps, et le dernier en deux : le *shout* tombe sur la toute dernière moitié. |
| 1:00 → 1:15 | Ajouter `.early(0.03)`, `Ctrl + Entrée` | Le *shout* met un instant à atteindre son maximum. `early` l'avance d'un poil, pour que son accent tombe au bon endroit. *(laisser entendre)* |
| 1:15 → 1:30 | `voix-2-lastof.png` | Ensuite, un *break*. `lastOf(8, …)` découpe le morceau en groupes de huit mesures, et transforme la **dernière** de chaque groupe. |
| 1:30 → 1:50 | Ajouter `.lastOf(8, x => x.fast(2))` à la *snare drum*, `Ctrl + Entrée`. Laisser jouer jusqu'à la 8e mesure | Ici, la fonction joue la *snare drum* deux fois plus vite. *(laisser entendre jusqu'au break)* |
| 1:50 → 2:00 | Bloc « Votre voix et votre variation » de la page 5.5 | À vous : ajoutez le *shout* et le *break*. Puis essayez une autre transformation, par exemple `x => x.gain(0)`. |

Code 1 : le bloc « Votre voix et votre variation » de la page 5.5, sans les
`.gain()`.

La ligne de la voix, à coller (puis compléter par `.early(0.03)`) :

```js
vocal: s("~ ~ ~ [~ ~ ~ [~ shout]]").slow(4).room(0.15)
```

**Huit mesures durent 15 secondes.** Lancez le morceau, puis coupez au
montage les mesures 2 à 6 : on garde le départ, la 7e et le *break* de la 8e.

`voix-1-grille.png` : quatre cases « mesure 1 » à « mesure 4 » ; la 4e est
découpée en quatre temps, le 4e temps en deux moitiés ; la dernière moitié
porte « *shout* », en `lemon`.

`voix-2-lastof.png` : huit cases « 1 » à « 8 » ; les sept premières en gris
« normal », la 8e en `pulse` « `x => x.fast(2)` ». Dessous, « puis on
recommence : 9 à 16… ».

## Vidéo 5.6 — Composer sa musique (3 min)

**Deux idées :** assembler et équilibrer toutes les couches, puis creuser la
basse sous la *bass drum* avec un **sidechain**. L'assemblage passe en
accéléré. Images dans `FYC/S5-studio-personnel/5.6-composer-sa-musique/3-images/`.

**Avant d'enregistrer :** préparer dans un fichier texte les cinq blocs du
morceau (bloc « Le morceau de la séquence 5 » de la page), sans les lignes
de sidechain, pour les coller un à un.

| Temps | Écran | Voix |
|---|---|---|
| 0:00 → 0:15 | `composer-0-titre.png` | Dernière étape : réunir toutes les couches, et les faire tenir ensemble. |
| 0:15 → 1:00 | strudel.cc, **en accéléré** : coller l'import et le tempo, puis les blocs un à un, en coupant les autres avec `_`, et en réglant chaque `.gain()` | On assemble une couche à la fois, en coupant les autres avec un tiret bas devant leur nom. La *bass drum* d'abord : c'est la référence. Puis la *snare drum*, la basse, les *hi-hats*, le *shout*. |
| 1:00 → 1:20 | Vitesse normale : le morceau complet, sans sidechain | *(laisser entendre)* Écoutez le grave : la *bass drum* et la basse s'y marchent dessus. |
| 1:20 → 1:40 | `sidechain-1.png` | La solution s'appelle un **sidechain** : à chaque coup de *bass drum*, on baisse la basse, puis on la laisse remonter. La basse respire au rythme des temps. |
| 1:40 → 2:15 | Ajouter `.orbit(2)` à la basse, puis `.duckorbit(2)`, `.duckattack(0.34)` et `.duckdepth(slider(0.62, 0, 1))` à la *bass drum*, `Ctrl + Entrée` | La basse passe sur l'orbite 2. Et c'est la *bass drum* qui commande : `duckorbit(2)` creuse l'orbite 2 à chaque coup. `duckattack`, c'est le temps de remontée : 0,34 seconde, moins qu'un temps. Et `duckdepth`, la profondeur, sur un curseur. |
| 2:15 → 2:40 | Descendre le curseur de `duckdepth` jusqu'à 0, puis remonter vers 0.62 | *(laisser entendre)* |
| 2:40 → 2:50 | Le curseur à 0.62 | Sans sidechain, la *bass drum* se noie. Avec, chaque coup ressort. |
| 2:50 → 3:00 | Bloc « Votre morceau » de la page 5.6, puis le *pattern* de secours déplié | À vous : composez votre morceau avec le pack. Si vous bloquez, un *pattern* de secours vous attend sous l'exercice. |

Code final : le bloc « Le morceau de la séquence 5 » de la page 5.6, tel
quel, curseur compris. Il ne tient pas en six lignes : baissez le zoom juste
assez pour voir les cinq blocs.

`sidechain-1.png` : en haut, quatre coups de *bass drum* sur une frise d'une
mesure. En bas, le volume de la basse : à plat (« sans sidechain »), puis
creusé sous chaque coup et remontant avant le suivant (« avec sidechain »),
le creux en `pulse`. Une flèche courte sous le premier creux : « 0,34 s ».

Le code importe `bass_loop.wav`, la basse brute. Le morceau sans sidechain ne
tourne que le temps d'entendre le problème ; la vidéo finit sur un long passage
avec le sidechain. La page explique le passage de `bass_loop_SC.wav` à la
version brute.

---

**Vérifications avant chaque export**

- chaque ligne de code tapée à l'écran joue bien ce que la voix annonce ;
- aucune voix pendant que la musique joue seule ;
- les changements de boucle ont eu le temps de s'entendre (prochain départ)
  avant que la voix reprenne ;
- en 5.2, la console montre bien l'échec du lien *Raw*, et l'adresse
  personnelle du navigateur (favoris, comptes) n'apparaît pas à l'écran ;
- sous-titres incrustés et relus : `samples`, `slow`, `fit`, `early`,
  `lastOf`, `orbit`, `duckorbit`, `duckattack`, `duckdepth`, *bass drum*,
  *snare drum*, *hi-hat*, *shout*, *break*, *sidechain* sont souvent mal
  transcrits.

Le code des scripts est celui des pages S5, déjà évalué dans le REPL du site,
plus trois variantes pour la vidéo : la base du bouton *Raw* (5.2, vérifiée
muette), les versions sans `.gain()` (5.3, 5.4, 5.5) et la ligne `vocal:`
sans `.early()` (5.5).

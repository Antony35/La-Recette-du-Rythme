# Vidéos S7 — Live coding en temps réel

Une prise de voix par vidéo. Lisez la colonne **Voix off** dans l’ordre,
avec environ une seconde entre les phrases. Les cellules « — » sont des
temps d’écoute à ménager au montage.

Chaque page liée ci-dessous contient le bloc de départ et son exercice.
Le morceau reprend les samples de la S5 à **128 BPM**. Un cycle vaut
une mesure de quatre temps. Pour caler les repères à l’image, prenez
le premier coup de grosse caisse comme origine. Quatre mesures durent
7,5 s et seize mesures durent 30 s.

Chargez les samples hors champ avant chaque prise. Dans les 7.4 et 7.6,
amorcez aussi la basse sur l’orbite 2 avant de lancer le kick qui
commande son sidechain. Pour les gestes au curseur, annoncez le geste,
puis laissez la musique seule pendant la manipulation.
Terminez chaque vidéo sur la consigne « À vous » de la page.

## 7.1 — Piloter un filtre en direct (environ 2 min)

[Page et exercice](../src/content/parts/les-sliders.mdx)

| Plan | Écran et montage | Voix off |
|---|---|---|
| 1 | Carton titre. Afficher les deux pistes, puis le curseur de la caisse claire et un repère de mesure. | On a déjà utilisé ce curseur sur le pad, dans le cours sur les filtres. Cette fois, je l’ouvre pendant que le morceau tourne. Je veux entendre la caisse claire bien ouverte dès la cinquième mesure. |
| 2 | Préparer 700 Hz. Annoncer le geste, puis lancer à la fin de la voix off. | Je compte avec la grosse caisse. Je monte doucement pendant trois mesures, puis j’ouvre davantage sur la quatrième. Écoutez le premier coup de caisse claire à la cinquième mesure. |
| 3 | Prise A. Ouvrir sur les mesures 1 à 4, avec la plus grande course pendant la mesure 4. Atteindre 6 000 Hz avant la mesure 5. Repérer le premier coup de caisse claire de la mesure 5. Laisser jouer jusqu’à la fin de cette mesure, puis arrêter. | — |
| 4 | Préparer 700 Hz à nouveau. Annoncer la comparaison, puis relancer à la fin de la voix off. | Je rejoue le même mouvement, une mesure plus tard. À la cinquième mesure, le filtre est encore en train de s’ouvrir. Écoutez son premier coup de caisse claire, puis celui de la sixième. |
| 5 | Prise B. Garder la mesure 1 à 700 Hz. Ouvrir des mesures 2 à 5. Atteindre 6 000 Hz avant la mesure 6. Repérer les premiers coups de caisse claire des mesures 5 et 6, puis arrêter. | — |
| 6 | Cadrer la consigne « À vous ». | À vous. Jouez les deux ouvertures et comparez la caisse claire au même endroit dans les deux prises. Gardez le tempo et le volume fixes pour entendre ce que change le décalage. |

## 7.2 — Raccourcis clavier (environ 2 min)

[Page et exercice](../src/content/parts/raccourcis-clavier.mdx)

| Plan | Écran et montage | Voix off |
|---|---|---|
| 1 | Carton titre. Montrer les deux pistes et le raccourci de lancement. | Je garde une grosse caisse régulière et je vais modifier la caisse claire pendant la lecture. J’appuie sur Contrôle plus Entrée pour lancer le morceau. Le même raccourci applique ensuite le nouveau code. |
| 2 | Lancer, écouter quatre mesures. Taper `.fast(2)` avant le gain. Après la phrase sur le rythme actuel, laisser une mesure audible avant d’évaluer. Puis laisser entendre quatre mesures accélérées. | Je prépare fast deux sur la caisse claire. Le code est à l’écran et vous entendez encore le rythme précédent. J’appuie sur Contrôle plus Entrée. |
| 3 | Montrer `snare:`, taper le tiret bas, évaluer, laisser quatre mesures de kick seul. | Je prépare un retrait. Je mets un tiret bas devant le nom de la caisse claire et j’évalue. Comptez quatre mesures avec la grosse caisse. |
| 4 | Retirer le tiret bas, évaluer en gardant la pulsation, puis laisser quatre mesures. | Je retire le tiret bas et j’évalue à nouveau. Écoutez le retour de la caisse claire sur la même pulsation. |
| 5 | Après l’écoute, afficher Ctrl + . au moment de l’arrêt. Cadrer la consigne. | À vous. Préparez une modification et choisissez quand l’appliquer. Faites ensuite une place de quatre mesures à la grosse caisse seule, puis ramenez la caisse claire. |

Afficher le raccourci au geste. Préparer les éditions avant le repère,
et laisser les écoutes entièrement audibles après chaque évaluation.

## 7.3 — Variations automatiques (environ 3 min)

[Page et exercice](../src/content/parts/variations-automatiques.mdx)

| Plan | Écran et montage | Voix off |
|---|---|---|
| 1 | Carton titre. Partir de la caisse claire de la 7.2 à vitesse normale. | Je veux un break qui revient à un endroit prévisible. Gardez en tête le motif de départ. La caisse claire frappe deux fois par mesure. |
| 2 | Jouer quatre mesures régulières, puis arrêter. Taper `.lastOf(4, x => x.fast(2))` avant `.gain()`. | Avec last of quatre, je choisis la dernière mesure de chaque groupe de quatre. La fonction donnée en deuxième argument double le débit de la caisse claire sur cette mesure. |
| 3 | Afficher les mesures 1 à 8 et mettre en évidence les mesures 4 et 8 au moment où elles arrivent. Jouer huit mesures et garder le début de la neuvième. | Comptez avec la grosse caisse. Aux mesures quatre et huit, écoutez les coups supplémentaires. |
| 4 | Laisser les deux breaks sans voix, puis arrêter. Remplacer `4` par `8`. | Je passe à huit. Le break a la même densité. Son premier retour se déplace à la mesure huit. |
| 5 | Jouer huit mesures, laisser entendre le break. Afficher la consigne. | À vous. Repérez les deux premiers breaks avec huit mesures par groupe. Revenez ensuite à quatre et essayez fast trois. Comparez la densité du break en gardant les mêmes repères. |

Le cartouche de comptage doit suivre le début de chaque mesure.
L’accent sur 4 et 8 indique la mesure entière, du premier au dernier temps.

## 7.4 — Construire une progression (environ 3 min)

[Page et exercice](../src/content/parts/construire-une-progression.mdx)

| Plan | Écran et montage | Voix off |
|---|---|---|
| 1 | Carton titre. Afficher le petit bloc à deux sections. Pointer le `2` et le motif de chaque ligne. | Avec arrange, je donne la durée de chaque section en mesures et le motif à jouer. Ici, la grosse caisse joue seule pendant deux mesures. La caisse claire entre à la troisième, et les deux pistes jouent ensemble grâce à stack. |
| 2 | Jouer les quatre mesures du petit bloc, puis arrêter. Remplacer le premier `2` par `4` en direct. Relancer à la fin de la voix et garder le début de la mesure 5. | Je passe à quatre mesures de grosse caisse seule. Comptez à partir du début. La caisse claire entre maintenant en mesure cinq. |
| 3 | Passer au morceau complet. Montrer les pistes déjà chargées, taper le bloc `arrange` sous les définitions et afficher la frise à quatre sections avec les départs 1, 5, 9 et 13. | Je reprends le même principe pour organiser le morceau en quatre sections. Écoutez le break qui annonce le drop. La voix arrive vers la fin de cette section. Gardez l’oreille sur la grosse caisse quand les autres pistes sortent. |
| 4 | Lancer depuis le début. Activer les sections de la frise à 0, 7,5, 15 et 22,5 s. Garder le début de la mesure 17, puis arrêter. | — |
| 5 | Passer la durée de la montée de `4` à `8`, afficher les durées 4, 8, 4 et 4. Cadrer la consigne. | Je double la montée. À vous de prévoir les nouvelles mesures de départ du drop et de la sortie. Écoutez ensuite jusqu’au retour de l’intro, puis placez un seul break juste avant le drop. |

Carton de frise et repères d’écoute. À 7,5 s, entrée de la basse
et de la caisse claire. À 13,125 s, début de la mesure du break.
À 15 s, entrée des charlestons. À 22,5 s, retour au kick seul.

## 7.5 — Transitions propres (environ 3 min)

[Page et exercice](../src/content/parts/transitions-propres.mdx)

| Plan | Écran et montage | Voix off |
|---|---|---|
| 1 | Carton titre. Montrer les deux suites de gains dans le REPL de comparaison. Pointer le `/4`. | Je vais faire entrer les mêmes charlestons de deux façons. Chaque valeur de gain dure quatre mesures, jusqu’au prochain départ de la boucle. Dans les deux essais, les charlestons partent à zéro et atteignent le même niveau. |
| 2 | Jouer la version directe jusqu’à la fin de la mesure 13, puis arrêter. Afficher les niveaux aux mesures 5, 9 et 13. Laisser finir le dernier sample hors champ. | D’abord, les charlestons entrent à leur plein niveau en mesure cinq. Écoutez le changement d’un coup. |
| 3 | Remplacer `entreeDirecte` par `entreeParPaliers` dans `.gain()`. Relancer après la voix et garder le même point de sortie. Afficher les paliers aux mêmes mesures. | Je rejoue le passage avec les paliers. Comparez surtout les mesures cinq et neuf. Les charlestons prennent leur place petit à petit et atteignent le même niveau en mesure treize. |
| 4 | Passer au REPL du curseur préparé à zéro. | Je vais maintenant jouer ces paliers à la main. Je règle le gain juste avant le prochain départ du sample. Je vais aussi faire redescendre les charlestons par étapes. |
| 5 | Lancer à zéro. Régler `0.25` avant la mesure 5, `0.50` avant 9 et `0.70` avant 13. Enchaîner la sortie à `0.40`, `0.15` et `0` avant les mesures 17, 21 et 25. Afficher chaque valeur au départ du sample. Garder un peu de kick seul à la fin. | — |
| 6 | Cadrer la consigne. | À vous. Rejouez ces paliers, puis choisissez vos propres niveaux. Essayez aussi de mettre le curseur à zéro en pleine boucle et repérez le premier départ silencieux. |

Pour tenir les repères, régler chaque cible au plus tard pendant
l’avant-dernier temps précédant le départ. Prévoir **45 secondes**
jusqu’à la mesure 25 et quelques secondes de kick seul ensuite.

## 7.6 — Mini-performance (environ 4 min)

[Page et exercice](../src/content/parts/mini-performance.mdx)

| Plan | Écran et montage | Voix off |
|---|---|---|
| 1 | Carton titre et conduite résumée. Montrer les deux curseurs et les pistes de caisse claire et de voix en retrait. | Je vais jouer trois minutes à cent vingt-huit BPM. J’ai six groupes de seize mesures et un repère toutes les trente secondes. Au départ, vous entendez la grosse caisse et la basse filtrée. Je ferai monter les charlestons avant d’ajouter la caisse claire, puis la voix. |
| 2 | Préparer le curseur de la basse à 950 Hz et celui des charlestons à zéro. Montrer les repères avant le premier coup. | Pendant la prise, suivez la pulsation. Les repères à l’écran indiquent les changements de section. Écoutez le break juste avant le drop, puis la voix vers la fin de ses quatre premières mesures. |
| 3 | Lancer la lecture et synchroniser le premier repère au premier coup de grosse caisse. Jouer les six blocs ci-dessous en une prise. Garder les trois minutes en temps réel. Mettre à jour le repère de section sans recouvrir les pistes. | — |
| 4 | Arrêter après les 96 mesures. Cadrer « À vous » et la grille de repères. | À vous de jouer la conduite. Répétez d’abord le passage qui vous semble le plus difficile, puis jouez les trois minutes d’une traite. Après la prise, notez un changement bien placé et un changement à reprendre. |

| Temps et mesure | Geste pendant la prise |
|---|---|
| 0 min 00, mesure 1 | Kick et basse filtrée. Garder les charlestons à zéro. |
| 0 min 30, mesure 17 | Monter les charlestons par paliers, puis ouvrir le filtre de basse vers 1 400 Hz. |
| 1 min 00, mesure 33 | Activer `snare:` et appliquer. Garder le break de la mesure 48 perceptible. |
| 1 min 30, mesure 49 | Activer `vocal:` et appliquer. Laisser la voix arriver vers la fin du premier groupe de quatre mesures du drop. |
| 2 min 00, mesure 65 | Mettre la voix et la caisse claire en retrait. Préparer les charlestons autour de `0.40`. |
| 2 min 30, mesure 81 | Faire redescendre les charlestons par paliers. Refermer le filtre de la basse. |
| 3 min 00, frontière de la mesure 97 | Arrêter après les 96 mesures. |

Pour les réévaluations en cours de jeu, vérifier en répétition que
les valeurs en cours sont bien celles inscrites dans le code des
curseurs. Préparer les éditions au cours du bloc précédent.

## Références techniques

- [Référence Strudel, slider](https://strudel.cc/reference/#slider)
- [Atelier Strudel, jouer, mettre à jour et arrêter](https://strudel.cc/workshop/first-sounds/)
- [Strudel, masquer un motif](https://strudel.cc/learn/faq/#is-it-possible-to-mute-a-pattern)
- [Strudel, lastOf](https://strudel.cc/learn/conditional-modifiers/#lastof)
- [Strudel, stack et arrange](https://strudel.cc/learn/factories/#arrange)

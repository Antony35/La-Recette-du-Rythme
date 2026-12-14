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

## 7.1 — Les sliders (environ 2 min)

[Page et exercice](../src/content/parts/les-sliders.mdx)

| Plan | Écran et montage | Voix off |
|---|---|---|
| 1 | Carton titre. Afficher les deux pistes. Encadrer la valeur de départ et les deux bornes dans `slider(1800, 700, 6000, 10)`. | Dans le cours sur les filtres, on a déjà utilisé ce curseur sur le pad. Cette fois, je le règle en direct sur la caisse claire. La coupure commence à mille huit cents hertz. Je peux la descendre à sept cents ou la monter jusqu’à six mille. |
| 2 | Placer le curseur à 700 Hz. Lancer à la fin de la voix off. | Écoutez d’abord la caisse claire en bas de la course. Je vais ouvrir le filtre. Écoutez comment l’attaque ressort sur les prochains coups. |
| 3 | Laisser deux mesures à 700 Hz. Ouvrir sur quatre mesures, puis laisser deux mesures à 6 000 Hz. Afficher les deux valeurs aux extrémités. | — |
| 4 | Annoncer le geste. Revenir ensuite à 700 Hz sur quatre mesures et gardez deux mesures à cette valeur. | Je vais maintenant refermer le filtre pendant quatre mesures. Suivez la grosse caisse pour garder le rythme pendant le geste. |
| 5 | Arrêter après l’écoute à 700 Hz. Afficher la consigne. | À vous. Ouvrez pendant quatre mesures puis refermez pendant quatre mesures. Choisissez deux positions qui s’entendent bien et resserrez la course entre elles. Rejouez le geste avec les nouvelles bornes. |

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
| 1 | Carton titre, puis frise en quatre blocs. Afficher les départs 1, 5, 9 et 13. | On peut organiser notre boucle comme un petit morceau. L’intro pose la grosse caisse. La montée amène la basse et la caisse claire. Le drop ajoute les charlestons et la voix. La sortie revient à la pulsation seule. |
| 2 | Montrer les pistes déjà chargées. Taper le bloc `arrange` sous les définitions. Pointer séparément la durée et le motif d’une section. | Chaque ligne d’arrange donne une durée et ce qui joue pendant cette durée. Ici, chaque section fait quatre mesures. Stack permet à plusieurs pistes de jouer ensemble au même moment. |
| 3 | Annoncer les repères sur la frise, avant de lancer. | Écoutez le break qui annonce le drop. La voix arrive vers la fin de cette section. Gardez l’oreille sur la grosse caisse quand les autres pistes sortent. |
| 4 | Lancer depuis le début. Activer les sections de la frise à 0, 7,5, 15 et 22,5 s. Garder le début de la mesure 17, puis arrêter. | — |
| 5 | Passer la durée de la montée de `4` à `8`, afficher les durées 4, 8, 4 et 4. Cadrer la consigne. | Je double la montée. À vous de prévoir les nouvelles mesures de départ du drop et de la sortie. Écoutez ensuite jusqu’au retour de l’intro, puis placez un seul break juste avant le drop. |

Carton de frise et repères d’écoute. À 7,5 s, entrée de la basse
et de la caisse claire. À 13,125 s, début de la mesure du break.
À 15 s, entrée des charlestons. À 22,5 s, retour au kick seul.

## 7.5 — Transitions propres (environ 3 min)

[Page et exercice](../src/content/parts/transitions-propres.mdx)

| Plan | Écran et montage | Voix off |
|---|---|---|
| 1 | Carton titre. Montrer le curseur du gain et les quatre mesures de la boucle. | Je veux faire entrer les charlestons par paliers. Leur sample démarre une fois toutes les quatre mesures. Je choisis donc le prochain niveau avant le départ de la boucle. |
| 2 | Montrer le curseur à zéro avant le lancement. | Je vais d’abord laisser quatre mesures de grosse caisse seule. Ensuite, les charlestons vont devenir plus présents à chaque nouveau départ. |
| 3 | Lancer à zéro. Régler `0.25` avant la mesure 5, `0.50` avant 9 et `0.70` avant 13. Enchaîner la sortie à `0.40`, `0.15` et `0` avant les mesures 17, 21 et 25. Afficher chaque valeur au départ du sample. Garder un peu de kick seul à la fin. | — |
| 4 | Arrêter. Isoler la ligne du curseur et rappeler les moments où le gain est pris. | Le mouvement est préparé avant la frontière de mesure. Le changement de niveau s’entend au départ du sample suivant. La grosse caisse est restée en place pendant l’entrée et la sortie. |
| 5 | Cadrer la consigne. | À vous. Rejouez ces paliers, puis choisissez vos propres niveaux. Essayez aussi de mettre le curseur à zéro en pleine boucle et repérez le premier départ silencieux. |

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

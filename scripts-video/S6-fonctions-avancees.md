# Vidéos S6 — Fonctions avancées

**Pour enregistrer**, lis la colonne **Voix off** dans l’ordre, une prise par vidéo. Laisse environ une seconde entre les phrases. Les numéros de plan, les gestes et les écoutes servent au montage. Quand une ligne porte un tiret dans la colonne voix, passe à la suivante dans ton enregistrement. Les silences d’écoute seront ajoutés au montage.

Les durées sont des repères de montage, avec la frappe et les écoutes. Le tempo des démos musicales est de 128 BPM, sauf quand on ouvre le bloc d’exercice à 120 BPM. À 128 BPM, quatre mesures durent 7,5 secondes et huit mesures durent 15 secondes.

## Vidéo 6.1 — Rappel JavaScript (environ 2 min)

[Page et exercice de la 6.1](../src/content/parts/rappel-javascript.mdx)

| Plan | Écran et montage | Voix off |
|---|---|---|
| 1 | Carton titre, puis console du navigateur | Si je veux doubler six, je peux écrire six fois deux. Mais si je dois refaire ce calcul plusieurs fois, je peux lui donner un nom. C’est ce qu’on va faire dans la console, avec une fonction qui s’appelle doubler. |
| 2 | Taper la déclaration. Laisser la fonction entière à l’écran. | Entre les parenthèses, j’écris nombre. C’est le paramètre de ma fonction. Imaginez une case vide. À chaque appel, la valeur que je donne vient remplir cette case. |
| 3 | Montrer `return nombre * 2`. Valider la déclaration dans la console. | Dans la fonction, je multiplie ce nombre par deux. Le mot return renvoie le résultat à l’endroit où j’ai appelé la fonction. Pour l’instant, j’ai seulement défini le calcul. Je vais maintenant m’en servir. |
| 4 | Taper `console.log(doubler(6))`, exécuter, laisser lire `12`. | J’appelle doubler avec six. Ce six, c’est l’argument. La fonction renvoie douze. Console log prend ce résultat et l’affiche juste en dessous. |
| 5 | Taper `const resultat = doubler(8)`, puis `console.log(resultat)`. Laisser lire `16`. | Je recommence avec huit. Cette fois, je garde le résultat dans une variable avant de l’afficher. La console indique seize. La fonction est restée la même. En changeant l’argument, j’ai pu refaire le calcul et récupérer une nouvelle valeur. |
| 6 | Cadrer la consigne « À vous ». | À vous. Écrivez une fonction qui reçoit deux nombres et les additionne. Prévoyez le résultat avant de l’afficher, puis essayez de passer le résultat de votre addition à doubler. |

Code à taper dans la console. Valider chaque bloc séparément.

```js
function doubler(nombre) {
  return nombre * 2
}
```

```js
console.log(doubler(6))
```

```js
const resultat = doubler(8)
console.log(resultat)
```

## Vidéo 6.2 — Une première fonction utilitaire (environ 2 min)

[REPL et exercice de la 6.2](../src/content/parts/une-fonction-utilitaire.mdx)

| Plan | Écran et montage | Voix off |
|---|---|---|
| 1 | Carton titre, puis ouvrir le REPL avec les deux lignes de départ ci-dessous. | On reprend la basse et les charlestons de la séquence précédente. La basse repart toutes les deux mesures. Les charlestons repartent toutes les quatre. Écoutez comment les deux boucles se retrouvent au même départ. |
| 2 | Jouer les deux boucles sur quatre mesures et garder le début du cycle suivant. | — |
| 3 | Arrêter. Mettre en évidence `.slow()` et `.fit()` sur les deux lignes, puis taper la définition. | Sur chaque ligne, slow espace les départs. Fit adapte la vitesse du sample pour qu’il remplisse cet espace. Les deux appels reviennent sur les deux pistes. Je les rassemble dans une fonction que j’appelle régler boucle. |
| 4 | Garder la définition visible pendant qu’on remplace seulement la ligne de basse. | Je lui donne deux choses. D’abord la durée, deux cycles pour la basse. Ici, un cycle correspond à une mesure. Ensuite, je lui donne le motif de basse créé par la fonction s. Avec return, je récupère le motif calé, auquel je peux encore appliquer le gain. |
| 5 | Jouer les deux boucles de nouveau avec les mêmes gains, au même point de départ. Laisser passer quatre mesures. | Écoutez le résultat après le changement. |
| 6 | Arrêter, rapprocher les deux lignes à l’écran, puis afficher la consigne « À vous ». | La basse repart au même endroit et les charlestons gardent leur boucle de quatre mesures. À vous de remplacer leur calage par un appel à la même fonction. Puis passez à cent vingt BPM, retirez fit dans la fonction et écoutez ce qui change entre deux départs. |

Reprendre les samples et le tempo du REPL. Préparer les deux lignes d’origine avant la prise.

```js
bass: s("bassloop").slow(2).fit().gain(0.8)
hats: s("hhpercs").slow(4).fit().gain(0.7)
```

Taper la fonction au-dessus des pistes, puis remplacer seulement la basse.

```js
function reglerBoucle(cycles, motif) {
  return motif.slow(cycles).fit()
}

bass: reglerBoucle(2, s("bassloop")).gain(0.8)
```

## Vidéo 6.3 — Importer sa fonction dans Strudel (environ 5 min, 8 min maximum)

[REPL et exercice de la 6.3](../src/content/parts/importer-sa-fonction.mdx)

| Plan | Écran et montage | Voix off |
|---|---|---|
| 1 | Carton titre, puis afficher le REPL avec les deux appels directs ci-dessous. | On reprend les deux boucles calées avec régler boucle. Sur la basse, on donne deux à la fonction. Sur les charlestons, on donne quatre. Écoutez où chaque boucle repart. On va changer l’écriture de la basse, puis réécouter exactement le même passage. |
| 2 | Jouer huit mesures depuis le début. Garder les deux lignes visibles. | — |
| 3 | Arrêter. Mettre côte à côte la définition et l’appel direct de la basse. Pointer `cycles`, `2`, `motif` et `s("bassloop")` dans cet ordre. | Dans l’appel actuel, les deux arguments sont entre les parenthèses. Le premier, deux, arrive dans le paramètre cycles. Le second, le motif de basse, arrive dans le paramètre motif. La fonction applique slow et fit, puis renvoie le motif calé. Tout à droite, gain règle le volume de ce motif. Suivez le trajet du son à l’écran, du sample jusqu’au volume. |
| 4 | Pointer le début puis la fin de la ligne. Taper `register('boucleCalee', reglerBoucle)` sous la définition. | J’aimerais lire cette ligne dans l’ordre où je travaille sur la piste. Je choisis la basse, je cale sa boucle, puis je règle son volume. Dans Strudel, je peux écrire ces gestes les uns à la suite des autres. Pour ajouter mon propre geste à cette chaîne, j’utilise register. |
| 5 | Encadrer tour à tour le nom entre guillemets puis la référence à la fonction. | Le premier argument de register est le nom qui apparaîtra après le point. Je l’appelle boucle calée. Le deuxième argument est la fonction à utiliser, régler boucle. Regardez la différence à l’écran. Le premier est du texte entre guillemets. Le deuxième est le nom de la fonction, sans parenthèses. Je donne la fonction à Strudel pour qu’il puisse l’appeler sur un motif. |
| 6 | Réécrire seulement la basse. Mettre en évidence `s("bassloop")` et `.boucleCalee(2)`. | Je commence par la fonction s pour choisir le sample de basse. Juste après le point, j’écris boucle calée, avec deux entre les parenthèses. D’où vient le deuxième argument de régler boucle ? Il est déjà là, à gauche du point. Strudel prend ce motif et le transmet à la fonction en dernier argument. Le deux arrive toujours dans cycles, et la basse arrive toujours dans motif. |
| 7 | Comparer les deux écritures à l’écran, en gardant la valeur du gain visible. Puis relancer huit mesures à partir du même départ. | Comparez les deux lignes. Dans la première, je passe la basse entre les parenthèses. Dans la seconde, elle est à gauche du point. Les deux écritures envoient les mêmes valeurs à régler boucle. Le volume est resté au même niveau. Écoutez si vous retrouvez les mêmes départs qu’au début. |
| 8 | Laisser jouer sans voix, puis arrêter. Afficher la définition, l’enregistrement et l’appel à la suite. | — |
| 9 | Encadrer `.boucleCalee(2)` et `.gain(0.8)` en séquence. | Je peux enchaîner avec gain parce que boucle calée me rend un motif. Si j’ouvre un autre REPL pour reprendre cette piste, je remets aussi la définition et son enregistrement au-dessus des pistes. C’est cette ligne register qui donne au REPL le nom à reconnaître après le point. |
| 10 | Cadrer la consigne « À vous ». | À vous. Passez les charlestons à la nouvelle écriture, puis écoutez de nouveau les deux boucles. Ensuite, choisissez un autre nom pour la méthode et retrouvez tous les endroits où ce nom doit changer. Quand les deux pistes fonctionnent, reprenez le morceau complet de la séquence cinq et vérifiez que le kick et le break sont toujours en place. |

Reprendre le REPL de la page avec ses samples et son tempo. Au départ, garder les deux appels directs et la définition, puis taper `register()` et refaire seulement la ligne de basse.

```js
function reglerBoucle(cycles, motif) {
  return motif.slow(cycles).fit()
}

bass: reglerBoucle(2, s("bassloop")).gain(0.8)
hats: reglerBoucle(4, s("hhpercs")).gain(0.7)
```

```js
register('boucleCalee', reglerBoucle)

bass: s("bassloop").boucleCalee(2).gain(0.8)
```

## Vidéo 6.4 — Créer un filtre personnalisé (environ 3 min)

[REPL et exercice de la 6.4](../src/content/parts/creer-un-filtre-personnalise.mdx)

| Plan | Écran et montage | Voix off |
|---|---|---|
| 1 | Carton titre, puis ouvrir le REPL. Cadrer la fonction et les deux pistes. | On a regroupé les réglages qui font durer une boucle. Cette fois, on regroupe deux réglages qui agissent sur son timbre. Je vais utiliser le même filtre sur la basse et les charlestons, puis changer un seul nombre à la fois pour qu’on entende son rôle. |
| 2 | Montrer la définition de `filtrePerso()`. Suivre `.lpf()` puis `.lpq()`. | L P F règle la coupure du passe-bas, en hertz. Quand je baisse cette fréquence, le filtre atténue davantage les aigus. L P Q règle la résonance. En la montant, je fais ressortir la zone autour de la coupure. La fonction applique ces deux réglages au motif qu’on lui donne et renvoie le motif filtré. |
| 3 | Isoler la basse. Jouer à `1400, 1`, arrêter, passer à `950, 1`, puis rejouer depuis le début. Garder au moins une boucle par prise. | Écoutons d’abord la basse à mille quatre cents hertz, avec une résonance de un. Ensuite je descends à neuf cent cinquante hertz. Gardez l’oreille sur le haut du son, autour de l’attaque de la basse. |
| 4 | Laisser le comparatif de la basse sans voix. Remettre `1400, 1` hors champ. | — |
| 5 | Isoler les charlestons. Montrer `6000, 1`, puis `6000, 2`. Arrêter et relancer entre les prises. | Sur les charlestons, je garde une coupure plus haute, à six mille hertz. Pour cette comparaison, je laisse la coupure en place et je monte seulement la résonance, de un à deux. Écoutez la couleur de l’attaque avec les deux réglages. |
| 6 | Laisser le comparatif des charlestons sans voix, au moins une boucle par prise. | — |
| 7 | Revenir aux réglages de référence. Montrer les deux appels, puis lancer les pistes ensemble. | Je remets les deux pistes ensemble avec leurs réglages de départ. La basse et les charlestons appellent la même fonction. Les nombres que je donne à chaque piste me permettent de régler leur timbre séparément. Écoutez comment les attaques des charlestons se détachent de la basse. |
| 8 | Laisser entendre quatre mesures, puis cadrer la consigne « À vous ». | À vous de trouver une coupure pour chaque piste. Attendez le prochain départ de la boucle avant de juger un réglage. Puis ajoutez un passe-haut à votre fonction et comparez ce qui se passe quand vous retirez une partie des graves. |

```js
function filtrePerso(coupure, resonance, motif) {
  return motif.lpf(coupure).lpq(resonance)
}

bass: filtrePerso(1400, 1, s("bassloop").slow(2).fit()).gain(0.8)
hats: filtrePerso(6000, 1, s("hhpercs").slow(4).fit()).gain(0.7)
```

## Vidéo 6.5 — Créer un effet ou un outil personnel (environ 3 min)

[REPL et exercice de la 6.5](../src/content/parts/creer-un-effet-personnel.mdx)

| Plan | Écran et montage | Voix off |
|---|---|---|
| 1 | Carton titre, puis afficher la piste de charlestons. | On va faire évoluer les charlestons pendant que le morceau tourne. Je garde la même boucle et j’alterne deux réglages du passe-bas. D’abord une coupure haute et des attaques bien ouvertes. Au départ suivant, une coupure plus basse et des charlestons plus sourds. |
| 2 | Montrer `filtrePerso()`, puis taper les deux lignes du corps de `alternerCoupure()`. | Je reprends le filtre de la vidéo précédente. Cette fois, j’ai besoin d’une suite de fréquences. Slow cat joue d’abord la valeur ouverte, puis la valeur fermée, une par cycle. Je ralentis cette alternance avec slow pour faire durer chaque valeur quatre mesures. Ensuite, je donne cette suite de coupures à filtre perso, avec la résonance fixée à un. |
| 3 | Taper l’appel sur la piste. Pointer le premier `4`, `6000`, `850`, puis le `.slow(4).fit()` du motif. | Dans l’appel, le premier quatre indique combien de mesures je garde chaque coupure. Six mille et huit cent cinquante sont les deux fréquences, en hertz. Le dernier argument est le motif des charlestons. Sur ce motif, slow quatre et fit calent toujours le sample sur quatre mesures. |
| 4 | Montrer une frise simple des mesures 1, 5 et 9, ou poser ces trois repères sur la capture. Lancer au début de la phrase. | Suivez les départs. À la première mesure, le sample se lance avec la coupure haute. À la cinquième, il redémarre avec la coupure basse. À la neuvième, écoutez le retour des aigus. |
| 5 | Laisser tourner jusqu’à la fin de la mesure 10 au moins, soit environ 19 secondes. Marquer les trois départs à l’image. | — |
| 6 | Arrêter. Mettre côte à côte les deux durées de quatre mesures des charlestons et des valeurs de coupure. | L’attaque revient plus claire au troisième départ. Sur ce sample, le réglage de filtre est pris au lancement de la boucle. Ici, les changements de coupure et les nouveaux départs sont espacés de quatre mesures. Ils tombent donc au même moment. |
| 7 | Cadrer la consigne « À vous ». | À vous. Passez la durée des réglages à deux mesures et gardez la boucle de charlestons à quatre. Avant d’écouter, prévoyez quelle coupure la boucle prendra à son prochain départ. Essayez ensuite la fonction sur la caisse claire et comparez le résultat avec la version où seuls les charlestons changent. |

Garder `filtrePerso()` au-dessus de la nouvelle fonction.

```js
function alternerCoupure(cycles, ouvert, ferme, motif) {
  const coupure = slowcat(ouvert, ferme).slow(cycles)
  return filtrePerso(coupure, 1, motif)
}

hats: alternerCoupure(4, 6000, 850, s("hhpercs").slow(4).fit()).gain(0.7)
```

## Vidéo 6.6 — Construire sa petite bibliothèque (environ 2 min)

[REPL du morceau complet et exercice de la 6.6](../src/content/parts/construire-sa-bibliotheque.mdx)

| Plan | Écran et montage | Voix off |
|---|---|---|
| 1 | Carton titre, puis afficher le haut du morceau de référence. | On a maintenant trois fonctions qu’on pourra reprendre dans d’autres morceaux. Je les rassemble en haut du patch. Je garde avec elles la ligne qui enregistre boucle calée dans Strudel. |
| 2 | Suivre les trois commentaires. Montrer l’appel à `filtrePerso()` dans `alternerCoupure()`. | Je mets un commentaire par fonction pour retrouver son rôle et les valeurs à lui donner. Ici, les durées sont en mesures et les coupures en hertz. Quand je copie alterner coupure, je garde aussi filtre perso. On voit ici que l’une appelle l’autre. |
| 3 | Descendre aux cinq pistes. Se placer au départ de la phrase et lancer le morceau. | Dans le morceau complet, repérez le kick qui creuse la basse, puis la caisse claire, les charlestons et la voix. Vers la fin de la phrase, écoutez le break de la caisse claire, puis le retour des aigus des charlestons. |
| 4 | Laisser tourner au moins jusqu’à la fin de la mesure 9, soit près de 17 secondes. Marquer le break en mesure 8 et l’ouverture en mesure 9 à l’image. | — |
| 5 | Arrêter. Sélectionner les trois fonctions et l’appel à `register()`, puis les copier dans `fonctions-strudel.js`. | Je copie les fonctions et la ligne register dans un fichier appelé fonctions strudel, point J S. Ce fichier garde mes outils. Je laisse les samples, le tempo et les pistes dans le patch du morceau. Pour réutiliser mes outils, je recopie le contenu du fichier au-dessus des pistes du nouveau patch. |
| 6 | Cadrer la consigne « À vous » et le bloc à 120 BPM. | À vous de construire une phrase de seize mesures à cent vingt BPM. Gardez le sidechain de la basse et placez le break de la caisse claire juste avant le retour des charlestons ouverts. Écoutez jusqu’à la mesure dix-sept pour vérifier la transition. |

## Références techniques

- [Fonctions et valeur de retour en JavaScript — MDN](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Functions)
- [Chaînage et méthodes personnalisées — Strudel](https://strudel.cc/learn/code/)
- [Durée des motifs — Strudel](https://strudel.cc/learn/time-modifiers/)
- [Calage d’un sample avec `fit()` — Strudel](https://strudel.cc/learn/samples/#fit)
- [Alternance d’un cycle à l’autre avec `slowcat()` — Strudel](https://strudel.cc/learn/factories/#cat)
- [Coupure et résonance des filtres — Strudel](https://strudel.cc/learn/effects/#lpf)

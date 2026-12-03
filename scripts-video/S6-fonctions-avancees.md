# Vidéos S6 — Fonctions avancées

Six captures d’écran avec voix off. Préparez le morceau de la 5.6 et les
REPL des pages de la S6. Gardez à l’écran la fonction et son appel quand
vous les expliquez. Coupez la voix quand vous laissez entendre le morceau.
Terminez chaque vidéo sur l’exercice de la page.

## Vidéo 6.1 — Rappel JavaScript (2 min)

| Temps | Écran | Voix |
|---|---|---|
| 0:00 → 0:30 | Console du navigateur, définition de `doubler(nombre)` | On donne un nom au calcul pour le refaire avec plusieurs nombres. |
| 0:30 → 1:35 | Exécuter `console.log(doubler(6))`, puis appeler avec `8` | `nombre` est le paramètre et `6` l’argument. `return` renvoie le résultat à l’appel. La console sert à l’afficher. |
| 1:35 → 2:00 | Exercice 6.1 | À vous d’écrire une fonction à deux paramètres, puis de faire passer son résultat à `doubler()`. |

## Vidéo 6.2 — Une première fonction utilitaire (2 min)

| Temps | Écran | Voix |
|---|---|---|
| 0:00 → 0:35 | Deux boucles avec `.slow().fit()` | La basse prend deux mesures, les charlestons quatre. La façon de les caler est la même. |
| 0:35 → 1:35 | Montrer `reglerBoucle()`, puis remplacer le réglage de la basse | La fonction reçoit une durée et un motif. Elle renvoie le motif calé, auquel on peut encore appliquer le gain. *(laisser entendre)* |
| 1:35 → 2:00 | Exercice 6.2 | À vous de remplacer le calage des charlestons, puis de vérifier ce qui arrive aux deux pistes quand vous retirez `.fit()` de la fonction à 120 BPM. |

## Vidéo 6.3 — Importer sa fonction dans Strudel (8 min)

| Temps | Écran | Voix |
|---|---|---|
| 0:00 → 1:00 | Ouvrir le REPL de la page, jouer les deux boucles | On part de la même fonction que dans la vidéo précédente. *(laisser entendre)* |
| 1:00 → 2:30 | Copier la définition au-dessus des pistes, lire ses deux paramètres | Avec l’appel direct, on écrit la durée et le motif entre parenthèses. |
| 2:30 → 4:30 | Taper `register('boucleCalee', reglerBoucle)` | Le premier argument devient le nom de la méthode. Le second est la fonction elle-même. |
| 4:30 → 6:00 | Récrire la basse avec `.boucleCalee(2)` | Strudel passe le motif à gauche du point en dernier argument. On écrit seulement la durée. |
| 6:00 → 7:20 | Évaluer les deux écritures et laisser entendre la basse | Les deux écritures calent la même boucle. *(laisser entendre)* |
| 7:20 → 8:00 | Exercice 6.3 | À vous de donner un autre nom à la méthode et de l’utiliser sur les deux boucles de votre morceau. |

## Vidéo 6.4 — Créer un filtre personnalisé (3 min)

| Temps | Écran | Voix |
|---|---|---|
| 0:00 → 0:45 | Montrer `.lpf()` et `.lpq()` dans `filtrePerso()` | La coupure agit sur les aigus et la résonance renforce la zone autour de la coupure. |
| 0:45 → 2:30 | Isoler la basse puis les charlestons. Modifier un seul réglage à la fois et attendre le départ de la boucle | Le même filtre prend des réglages différents selon la piste. *(laisser entendre après chaque changement)* |
| 2:30 → 3:00 | Exercice 6.4 | À vous de comparer les réglages, puis d’étendre la fonction avec un passe-haut pour traiter aussi les graves. |

## Vidéo 6.5 — Créer un effet ou un outil personnel (3 min)

| Temps | Écran | Voix |
|---|---|---|
| 0:00 → 0:35 | Montrer `alternerCoupure()` | `slowcat()` alterne deux fréquences. Avec `.slow(4)`, chacune dure quatre mesures. |
| 0:35 → 2:30 | Jouer les charlestons depuis le début et attendre le retour de la boucle ouverte | Écoutez le changement au départ de la mesure 5, puis le retour des aigus à la mesure 9. *(laisser entendre la phrase et son retour)* |
| 2:30 → 3:00 | Exercice 6.5 | À vous de prévoir ce qui arrive avec des groupes de deux mesures, puis d’essayer l’effet sur la caisse claire. |

## Vidéo 6.6 — Construire sa petite bibliothèque (2 min)

| Temps | Écran | Voix |
|---|---|---|
| 0:00 → 0:35 | En tête du REPL, sélectionner les trois fonctions et l’appel à `register()` | Ces lignes forment notre bibliothèque. Un commentaire par fonction explique son rôle et les valeurs attendues. |
| 0:35 → 1:25 | Retour au morceau complet, lecture d’au moins neuf mesures | Retrouvez les cinq couches de la S5 et écoutez le retour des aigus après le break. *(laisser entendre)* |
| 1:25 → 2:00 | Copier la sélection dans `fonctions-strudel.js`, puis ouvrir le bloc à 120 BPM | À vous de réutiliser les trois fonctions pour construire une phrase de seize mesures, avec le break juste avant le retour des aigus. |

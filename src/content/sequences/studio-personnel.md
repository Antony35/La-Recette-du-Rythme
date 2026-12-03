---
title: "Studio personnel : composer avec ses propres samples"
objective: "Repartir de zéro et reproduire une musique plus riche en important des samples"
order: 5
level: 2
durationMinutes: 120
equipment: ["Éditeur Strudel", "Dépôt GitHub avec fichiers audio"]
---

<details>
  <summary>Aide-mémoire : toutes les écritures de la séquence</summary>

Les repères sont ceux du morceau de la séquence, à 128 BPM : des points de
départ, pas des réponses. Réglez toujours à l'oreille.

**Importer** (5.2)

`samples({ nom: 'chemin' }, base)` donne un nom à chaque fichier, que
`s("nom")` joue ensuite. La base est l'adresse brute du dossier, en
`raw.githubusercontent.com`, et finit par `/`.

**Boucles** (5.3 et 5.4)

| Écriture | Ce qu'elle fait | Repères |
|---|---|---|
| `.slow(n)` | un seul départ toutes les `n` mesures | basse `2`, charlestons `4` |
| `.fit()` | adapte la vitesse du sample à sa durée | garde la boucle calée à tout tempo |

**Placer et varier** (5.5)

| Écriture | Ce qu'elle fait | Repères |
|---|---|---|
| `.early(t)`, `.late(t)` | avance ou retarde, en fraction de cycle | cri : `0.03` |
| `.lastOf(n, x => …)` | transforme la dernière mesure de chaque groupe de `n` | break : `8` |
| `.firstOf(n, x => …)` | transforme la première mesure du groupe | début de phrase |

**Sidechain** (5.6), avec `bass_loop.wav` ; `bass_loop_SC.wav` est déjà creusée

| Écriture | Ce qu'elle fait |
|---|---|
| `.orbit(n)` | envoie la couche sur l'orbite `n` (basse : `2`) |
| `.duckorbit(n)` | creuse l'orbite `n` à chaque coup (kick : `2`) |
| `.duckdepth(d)` | profondeur, de `0` à `1` (`0.5` à `0.8`) |
| `.duckattack(t)` | remontée, en secondes (`0.34`) |

</details>

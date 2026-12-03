---
title: "Fonctions avancées"
objective: "Créer des fonctions JS (JavaScript) personnalisées (filtres, effets, outils) et les importer dans Strudel"
order: 6
level: 3
durationMinutes: 120
equipment: ["Éditeur Strudel"]
---

Reprenez le morceau de la séquence 5 à 128 BPM. Vous allez écrire de
petites fonctions pour caler les boucles, régler un filtre et faire
varier les charlestons au fil du morceau.

<details>
  <summary>Aide-mémoire des fonctions de la séquence</summary>

| Écriture | Ce qu'elle fait | Sous-séance |
|---|---|---|
| `function nom(parametre) { return resultat }` | définit une fonction et la valeur qu'elle renvoie | 6.1 |
| `reglerBoucle(cycles, motif)` | regroupe `.slow()` et `.fit()` | 6.2 |
| `register('boucleCalee', reglerBoucle)` | ajoute `.boucleCalee(cycles)` aux motifs du REPL | 6.3 |
| `filtrePerso(coupure, resonance, motif)` | combine le passe-bas et sa résonance | 6.4 |
| `alternerCoupure(cycles, ouvert, ferme, motif)` | alterne deux fréquences de coupure | 6.5 |

En 6.6, gardez les trois fonctions et l'appel à `register()` dans un
fichier JavaScript que vous pourrez réutiliser dans un autre patch.

</details>

---
part: "decouvrir-le-pack"
questions:
  - question: "Quelle différence y a-t-il entre un synthé comme `sawtooth` et un sample ?"
    options:
      [
        "Le synthé calcule son onde à chaque note ; le sample est un enregistrement que Strudel lit",
        "Le sample est toujours plus aigu que le synthé",
        "Le synthé ne peut pas jouer de rythme",
        "Aucune : ce sont deux noms de la même chose",
      ]
    answer: 0
    explanation: >-
      `sawtooth` produit une onde calculée, à n'importe quelle hauteur. Un
      sample est un fichier audio déjà enregistré, lu du début à la fin à
      chaque déclenchement.
  - question: "Dans le pack, lequel de ces fichiers est une boucle ?"
    options:
      [
        "`hh_percs_loop.wav`",
        "`bd.wav`",
        "`sd.wav`",
        "`shout.wav`",
      ]
    answer: 0
    explanation: >-
      `hh_percs_loop.wav` contient quatre mesures de charlestons et de
      percussions, faites pour être répétées. Les trois autres sont des coups :
      un seul son, court.
  - question: "À 128 BPM, combien de mesures dure la boucle de basse de 3,75 secondes ?"
    options:
      [
        "Deux mesures",
        "Une mesure",
        "Quatre mesures",
        "Huit mesures",
      ]
    answer: 0
    explanation: >-
      Une mesure de quatre temps dure `4 * 60 / 128`, soit 1,875 seconde.
      3,75 secondes en font exactement deux.
  - question: "Pourquoi les fichiers du pack sont-ils rangés en dossiers `drums`, `loops` et `vocals` ?"
    options:
      [
        "Pour retrouver chaque son par famille : batterie, boucles, voix",
        "Parce que Strudel refuse les fichiers rangés à la racine",
        "Pour que les sons jouent plus fort",
        "Parce que chaque dossier a un tempo différent",
      ]
    answer: 0
    explanation: >-
      Le rangement par famille est une convention de lecture, pour les
      humains. Strudel, lui, ne voit que le chemin complet de chaque fichier.
---

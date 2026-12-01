---
part: "une-nouvelle-rythmique"
questions:
  - question: "Que se passe-t-il avec `s(\"hhpercs\")`, sans `.slow()`, pour une boucle de quatre mesures ?"
    options:
      [
        "La boucle repart à chaque mesure : plusieurs copies se superposent",
        "La boucle joue quatre fois plus vite",
        "La boucle ne joue qu'une fois, puis se tait",
        "Strudel affiche une erreur",
      ]
    answer: 0
    explanation: >-
      Le motif déclenche la boucle à chaque cycle. Le sample dure quatre
      mesures et joue en entier : chaque nouvelle lecture recouvre les
      précédentes.
  - question: "À quoi sert `.slow(4)` sur la boucle de charlestons ?"
    options:
      [
        "À ne la déclencher qu'une fois toutes les quatre mesures",
        "À la jouer quatre fois plus grave",
        "À la répéter quatre fois par mesure",
        "À baisser son volume de quatre crans",
      ]
    answer: 0
    explanation: >-
      `.slow(4)` étire l'événement du motif sur quatre cycles. À 128 BPM,
      cela fait 7,5 secondes : la durée exacte du fichier.
  - question: "Pourquoi les motifs `bd*4` et `~ sd ~ sd` de la séquence 2 fonctionnent-ils encore ?"
    options:
      [
        "Parce que le pack est importé sous les noms `bd` et `sd`",
        "Parce que Strudel ignore les samples importés",
        "Parce que ces motifs ne dépendent d'aucun son",
        "Parce que `.bank()` traduit les noms automatiquement",
      ]
    answer: 0
    explanation: >-
      Un motif ne fait qu'appeler des noms. Comme le pack réutilise `bd` et
      `sd`, les mêmes motifs jouent les nouveaux sons.
  - question: "D'où viennent les percussions qu'on entend avec les charlestons ?"
    options:
      [
        "Elles sont enregistrées dans la boucle `hh_percs_loop.wav`",
        "Strudel les ajoute automatiquement à toute boucle",
        "Elles viennent de la caisse claire",
        "Elles sont produites par `.slow(4)`",
      ]
    answer: 0
    explanation: >-
      Une boucle contient un rythme déjà joué. Tout ce qui est dans le
      fichier sonne, sans qu'on l'écrive dans le motif.
---

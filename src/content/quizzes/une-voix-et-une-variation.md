---
part: "une-voix-et-une-variation"
questions:
  - question: "Dans `s(\"~ ~ ~ [~ ~ ~ [~ shout]]\").slow(4)`, quand le cri sonne-t-il ?"
    options:
      [
        "Sur le dernier contretemps de la quatrième mesure",
        "Au début de chaque mesure",
        "Quatre fois par mesure",
        "Sur le premier temps de la quatrième mesure",
      ]
    answer: 0
    explanation: >-
      Avec `.slow(4)`, chaque pas dure une mesure. La quatrième est coupée en
      quatre temps, et le dernier temps en deux : le cri tombe sur sa
      seconde moitié.
  - question: "Pourquoi avancer le cri avec `.early(0.03)` ?"
    options:
      [
        "Le cri met un instant à atteindre son maximum : l'avancer place son accent au bon endroit",
        "Pour qu'il sonne une octave plus haut",
        "Pour qu'il joue trois fois",
        "Pour le synchroniser avec `.fit()`",
      ]
    answer: 0
    explanation: >-
      Un son à l'attaque lente paraît en retard s'il démarre pile sur la
      grille. 3 % d'un cycle, à 128 BPM, l'avancent de 0,056 seconde.
  - question: "Que fait `.lastOf(8, x => x.fast(2))` sur la caisse claire ?"
    options:
      [
        "Elle joue deux fois plus vite sur la dernière mesure de chaque groupe de huit",
        "Elle joue deux fois plus vite pendant huit mesures, puis s'arrête",
        "Elle joue huit coups par mesure",
        "Elle joue deux fois plus vite sur la première mesure de chaque groupe de huit",
      ]
    answer: 0
    explanation: >-
      `.lastOf(n, f)` applique la fonction `f` au dernier cycle de chaque
      groupe de `n`. `.firstOf()` agirait sur le premier.
  - question: "Pourquoi un groupe de huit mesures pour le break ?"
    options:
      [
        "Huit mesures font deux boucles de charlestons : le break marque la fin de la phrase",
        "Parce que `.lastOf()` n'accepte que des multiples de huit",
        "Parce que la caisse claire dure huit mesures",
        "Pour que le break tombe au début du morceau",
      ]
    answer: 0
    explanation: >-
      La boucle de charlestons dure quatre mesures. Le break tombe à la fin
      de la seconde, avec le cri, juste avant le retour au début.
---

---
part: "les-sliders"
questions:
  - question: "Que pilote le curseur dans `.lpf(slider(1800, 700, 6000, 10)).gain(0.75)` ?"
    options:
      - "Le gain de la caisse claire"
      - "La fréquence de coupure du filtre passe-bas"
      - "Le tempo du morceau"
      - "Le nombre de coups par mesure"
    answer: 1
    explanation: >-
      `slider()` fournit sa valeur à `.lpf()`. Le gain est réglé séparément par `.gain(0.75)`.
  - question: "Quelle écriture fait démarrer le curseur à 700 Hz avec les mêmes bornes et le même pas ?"
    options:
      - "`slider(700, 700, 6000, 10)`"
      - "`slider(1800, 700, 700, 10)`"
      - "`slider(1800, 700, 6000, 700)`"
      - "`slider(700, 0, 6000, 10)`"
    answer: 0
    explanation: >-
      Le premier argument fixe la valeur de départ. Les trois suivants donnent le minimum, le maximum et le pas.
  - question: "Quand faut-il atteindre 6 000 Hz pour que le premier coup de caisse claire de la mesure 5 joue avec le filtre ouvert ?"
    options:
      - "Juste après ce premier coup"
      - "À la fin de la mesure 5"
      - "Avant ce premier coup"
      - "Au début de la mesure 6"
    answer: 2
    explanation: >-
      La caisse claire prend la valeur du filtre au déclenchement du coup. Préparez l’ouverture pendant les quatre mesures précédentes.
---

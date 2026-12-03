---
part: "creer-un-effet-personnel"
questions:
  - question: "Combien de mesures dure chaque réglage dans `slowcat(6000, 850).slow(4)` ?"
    options:
      - "Quatre"
      - "Une"
      - "Deux"
      - "Huit"
    answer: 0
    explanation: >-
      `slowcat()` alterne les réglages un cycle à la fois, puis `.slow(4)` étire chacun sur quatre cycles.
  - question: "À quelle mesure les charlestons passent-ils à `850` Hz pour la première fois ?"
    options:
      - "2"
      - "5"
      - "8"
      - "9"
    answer: 1
    explanation: >-
      Le premier réglage couvre les mesures 1 à 4. La deuxième boucle démarre à la mesure 5.
  - question: "Pourquoi la fonction change-t-elle la coupure à chaque nouveau départ de la boucle ?"
    options:
      - "Parce que chaque coup de charleston est un événement séparé"
      - "Parce que la basse joue quatre mesures"
      - "Parce que la boucle entière est lancée par un seul événement"
      - "Parce que la résonance ne peut changer que tous les huit cycles"
    answer: 2
    explanation: >-
      Chaque lecture de la boucle prend la coupure donnée à son événement de départ.
---

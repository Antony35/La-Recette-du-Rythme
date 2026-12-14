---
part: "transitions-propres"
questions:
  - question: "Pourquoi préparer le prochain gain avant la mesure 5 ?"
    options:
      - "Parce que le gain change toujours le tempo"
      - "Parce que la boucle prend la valeur du gain à son départ"
      - "Parce que le kick doit s’arrêter à la mesure 5"
      - "Parce que toutes les boucles durent une seule mesure"
    answer: 1
    explanation: >-
      La boucle des charlestons repart toutes les quatre mesures. Le départ mesure 5 utilise la valeur préparée.
  - question: "La boucle démarre mesure 5 à 0,25. Vous mettez le curseur à 0 mesure 6. À quel départ le retrait prend-il effet ?"
    options:
      - "Mesure 5"
      - "Mesure 6"
      - "Mesure 7"
      - "Mesure 9"
    answer: 3
    explanation: >-
      L’événement lancé en mesure 5 garde son gain. Le prochain événement commence en mesure 9.
  - question: 'Quels gains les charlestons prennent-ils aux mesures 5 et 9 avec `gain("<0 0.25 0.5 0.7>/4")` ?'
    options:
      - "0,25 puis 0,50"
      - "0 puis 0,25"
      - "0,50 puis 0,70"
      - "0,70 aux deux départs"
    answer: 0
    explanation: >-
      Le `/4` fait durer chaque valeur quatre mesures. Les deux premières entrées audibles prennent la deuxième et la troisième valeur de la suite.
---

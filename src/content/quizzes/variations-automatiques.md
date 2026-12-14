---
part: "variations-automatiques"
questions:
  - question: "Sur quelles mesures agit `.lastOf(4, x => x.fast(2))` depuis le départ ?"
    options:
      - "1, 5, 9"
      - "2, 4, 6"
      - "4, 8, 12"
      - "2, 6, 10"
    answer: 2
    explanation: >-
      La transformation s’applique à la dernière mesure de chaque groupe de quatre.
  - question: "Que faut-il changer pour que le break revienne toutes les huit mesures ?"
    options:
      - "Remplacer `fast(2)` par `fast(8)`"
      - "Passer le premier argument de `lastOf()` à 8"
      - "Passer le tempo à 8 BPM"
      - "Doubler le gain de la caisse claire"
    answer: 1
    explanation: >-
      Le premier argument fixe la longueur du groupe. La fonction donnée en second règle la transformation.
  - question: "Que change `x.fast(3)` à la place de `x.fast(2)` ?"
    options:
      - "La première mesure du groupe"
      - "La densité des coups pendant le break"
      - "La fréquence de retour du break"
      - "Le tempo de la grosse caisse"
    answer: 1
    explanation: >-
      La transformation accélère le motif pendant le break. La taille du groupe reste celle de `lastOf()`.
---

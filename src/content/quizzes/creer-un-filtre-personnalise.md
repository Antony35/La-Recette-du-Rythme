---
part: "creer-un-filtre-personnalise"
questions:
  - question: "Quel paramètre de `filtrePerso()` est exprimé en hertz ?"
    options:
      - "La résonance"
      - "La fréquence de coupure"
      - "Le motif"
      - "Le nombre de cycles"
    answer: 1
    explanation: >-
      La coupure donnée à `.lpf()` détermine quelles fréquences aiguës seront atténuées.
  - question: "Quel réglage renforce la zone autour de la coupure ?"
    options:
      - "`.fit()`"
      - "`.slow()`"
      - "`.lpq()`"
      - "`.gain()`"
    answer: 2
    explanation: >-
      `.lpq()` règle la résonance du passe-bas autour de sa fréquence de coupure.
  - question: "Pour assombrir les charlestons en gardant la résonance, que change-t-on dans `filtrePerso(6000, 1, motif)` ?"
    options:
      - "On augmente `6000`"
      - "On change uniquement le motif"
      - "On augmente uniquement `1`"
      - "On diminue `6000`"
    answer: 3
    explanation: >-
      Une coupure plus basse atténue davantage d’aigus. Le deuxième argument reste à `1`.
---

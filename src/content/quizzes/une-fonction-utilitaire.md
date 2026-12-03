---
part: "une-fonction-utilitaire"
questions:
  - question: "Quels réglages `reglerBoucle()` rassemble-t-elle ?"
    options:
      - "`.gain()` et `.fit()`"
      - "`.room()` et `.slow()`"
      - "`.fit()` et `.orbit()`"
      - "`.slow()` et `.fit()`"
    answer: 3
    explanation: >-
      Le premier règle la durée de l’événement. Le second ajuste la lecture du sample à cette durée.
  - question: "Quel appel cale les charlestons sur quatre mesures ?"
    options:
      - "`reglerBoucle(4, s(\"hhpercs\"))`"
      - "`reglerBoucle(s(\"hhpercs\"), 4)`"
      - "`reglerBoucle(2, s(\"hhpercs\"))`"
      - "`reglerBoucle(4, \"hhpercs\")`"
    answer: 0
    explanation: >-
      La fonction reçoit la durée, puis le motif créé par `s()`.
  - question: "Pourquoi `.gain(0.7)` peut-il suivre l’appel à `reglerBoucle()` ?"
    options:
      - "Parce que le gain change le tempo"
      - "Parce que l’appel renvoie un motif"
      - "Parce que `.gain()` s’applique à n’importe quel nombre"
      - "Parce que `.fit()` règle le gain à `0.7`"
    answer: 1
    explanation: >-
      La valeur renvoyée est un motif Strudel. Vous pouvez continuer à le transformer.
---

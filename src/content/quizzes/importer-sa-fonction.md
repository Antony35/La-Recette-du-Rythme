---
part: "importer-sa-fonction"
questions:
  - question: "Quelle ligne enregistre la fonction comme méthode ?"
    options:
      - "`register(reglerBoucle, 2)`"
      - "`register('boucleCalee', reglerBoucle())`"
      - "`register('boucleCalee', reglerBoucle)`"
      - "`reglerBoucle('boucleCalee', 2)`"
    answer: 2
    explanation: >-
      `register()` reçoit le nom de la méthode et la fonction elle-même.
  - question: "Dans `s(\"bassloop\").boucleCalee(2)`, comment la fonction reçoit-elle le motif ?"
    options:
      - "Strudel le lit dans le nom entre guillemets"
      - "Le nombre `2` le remplace"
      - "Il faut le passer une deuxième fois"
      - "Strudel transmet le motif à gauche du point comme dernier argument"
    answer: 3
    explanation: >-
      La méthode utilise le motif sur lequel vous l’appelez.
  - question: "Quel appel direct correspond à `s(\"hhpercs\").boucleCalee(4)` ?"
    options:
      - "`reglerBoucle(4, s(\"hhpercs\"))`"
      - "`reglerBoucle(s(\"hhpercs\"), 4)`"
      - "`reglerBoucle(2, s(\"hhpercs\"))`"
      - "`reglerBoucle(4)`"
    answer: 0
    explanation: >-
      Les deux écritures appellent la même fonction de calage avec la même durée et le même motif.
---

---
part: "construire-sa-bibliotheque"
questions:
  - question: "Quel élément garder dans une bibliothèque réutilisable ?"
    options:
      - "Le tempo du morceau"
      - "Le chemin du sample de voix"
      - "La piste de grosse caisse"
      - "La définition de `reglerBoucle()`"
    answer: 3
    explanation: >-
      La bibliothèque regroupe les fonctions. Le tempo, les samples et les pistes restent dans le patch.
  - question: "Pourquoi copier `filtrePerso()` avec `alternerCoupure()` ?"
    options:
      - "Parce que `alternerCoupure()` appelle `filtrePerso()`"
      - "Parce que `.slow()` remplace les deux fonctions"
      - "Parce que les deux fonctions jouent la basse"
      - "Parce que les deux noms doivent être enregistrés avec `register()`"
    answer: 0
    explanation: >-
      `alternerCoupure()` prépare les fréquences et confie leur application à `filtrePerso()`.
  - question: "Quelle ligne permet de retrouver `.boucleCalee()` dans un autre REPL ?"
    options:
      - "`setcpm(128 / 4)`"
      - "`register('boucleCalee', reglerBoucle)`"
      - "`s(\"hhpercs\").gain(0.7)`"
      - "`slowcat(6000, 850)`"
    answer: 1
    explanation: >-
      Collez la définition, puis enregistrez-la avant de l’appeler comme méthode.
---

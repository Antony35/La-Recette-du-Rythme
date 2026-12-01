---
part: "composer-sa-musique"
questions:
  - question: "Pourquoi baisser la basse à chaque coup de grosse caisse ?"
    options:
      [
        "Les deux occupent le grave : sans creux, elles se brouillent et la grosse caisse perd son impact",
        "Pour que la basse joue plus vite",
        "Parce que Strudel ne peut pas jouer deux sons graves en même temps",
        "Pour économiser de la mémoire",
      ]
    answer: 0
    explanation: >-
      Deux sons dans la même zone de fréquences s'additionnent. Le sidechain
      laisse la place à la grosse caisse, puis rend la sienne à la basse.
  - question: "Dans le morceau, sur quelle couche pose-t-on `.duckorbit(2)` ?"
    options:
      [
        "Sur la grosse caisse, qui commande le creux de l'orbite 2",
        "Sur la basse, qui doit baisser",
        "Sur toutes les couches",
        "Sur la voix",
      ]
    answer: 0
    explanation: >-
      La couche qui commande porte `.duckorbit()`. La couche qui baisse est
      simplement envoyée sur l'orbite visée, avec `.orbit(2)`.
  - question: "Pourquoi `.duckattack(0.34)` à 128 BPM ?"
    options:
      [
        "La basse remonte en 0,34 s, avant le coup suivant, qui arrive 0,469 s plus tard",
        "Pour que la basse reste muette pendant 34 % du morceau",
        "Pour retarder la grosse caisse de 0,34 s",
        "Pour que le creux dure exactement un temps",
      ]
    answer: 0
    explanation: >-
      `.duckattack()` règle le temps de remontée du volume. Plus court qu'un
      temps, il laisse la basse respirer à chaque coup.
  - question: "Quelle différence entre `bass_loop_SC.wav` et `.duckorbit()` ?"
    options:
      [
        "Le premier a un sidechain figé dans le fichier ; le second le calcule en direct et se règle",
        "Le premier joue plus fort que le second",
        "Le second ne marche qu'avec des synthés",
        "Aucune : Strudel lit le sidechain dans le nom du fichier",
      ]
    answer: 0
    explanation: >-
      Le sidechain enregistré ne change jamais. Celui de Strudel suit la
      grosse caisse où qu'elle soit, et sa profondeur se règle au curseur.
---

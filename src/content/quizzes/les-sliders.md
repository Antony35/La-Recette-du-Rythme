---
part: "les-sliders"
questions:
  - question: "Que règle le nombre 700 dans `slider(1800, 700, 6000, 10)` ?"
    options:
      - "La borne basse du curseur"
      - "La valeur de départ"
      - "La borne haute du curseur"
      - "Le pas du curseur"
    answer: 0
    explanation: >-
      Le deuxième argument donne le minimum. Le curseur démarre à 1 800 Hz et avance par pas de 10 Hz.
  - question: "Quel repère écouter après avoir bougé le curseur entre deux coups ?"
    options:
      - "Le dernier coup déjà joué"
      - "Le prochain coup de caisse claire"
      - "Le prochain changement de tempo"
      - "Le départ de la grosse caisse uniquement"
    answer: 1
    explanation: >-
      Le prochain événement de caisse claire utilise la nouvelle valeur de coupure.
  - question: "Quel réglage garder fixe pour comparer deux positions du filtre ?"
    options:
      - "La fréquence de coupure"
      - "La position du curseur"
      - "Le gain de la caisse claire"
      - "La borne supérieure à tout prix"
    answer: 2
    explanation: >-
      Garder le même gain aide à attribuer la différence entendue au filtre.
---

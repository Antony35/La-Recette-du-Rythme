---
part: "une-basse-en-boucle"
questions:
  - question: "Pourquoi la boucle de basse, calée à 128 BPM, laisse-t-elle un trou à 120 BPM ?"
    options:
      [
        "Le sample dure toujours 3,75 s, alors que deux mesures en durent 4 à 120 BPM",
        "Strudel coupe les samples sous 128 BPM",
        "La basse joue une note différente à 120 BPM",
        "`.slow(2)` ne fonctionne qu'à 128 BPM",
      ]
    answer: 0
    explanation: >-
      Un sample se lit toujours à la même vitesse. Les deux mesures
      s'allongent avec le tempo, pas le fichier : la fin reste vide.
  - question: "Que fait `.fit()` ?"
    options:
      [
        "Il adapte la vitesse de lecture du sample à la durée de son événement",
        "Il coupe le sample à la fin de la mesure",
        "Il change le tempo du morceau pour l'adapter au sample",
        "Il répète le sample jusqu'à la fin du cycle",
      ]
    answer: 0
    explanation: >-
      Avec `.slow(2).fit()`, la boucle est lue assez vite ou assez lentement
      pour remplir exactement deux cycles, quel que soit le tempo.
  - question: "Avec `.fit()`, que devient la basse quand on passe de 128 à 110 BPM ?"
    options:
      [
        "Elle ralentit et descend un peu, comme un disque joué moins vite",
        "Elle garde exactement la même hauteur",
        "Elle monte d'une octave",
        "Elle se tait",
      ]
    answer: 0
    explanation: >-
      Changer la vitesse de lecture change aussi la hauteur. Près du tempo
      d'origine, l'écart reste faible.
  - question: "Pourquoi la basse du pack n'a-t-elle pas besoin de `.scale()` ?"
    options:
      [
        "Elle est déjà enregistrée et ne joue qu'un do : il n'y a pas de notes à choisir",
        "Parce que `.scale()` ne marche pas avec un sample",
        "Parce qu'une basse n'a jamais de tonalité",
        "Parce que `.fit()` remplace `.scale()`",
      ]
    answer: 0
    explanation: >-
      `.scale()` sert à choisir des notes. Une boucle contient déjà ses
      notes : celle du pack répète un do en rythme.
---

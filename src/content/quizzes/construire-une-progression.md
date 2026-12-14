---
part: "construire-une-progression"
questions:
  - question: "Que fait `stack()` à l’intérieur d’une section de `arrange()` ?"
    options:
      - "Il compte les mesures depuis le départ"
      - "Il joue les pistes de la section ensemble"
      - "Il joue les pistes à tour de rôle"
      - "Il raccourcit les samples à un cycle"
    answer: 1
    explanation: >-
      `stack()` superpose les pistes. Les paires de `arrange()` donnent l’ordre et la durée des sections.
  - question: "Dans une progression de durées 4, 8, 4 et 4, à quelle mesure commence la troisième section ?"
    options:
      - "8"
      - "9"
      - "12"
      - "13"
    answer: 3
    explanation: >-
      L’intro et la montée occupent les douze premières mesures. Le drop commence sur la treizième.
  - question: "Dans l’exemple à deux sections, quel changement fait entrer la caisse claire en mesure 5 ?"
    options:
      - "Passer de `[2, kick]` à `[4, kick]`"
      - "Passer de `[2, stack(kick, caisseClaire)]` à `[4, stack(kick, caisseClaire)]`"
      - "Remplacer `stack(kick, caisseClaire)` par `kick`"
      - "Inverser l’ordre des deux sections"
    answer: 0
    explanation: >-
      La première section dure désormais quatre mesures. La caisse claire entre au début de la section suivante, en mesure 5.
---

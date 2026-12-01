---
part: "importer-des-samples"
questions:
  - question: "Dans `samples({ shout: 'vocals/shout.wav' }, base)`, à quoi sert la clé `shout` ?"
    options:
      [
        "C'est le nom à écrire dans `s()` pour jouer le fichier",
        "C'est le nom du dossier qui contient le fichier",
        "C'est le volume du son",
        "Elle n'a aucun rôle : seul le chemin compte",
      ]
    answer: 0
    explanation: >-
      Chaque clé de l'objet devient un nom de son. Après l'import,
      `s("shout")` joue le fichier indiqué par la valeur.
  - question: "Pourquoi utiliser l'adresse `raw.githubusercontent.com` plutôt que `github.com` ?"
    options:
      [
        "La première renvoie le fichier seul ; la seconde affiche une page web autour du fichier",
        "La première est plus rapide, mais les deux renvoient la même chose",
        "`github.com` est réservé aux images",
        "Strudel n'accepte que les adresses qui commencent par `raw`",
      ]
    answer: 0
    explanation: >-
      Sur `github.com`, l'adresse d'un fichier ouvre une page : nom,
      historique, boutons. Strudel a besoin des octets du son, que sert
      l'adresse brute.
  - question: "Un son importé reste muet, et l'éditeur n'affiche aucune erreur. Que faut-il vérifier ?"
    options:
      [
        "Le nom dans `s()`, le chemin du fichier lettre par lettre, et la base qui finit par `/`",
        "Rien : un son muet signifie que le fichier est corrompu",
        "Le tempo, car un sample ne joue pas sous 128 BPM",
        "Le volume de l'ordinateur uniquement",
      ]
    answer: 0
    explanation: >-
      Un nom inconnu ou un fichier introuvable se taisent sans erreur dans
      l'éditeur. Seule la console du navigateur le signale.
  - question: "Après l'import du pack, que joue `s(\"bd\")` ?"
    options:
      [
        "La grosse caisse du pack, qui remplace celle de Strudel",
        "La grosse caisse de Strudel, car son nom est réservé",
        "Les deux grosses caisses en même temps",
        "Rien : le nom `bd` est interdit dans `samples()`",
      ]
    answer: 0
    explanation: >-
      Le dernier import d'un nom l'emporte. C'est voulu : les motifs de la
      séquence 2 jouent tels quels, avec les sons du pack.
---

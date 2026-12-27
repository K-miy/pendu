# Pendu

Jeu du pendu pour les 10-12 ans : https://www.cbesse.net/pendu/

Pendouille, un monstre en tricot, est accroché à une corde à linge par 10 pinces.
Chaque mauvaise lettre fait sauter une pince. À la dixième erreur, il tombe dans la boue.

Site statique, sans dépendance ni étape de construction. Pour l'essayer en local :

    python3 -m http.server

## Mots

`langues/fr.json` contient l'alphabet, les textes de l'interface et les mots.
Pour ajouter ou retirer un mot, modifier la liste `mots`.

## Ajouter une langue

1. Copier `langues/fr.json` vers `langues/en.json` (ou `es.json`), puis remplacer l'alphabet, les textes et les mots.
2. Ajouter le code à `LANGUES`, au début de `jeu.js`.
3. Ouvrir `?langue=en`.

Un accent est ignoré (é compte comme e), sauf si la lettre figure dans l'alphabet.
Pour l'espagnol, mettre `ñ` dans l'alphabet en fait une touche à part.

## Crédits

- Mots choisis à la main et vérifiés avec [Lexique 3.83](http://www.lexique.org) (CC BY-SA 4.0)
- Police [Grandstander](https://fonts.google.com/specimen/Grandstander) (SIL OFL, voir `polices/OFL.txt`)

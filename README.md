# Pendu

Jeu du pendu ouvert à tous les enfants du primaire, de la 1re à la 6e année (6 à 12 ans),
en français, anglais et espagnol : https://www.cbesse.net/pendu/

Pendouille, un monstre en tricot, est accroché à une corde à linge par 10 pinces.
Chaque mauvaise lettre fait sauter une pince. À la dixième erreur, il tombe dans la boue.

Site statique, sans dépendance ni étape de construction. Pour l'essayer en local :

    python3 -m http.server

## Publier une modification

Cloudflare garde `jeu.js` et `style.css` jusqu'à 4 heures. Après les avoir modifiés,
augmenter le `?v=` dans `index.html` pour que tout le monde reçoive la nouvelle version.

## Mots

`langues/fr.json`, `en.json` et `es.json` contiennent chacun l'alphabet, les textes de l'interface et les mots.
Pour ajouter ou retirer un mot, modifier la liste `mots`.

## Ajouter une langue

1. Copier `langues/fr.json` vers `langues/xx.json`, puis remplacer l'alphabet, les textes et les mots.
2. Ajouter le code et le nom à `LANGUES`, au début de `jeu.js`. Le sélecteur suit.
3. Ouvrir `?langue=xx`.

Un accent est ignoré (é compte comme e), sauf si la lettre figure dans l'alphabet.
C'est le cas de `ñ` en espagnol, qui a sa propre touche.

## Crédits

- Mots français choisis à la main et vérifiés avec [Lexique 3.83](http://www.lexique.org) (CC BY-SA 4.0)
- Mots anglais et espagnols choisis à la main et vérifiés avec les dictionnaires Hunspell de [wooorm/dictionaries](https://github.com/wooorm/dictionaries)
- Police [Grandstander](https://fonts.google.com/specimen/Grandstander) (SIL OFL, voir `polices/OFL.txt`)

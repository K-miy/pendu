# Pendu

Jeu du pendu ouvert à tous les enfants du primaire, de la 1re à la 6e année (6 à 12 ans),
en français, anglais et espagnol : https://www.cbesse.net/pendu/

Pendouille, un monstre en tricot, est accroché à une corde à linge par 10 pinces.
Chaque mauvaise lettre fait sauter une pince. À la dixième erreur, il tombe dans la boue.

Quatre façons de jouer : petits mots (3-4 lettres), mots moyens (5-7), grands mots (8 et plus),
ou « Je choisis le mot », où un joueur écrit un mot en cachette et passe le téléphone.
Un indice coûte une pince. Après une première visite, le jeu marche sans réseau.

Site statique, sans dépendance ni étape de construction. Pour l'essayer en local :

    python3 -m http.server

## Publier une modification

Augmenter `VERSION` dans `sw.js` et les `?v=` dans `index.html` (le même numéro).
Sans ça, les appareils qui ont déjà le jeu gardent l'ancienne version.

## Mots

`langues/fr.json`, `en.json` et `es.json` contiennent chacun l'alphabet, les textes de l'interface, les indices et les mots.
Les mots sont rangés par thème : c'est le thème qui donne l'indice. Le niveau dépend de la longueur.

## Ajouter une langue

1. Copier `langues/fr.json` vers `langues/xx.json`, puis remplacer l'alphabet, les textes et les mots.
2. Ajouter le code et le nom à `LANGUES`, au début de `jeu.js`. Le sélecteur suit.
   L'ajouter aussi à `FICHIERS`, dans `sw.js`.
3. Ouvrir `?langue=xx`.

Un accent est ignoré (é compte comme e), sauf si la lettre figure dans l'alphabet.
C'est le cas de `ñ` en espagnol, qui a sa propre touche.

## Crédits

- Mots français choisis à la main et vérifiés avec [Lexique 3.83](http://www.lexique.org) (CC BY-SA 4.0)
- Mots anglais et espagnols choisis à la main et vérifiés avec les dictionnaires Hunspell de [wooorm/dictionaries](https://github.com/wooorm/dictionaries)
- Police [Grandstander](https://fonts.google.com/specimen/Grandstander) (SIL OFL, voir `polices/OFL.txt`)

# Les jeux de Gildas Edoh

Site public : https://gildasedoh.github.io

Site statique, sans installation ni étape de construction : ce qui est sur la branche choisie dans Settings > Pages est en ligne, une à deux minutes après chaque envoi. C'est aujourd'hui `claude/project-thread-din8z1`, la branche par défaut.

## Ajouter un jeu
1. Copie le dossier `jeux/modele` et renomme-le, par exemple `jeux/mon-jeu` (minuscules, sans espace ni accent).
2. Remplis `fiche.json` : titre, résumé, histoire, touches, captures. Une liste vide `[]` masque sa section.
3. Mets les images dans `images/` : `couverture.webp` (1280 x 720) et `partage.png` (1200 x 630, l'aperçu sur les réseaux).
4. Mets l'export Web du jeu dans `jouer/`, avec `index.html` directement à l'intérieur.
5. Dans `index.html`, remplace `TITRE DU JEU`, `DESCRIPTION DU JEU` et `NOM-DU-DOSSIER`, puis supprime la ligne `noindex`.
6. Ajoute le nom du dossier dans `jeux/jeux.json` : `["dzitri", "mon-jeu"]`. L'ordre de la liste est celui de l'accueil.

## Mettre à jour Dzitri
Remplace le contenu de `jeux/dzitri/jouer/` par le nouvel export Web, puis change `statut` et `infos` dans `jeux/dzitri/fiche.json`.
Chaque version ajoute environ 15 Mo à l'historique du dépôt, que GitHub conseille de garder sous 1 Go : publie les versions importantes, pas chaque essai.

## Essayer sur ton ordinateur
```
python -m http.server 8000
```
Puis ouvre http://localhost:8000.

## Où changer quoi
- Accueil et présentation : `index.html`
- Photo : `site/gildas-edoh.webp` (640 x 800)
- Couleurs et mise en page : `site/site.css`
- Lancement du jeu et plein écran : `site/commun.js`

Le code source de Dzitri n'est pas dans ce dépôt. Jeux, textes et images : © Gildas Edoh. Polices Gabarito et Figtree : licence OFL, dans `site/polices`.

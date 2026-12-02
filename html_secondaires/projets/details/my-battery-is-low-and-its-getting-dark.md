titre : "My battery is low and it's getting dark"
date : "Décembre 2025"
position : "center center"

## Description

*My battery is low and it's getting dark* est un jeu d'exploration qui retrace les quinze années de mission du rover martien Opportunity, condensées à l'échelle d'une partie (1 an ≈ quelques secondes). Le joueur déplace le sprite du rover sur des éléments interactifs correspondant à des lieux réellement traversés par Opportunity entre 2004 et 2018 (l'épave de son bouclier thermique, la météorite Heat Shield Rock, le cratère Victoria, etc.) chacun accompagné d'un court texte. Quand le compteur atteint 2018, le message « My battery is low and it's getting dark » apparaît et le jeu s'arrête : ce sont les derniers mots envoyés par le rover avant son extinction.

## Contexte

Projet individuel réalisé dans le cadre du cours d'Archéologie des médias en décembre 2025 (3e année), qui demandait de créer un projet (jeu, texte, diaporama...) sur une machine ancienne, en jouant sur un anachronisme entre la machine choisie et l'expérience vécue. J'ai choisi un Amiga 500+, émulé sous FS-UAE et programmé en AMOS PRO 2.0.

## Démarche

Je connaissais bien peu le logiciel AMOS avant ce projet, malgré un vrai goût pour l'archéologie des médias : il a fallu apprendre en même temps la machine et le langage de programmation, pendant une semaine très intensive (et des nuits très courtes).

Les IA généralistes aident peu sur AMOS Pro, un outil trop ancien et trop peu documenté en ligne pour qu'elles le connaissent par défaut. La solution que j'ai trouvée : indiquer explicitement dans le prompt les documentations à utiliser comme référence, par exemple le [manuel AMOS Pro](https://amospromanual.dev/) et la playlist YouTube [Le Bazar de Monos](https://www.youtube.com/playlist?list=PLSZp8EDKoyw8x34puNQAZWbbZOPbnFzpT). C'est avec ce système que Perplexity.ai a donné les meilleurs résultats (les vidéos de la playlist restant malgré tout plus utiles encore que l'IA elle-même).

À la fin de la semaine de cours, j'avais réussi à faire bouger un sprite aux flèches directionnelles, puis à importer mon propre sprite mais avec une palette de couleurs encore fausse (un problème de conversion que je ne maîtrisais pas encore). J'ai continué à travailler au-delà de la semaine de cours et terminé le jeu le 25 décembre à 02h du matin (motivée X) ).

J'ai aussi contribué au [Wiki DAD](https://wiki.dad.ynh.fr/books/guideline-amiga-500-plus) avec plusieurs articles sur l'utilisation d'AMOS et la configuration de l'émulateur FS-UAE pour Amiga 500+.

## Outils

Émulation
- FS-UAE
- AMOS PRO 2.0

Visuels
- Pixilart, Krita — dessin des sprites
- GIMP — échelle et palette de couleurs
- XnViewMP — conversion en .iff

## Galerie
![Fond du jeu](../../../src/img/travail/2025_amos/fond_Gexp.png)
![Sprite final du rover](../../../src/img/travail/2025_amos/rover_pixelart_black-bkg.png)
![Capture du jeu en cours](../../../src/img/travail/2025_amos/demo-en-jeu_1.png)
![Capture du jeu en cours](../../../src/img/travail/2025_amos/demo-en-jeu_2.png)
![Sprite de l'épave du bouclier thermique](../../../src/img/travail/2025_amos/epave_mini.png)
![Sprite des dunes](../../../src/img/travail/2025_amos/dunes.png)
![Sprite de la roche](../../../src/img/travail/2025_amos/roche.png)
![Sprite du cratère Victoria](../../../src/img/travail/2025_amos/cratere.png)
![Premier essai de sprite du rover](../../../src/img/travail/2025_amos/rover_HIRES.png)
![Essai de sprite du rover](../../../src/img/travail/2025_amos/rover.png)
![Essai de sprite du rover](../../../src/img/travail/2025_amos/rover2.png)
![Rendu final sur disquette](../../../src/img/travail/2025_amos/image-disquette.jpg)

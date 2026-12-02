titre : "Importer du code de VS Code dans AMOS"
date : "17/12/2025"
position : "center center"

Tutoriel réalisé avec la classe de 3e année DAD, encadrée par Lionel Broye, à l'ESAD Orléans, en décembre 2025, dans le cadre du cours d'Archéologie des médias.

## Prérequis
- AMOS Pro 2.0 (voir [Installer AMOS Pro 2.0](detail.html?slug=installer-amos-pro-20))

## Description

Procédure pour écrire son code dans VS Code puis l'importer dans AMOS, afin de profiter d'un éditeur plus confortable que celui de l'émulateur.

## Préparer le disque dur

1. Créer un dossier où seront stockés les fichiers de code, par exemple `Documents/projets`.
2. Ajouter ce dossier en tant que disque dur dans FS-UAE Launcher.

![Ajout du dossier de projet comme disque dur dans FS-UAE](../../../src/img/outils/guideline-amiga-500-plus/vscode_disque-dur.png)

## Travailler sur VS Code et importer dans AMOS

⚠️ VS Code ne lit pas nativement les fichiers AMOS ! Il faut créer un fichier `.ASC` (ASCII), qui fonctionne de la même façon mais reste lisible par les deux logiciels.

1. Créer son fichier de projet `.ASC` dans le dossier créé pour le disque dur (ex. `projets`).

![Création du fichier .ASC dans le dossier de projet](../../../src/img/outils/guideline-amiga-500-plus/vscode_fichier-asc.png)

2. Dans AMOS, pour importer ce fichier : clic droit → **Project → Merge Ascii**, puis sélectionner le fichier.

![Import du fichier .ASC via Project > Merge Ascii](../../../src/img/outils/guideline-amiga-500-plus/amos_merge-ascii.png)

3. Pour exporter un fichier `.AMOS` depuis le logiciel :

![Export d'un fichier .AMOS depuis AMOS - étape 1 : Project > Save As](../../../src/img/outils/guideline-amiga-500-plus/amos_export-save-as.png)
![Export d'un fichier .AMOS depuis AMOS - étape 2 : fenêtre d'enregistrement](../../../src/img/outils/guideline-amiga-500-plus/amos_export-dialogue.png)

Redémarrer ensuite l'émulateur pour voir le fichier apparaître dans les dossiers.

titre : "Configurer l'émulateur FS-UAE pour Amiga 500+"
date : "17/12/2025"
position : "center center"

Tutoriel réalisé avec la classe de 3e année DAD, encadrée par Lionel Broye, à l'ESAD Orléans, en décembre 2025, dans le cadre du cours d'Archéologie des médias.

## Description

Fiche d'installation et de configuration d'un émulateur Amiga 500+ avec **FS-UAE**.

## Installation de FS-UAE

1. Télécharger FS-UAE depuis le site officiel : [fs-uae.net/download](https://fs-uae.net/download). Choisir la version correspondant à son OS (Windows, macOS, Linux) et installer les **deux** fichiers proposés : ils contiennent l'interface émulateur et le launcher.
2. Exécuter l'installateur et suivre les étapes par défaut.
3. Lancer **FS-UAE Launcher** : il crée un dossier `FS-UAE` dans Documents, avec des sous-dossiers `Kickstarts`, `Floppies`, `Configurations`, etc.

![Dossier FS-UAE créé dans Documents](../../../src/img/outils/guideline-amiga-500-plus/fsuae_dossier.png)

## Créer une configuration

1. Nouvelle configuration
2. Modifier les paramètres (voir les étapes suivantes)
3. Sauvegarder la configuration

![Écran d'accueil annoté de FS-UAE Launcher](../../../src/img/outils/guideline-amiga-500-plus/fsuae_accueil-annote.png)

## Importer les disquettes système

1. Télécharger `Workbench 2.0 (36.68) - Boot (Commodore) (1991).zip` sur [amigamuseum.emu-france.info](https://amigamuseum.emu-france.info/Fichiers/ADF/Installation,%20Kickstars,%20Workbench%20Tutorials%20&%20Promotional/).
2. Dans FS-UAE Launcher, onglet **Floppies** : parcourir les fichiers et sélectionner le fichier `.adf` nommé `Workbench Boot`.

![Sélection du fichier Workbench Boot dans l'onglet Floppies](../../../src/img/outils/guideline-amiga-500-plus/fsuae_workbench-boot.png)

## Importer les Kickstarts

L'Amiga nécessite des ROM Kickstart :

1. Télécharger `Kickstart 2.0 (37.175) (A500+) (Commodore-Cloanto) (1991) (encrypted).zip` sur [amigamuseum.emu-france.info](https://amigamuseum.emu-france.info/Fichiers/ADF/Installation,%20Kickstars,%20Workbench%20Tutorials%20&%20Promotional/).
2. Dans FS-UAE Launcher, onglet **ROM & RAM → ROM Kickstart** : parcourir les fichiers et sélectionner le dossier contenant les fichiers `.rom` (ex. `kick20.rom`).

L'émulateur les copie automatiquement et liste les modèles compatibles.

![Import du Kickstart dans FS-UAE Launcher](../../../src/img/outils/guideline-amiga-500-plus/fsuae_kickstart.png)

## Réglages des options d'entrée

Dans l'onglet **Options d'entrée** de FS-UAE Launcher, définir « Joystick Amiga » sur **Pas de périphérique hôte**. C'est important pour éviter les problèmes de commandes (ex. flèches du clavier qui ne répondent pas).

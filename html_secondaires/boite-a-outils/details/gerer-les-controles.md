titre : "Gérer les contrôles"
date : "15/03/2026"
position : "center center"

## Prérequis

- Godot

## Description

Courte description du projet.

## Utilisation
1. Cliquez sur *Projet → Paramètres du projet...* pour ouvrir la fenêtre des paramètres du projet
2. cliquez sur l'onglet *Contrôles* en haut.
3. Tapez "move_right" dans la barre supérieure
4. cliquez sur le bouton "Ajouter" pour ajouter l'action <span class="code-color">move_right</span>.
5. En appuyant sur le petit "+", associer une commande (touche de clavier, bouton de manette, etc.)

Tuto vidéo :
<iframe src="https://drive.google.com/file/d/1BxiWrSJO_0QeryLMkrcxHA31Uijpt-P4/preview" width="100%" height="480"></iframe>

[Lien vers le tuto vidéo](https://drive.google.com/file/d/1BxiWrSJO_0QeryLMkrcxHA31Uijpt-P4/view?usp=sharing)

Vous pouvez détecter si une touche est pressée en utilisant <span class="code-color">Input.is_action_pressed()</span>, qui retourne <span class="code-color">true</span> s'il elle est pressée ou <span class="code-color">false</span> si elle ne l'est pas.

Exemple :
```gdscript
# Vérifie si la commande associée à l'action move_right est pressée
if Input.is_action_pressed("move_right"):
    # Ce qui va se passer si la condition retourne 'true'
    velocity.x += 1 # Déplacement à droite sur l'axe x
```

## Galerie
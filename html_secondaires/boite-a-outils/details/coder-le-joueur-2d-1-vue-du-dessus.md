titre : "Coder le joueur 2D #1 - vue du dessus"
date : "04/05/2026"
position : "center center"

## Prérequis
- Godot


## Description

Code GDscript pour programmer le joueur dans un jeu 2D en vue du dessus.

## Utilisation
1. Créer le joueur et les éléments liés.
![]()

2. Ajouter un script au joueur et lui coller ce code.<br>Il est organisé en plusieurs parties (commentées directement dans le code) : <br>d'abord les variables, puis l'initialisation, puis le déplacement et les animations.

```gdscript
# ============================================================
# PARTIE 1 : VARIABLES DE BASE
# ============================================================
# "extends Area2D" veut dire que ce script transforme le noeud sur lequel
# il est posé en une "zone de détection" : elle peut détecter les collisions
# avec d'autres zones/corps, mais ne bloque pas le déplacement comme le ferait
# un vrai corps physique (CharacterBody2D, par exemple).
extends Area2D

# Les variables "@export" apparaissent dans l'inspecteur de Godot :
# on peut donc changer leur valeur sans toucher au code.
@export var speed = 400   # Vitesse de déplacement du joueur (en pixels par seconde)

var screen_size   # Taille de la fenêtre de jeu (récupérée au démarrage, voir PARTIE 2)
```
```gdscript
# ============================================================
# PARTIE 2 : INITIALISATION
# ============================================================

# _ready() est appelée automatiquement une seule fois, quand le joueur apparaît dans la scène.
func _ready():
    # On récupère la taille de l'écran pour pouvoir, plus tard, empêcher
    # le joueur de sortir de la zone visible du jeu.
    screen_size = get_viewport_rect().size
```
```gdscript
# ============================================================
# PARTIE 3 : DÉPLACEMENT ET ANIMATIONS
# ============================================================

# _process(delta) est appelée à chaque image (frame) du jeu, très souvent par seconde.
# "delta" = le temps écoulé depuis la frame précédente, pour que le jeu avance à la même
# vitesse quel que soit le nombre d'images par seconde affichées.
func _process(delta):
    var velocity = Vector2.ZERO   # Vecteur qui va contenir la direction et la vitesse du joueur, remis à zéro à chaque frame

    # --- Lecture des touches directionnelles ---
    # "Input.is_action_pressed(...)" renvoie "true" tant que la touche liée à cette action est maintenue enfoncée.
    # On additionne/soustrait sur x et y pour pouvoir se déplacer en diagonale (ex: haut + droite).
    if Input.is_action_pressed("move_right"):
        velocity.x += 1
    if Input.is_action_pressed("move_left"):
        velocity.x -= 1
    if Input.is_action_pressed("move_down"):
        velocity.y += 1
    if Input.is_action_pressed("move_up"):
        velocity.y -= 1

    # --- Calcul de la vitesse réelle ---
    if velocity.length() > 0:
        # "normalized()" ramène le vecteur à une longueur de 1, pour éviter que le joueur
        # aille plus vite en diagonale (où x et y seraient tous les deux à 1) qu'en ligne droite.
        # On multiplie ensuite par "speed" pour obtenir la vitesse voulue.
        velocity = velocity.normalized() * speed
        $AnimatedSprite2D.play()   # Le joueur bouge : on relance l'animation
    else:
        $AnimatedSprite2D.stop()   # Le joueur ne bouge pas : on arrête l'animation sur l'image actuelle

    # --- Application du mouvement ---
    # On déplace réellement le joueur. Multiplier par "delta" rend le déplacement
    # fluide et indépendant du nombre d'images par seconde.
    position += velocity * delta
    # "clamp" empêche la position de sortir de la zone comprise entre (0,0) et la taille de l'écran :
    # le joueur ne peut donc pas quitter l'écran.
    position = position.clamp(Vector2.ZERO, screen_size)

    # --- Choix de l'animation selon la direction ---
    if velocity.x != 0:
        # Déplacement horizontal (gauche ou droite) : on joue l'animation de marche latérale.
        $AnimatedSprite2D.animation = "walk"
        $AnimatedSprite2D.flip_v = false
        # "flip_h" retourne le sprite horizontalement : vrai si le joueur va vers la gauche (velocity.x < 0).
        $AnimatedSprite2D.flip_h = velocity.x < 0
    elif velocity.y != 0:
        # Déplacement vertical uniquement (haut ou bas) : on joue l'animation "up".
        $AnimatedSprite2D.animation = "up"
        # "flip_v" retourne le sprite verticalement : vrai si le joueur va vers le bas (velocity.y > 0).
        $AnimatedSprite2D.flip_v = velocity.y > 0
```
3. [Gérer les contrôles](detail.html?slug=gerer-les-controles)
4. Redémarrer Godot

## Galerie
![Exemple de joueur en vue du dessus dans mon projet ICARE](../../../src/img/travail/2026_icare/icare_v1_topview-example.png)

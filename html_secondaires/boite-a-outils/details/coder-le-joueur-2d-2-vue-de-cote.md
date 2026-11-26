titre : "Coder le joueur 2D #2 - vue de côté"
date : "03/10/2026"
position : "center center"

## Prérequis
- Godot


## Description

Code GDscript pour programmer le joueur dans un jeu 2D en vue de côté.

## Utilisation
1. Créer le joueur et les éléments liés.
![Éléments nécessaiires pour coder correctement le joueur dans la scène 2D.](../../../src/img/outils/player-2D_sideview.png)

2. Ajouter un script au joueur et lui coller ce code.<br>Il est organisé en plusieurs parties (commentées directement dans le code) : <br>d'abord les variables et fonctions de base pour marcher/sauter, puis les sons, puis la gestion des échelles,<br>puis les animations.

```gdscript
extends CharacterBody2D

# ============================================================
# PARTIE 1 : VARIABLES DE BASE (déplacement, saut, gravité)
# ============================================================
# Les variables "@export" apparaissent dans l'inspecteur de Godot :
# on peut donc changer leur valeur sans toucher au code.

@export var speed = 600              # Vitesse de déplacement horizontal (pixels/seconde)
@export var speedOnLadder = 400      # Vitesse de déplacement sur une échelle
@export var GRAVITY = 1000           # Force qui tire le personnage vers le bas
@export var JUMP_POWER = -500        # Force du saut (négatif car l'axe Y pointe vers le bas dans Godot)
@export var NB_JUMPS = 2             # Nombre de sauts autorisés avant de retoucher le sol (2 = double saut)
@export var ACCELERATION_SOL = 100   # Vitesse à laquelle le personnage accélère/freine au sol
@export var AIR_CONTROL = 20         # Pareil, mais en l'air (plus petit = moins de contrôle dans les airs)
```
```gdscript
# ============================================================
# PARTIE 2 : VARIABLES POUR LES SONS
# ============================================================
# Chaque "Array[AudioStream]" est une liste de sons : le jeu en choisit
# un au hasard à chaque fois, pour éviter d'entendre toujours le même bruit.

@export var SFXJumps: Array[AudioStream] = []      # Sons joués quand le joueur saute
@export var SFXFootsteps: Array[AudioStream] = []  # Sons de pas joués pendant la marche
@export var INTERVALLE_PAS = 0.3                    # Temps (en secondes) entre deux bruits de pas
@export var SFXLadder: Array[AudioStream] = []      # Sons joués en grimpant à l'échelle
@export var INTERVALLE_LADDER = 0.3                  # Temps (en secondes) entre deux bruits d'échelle
```
```gdscript
# ============================================================
# PARTIE 3 : VARIABLES POUR LES ÉCHELLES
# ============================================================

var sur_echelle: bool = false   # true quand le joueur est dans la zone de détection d'une échelle
var can_climb: bool = false     # true quand le joueur a vraiment commencé à grimper (après avoir appuyé sur haut/bas)
var timer_ladder: float = 0.0   # chronomètre utilisé pour espacer les bruits d'échelle
var currentGravity = 1200       # gravité réellement appliquée (0 sur l'échelle, GRAVITY sinon)

@onready var echelle_detector = $EchelleDetector   # référence au noeud "EchelleDetector" (la zone qui détecte les échelles)
```
```gdscript
# ============================================================
# PARTIE 4 : AUTRES VARIABLES
# ============================================================

var screen_size             # taille de l'écran (récupérée mais pas utilisée pour l'instant)
var currentNbJumps = 2      # nombre de sauts qu'il reste au joueur avant de retoucher le sol
var canMove = false         # bloque les contrôles tant que c'est à false (utile pendant une cinématique d'intro, par exemple)
var timer_pas: float = 0.0  # chronomètre utilisé pour espacer les bruits de pas

```
```gdscript
# ============================================================
# PARTIE 5 : INITIALISATION
# ============================================================

# _ready() est appelée automatiquement une seule fois, quand le joueur apparaît dans la scène.
func _ready():
    screen_size = get_viewport_rect().size
    add_to_group("player")   # permet de retrouver facilement ce noeud ailleurs dans le jeu (ex : get_tree().get_first_node_in_group("player"))

    # On attend que le signal "end_intro" soit émis (ex : fin d'une cinématique) pour débloquer les contrôles.
    SignalManager.end_intro.connect(unlockMovement)

    # On "branche" les fonctions ci-dessous aux signaux de la zone de détection d'échelle :
    # dès qu'un objet entre ou sort de cette zone, la fonction correspondante est appelée automatiquement.
    echelle_detector.body_entered.connect(_on_echelle_entered)
    echelle_detector.body_exited.connect(_on_echelle_exited)
    echelle_detector.area_entered.connect(_on_echelle_entered)
    echelle_detector.area_exited.connect(_on_echelle_exited)

    $AnimatedSprite2D.animation = "idle"   # animation de départ : personnage immobile

# Appelée quand le signal "end_intro" est émis : débloque les déplacements du joueur.
func unlockMovement():
    canMove = true

```
```gdscript
# ============================================================
# PARTIE 6 : BOUCLE PRINCIPALE (déplacement, saut, gravité, échelles)
# ============================================================

# _physics_process(delta) est appelée à chaque frame de physique (ex : 60 fois par seconde).
# "delta" = le temps écoulé depuis la frame précédente, pour que le jeu avance à la même
# vitesse quel que soit le nombre d'images par seconde.
func _physics_process(delta):

    # Tant que canMove vaut false (ex : pendant l'intro), on ne fait rien du tout.
    if not canMove:
        return

    var direction = 0   # -1 = vers la gauche, 0 = immobile, 1 = vers la droite

    # --- Saut ---
    if is_on_floor():
        currentNbJumps = NB_JUMPS   # on retouche le sol : on récupère tous ses sauts

    if Input.is_action_just_pressed("jump") and currentNbJumps > 0:
        currentNbJumps -= 1
        velocity.y = JUMP_POWER
        AudioManager.play_footstep.emit(SFXJumps.pick_random())   # joue un son de saut au hasard

    # --- Déplacement horizontal (gauche / droite) ---
    if Input.is_action_pressed("move_right"):
        direction += 1
    if Input.is_action_pressed("move_left"):
        direction -= 1

    # --- Descendre à travers une plateforme à sens unique ---
    if Input.is_action_pressed("climb_down"):
        _goThroughPlatform()

    # --- Échelles ---
    if sur_echelle:
        # Il faut appuyer sur haut ou bas pour "s'accrocher" vraiment à l'échelle
        if not can_climb and (Input.is_action_pressed("climb_up") or Input.is_action_pressed("climb_down")):
            can_climb = true

        if can_climb:
            currentGravity = 0   # plus de gravité : le joueur reste collé à l'échelle
            if Input.is_action_pressed("climb_up"):
                velocity.y = -speedOnLadder
            elif Input.is_action_pressed("climb_down"):
                velocity.y = speedOnLadder
            else:
                velocity.y = 0   # ni haut ni bas : le joueur reste immobile sur l'échelle
    else:
        currentGravity = GRAVITY   # pas sur une échelle : la gravité normale s'applique

    # --- Application du mouvement ---
    # Au sol, on accélère/freine vite (ACCELERATION_SOL). En l'air, moins vite (AIR_CONTROL).
    var acceleration = ACCELERATION_SOL if is_on_floor() else AIR_CONTROL
    velocity.x = move_toward(velocity.x, direction * speed, acceleration)
    velocity.y += currentGravity * delta

    move_and_slide()          # déplace réellement le personnage en tenant compte des collisions
    update_animation(delta)   # met à jour l'animation et les sons selon le mouvement actuel

# Fait passer le joueur à travers une plateforme à sens unique (collision_mask 2)
# pendant une courte pause, puis réactive la collision.
func _goThroughPlatform():
    if is_on_floor():
        set_collision_mask_value(2, false)
        await get_tree().create_timer(0.3).timeout
        set_collision_mask_value(2, true)

```
```gdscript
# ============================================================
# PARTIE 7 : DÉTECTION DES ÉCHELLES (signaux)
# ============================================================

# Appelée automatiquement quand le joueur entre dans la zone d'une échelle.
func _on_echelle_entered(_area):
    sur_echelle = true

# Appelée automatiquement quand le joueur sort de la zone d'une échelle.
func _on_echelle_exited(_area):
    sur_echelle = false
    can_climb = false   # on "lâche" l'échelle en la quittant

```
```gdscript
# ============================================================
# PARTIE 8 : ANIMATIONS
# ============================================================

func update_animation(delta: float):
    var direction = Input.get_axis("move_left", "move_right")

    if direction != 0:
        $AnimatedSprite2D.flip_h = direction < 0   # retourne le sprite pour qu'il regarde dans la bonne direction

    if velocity.length() > 0:
        $AnimatedSprite2D.play()
    else:
        $AnimatedSprite2D.stop()

    if velocity.x != 0 and velocity.y == 0 and not sur_echelle:
        $AnimatedSprite2D.animation = "walk"
        playSFXFootprint(delta)

    elif (velocity.y != 0 or velocity.x != 0) and can_climb:
        playSFXLadder(delta)
        $AnimatedSprite2D.animation = "climb"

    elif velocity.y < 0:
        $AnimatedSprite2D.animation = "jump"

    elif not sur_echelle and not can_climb:
        $AnimatedSprite2D.animation = "idle"

```
```gdscript
# ============================================================
# PARTIE 9 : SONS (bruitages de pas et d'échelle)
# ============================================================
# Ces deux fonctions utilisent un petit chronomètre (timer_pas / timer_ladder)
# pour ne jouer un son que toutes les "INTERVALLE_..." secondes, plutôt qu'à chaque frame.

func playSFXFootprint(delta):
    timer_ladder = 0
    timer_pas += delta
    if timer_pas >= INTERVALLE_PAS:
        timer_pas = 0.0
        AudioManager.play_footstep.emit(SFXFootsteps.pick_random())

func playSFXLadder(delta):
    timer_pas = 0
    timer_ladder += delta
    if timer_ladder >= INTERVALLE_LADDER:
        timer_ladder = 0.0
        AudioManager.play_footstep.emit(SFXLadder.pick_random())

```
3. [Gérer les contrôles](detail.html?slug=gerer-les-controles)
4. Redémarrer Godot

## Galerie
![Exemple de joueur en vue du dessus dans mon projet ICARE](../../../src/img/travail/2026_icare/icare_v1_topview-example.png)

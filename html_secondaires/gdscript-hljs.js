// Langage GDScript (Godot) pour highlight.js — non inclus dans la version standard
// Utilisation dans le markdown : ```gdscript
hljs.registerLanguage('gdscript', hljs => ({
  name: 'GDScript',
  aliases: ['gd', 'godot'],
  keywords: {
    keyword: 'extends class_name class func var const signal enum static self super '
      + 'and or not in is as await preload void',
    flow: 'if elif else for while match when break continue pass return',
    literal: 'true false null PI TAU INF NAN',
    built_in: 'print push_error push_warning len range str int float bool load '
      + 'abs clamp lerp min max sign randf randi randf_range randi_range',
  },
  contains: [
    hljs.HASH_COMMENT_MODE,
    hljs.QUOTE_STRING_MODE,
    hljs.APOS_STRING_MODE,
    hljs.C_NUMBER_MODE,
    { scope: 'meta', begin: /@\w+/ },                       // @export, @onready
    { scope: 'variable', begin: /\$[\w/]+|%\w+/ },          // $AnimatedSprite2D, %Unique
    { begin: [/\bfunc/, /\s+/, /\w+/], beginScope: { 1: 'keyword', 3: 'title.function' } },
    { scope: 'title.function.invoke', begin: /\b[a-z_]\w*(?=\s*\()/, keywords: { built_in: 'print len range str int float' } },
    { scope: 'symbol', begin: /\b[A-Z][A-Z0-9_]+\b/ },        // constantes : ZERO, MAX_SPEED
    { scope: 'type', begin: /\b[A-Z][A-Za-z0-9_]*\b/ },     // Vector2, Area2D, Input…
  ],
}));

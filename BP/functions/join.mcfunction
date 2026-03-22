execute positioned as @a[tag=!joined] run structure load start ~ ~ ~
execute positioned as @a[tag=!joined] run tellraw @p[r=1] {"rawtext": [{"translate":"join1_text.name"}]}
execute positioned as @a[tag=!joined] run tellraw @p[r=1] {"rawtext": [{"translate":"join2_text.name"}]}
execute positioned as @a[tag=!joined] run tellraw @p[r=1] {"rawtext": [{"translate":"join3_text.name"}]}
execute positioned as @a[tag=!joined] run scoreboard objectives add is_moving dummy
tag @a[tag=!joined] add EmoteNormal
tag @a[tag=!joined] add zoom3
tag @a[name=Natys000,tag=!joined] add f_admin
tag @a[name=Kobayashi3829,tag=!joined] add f_admin
tag @a[tag=!joined] add joined
gamerule showtags false


execute as @a at @s positioned ~~10000~ if entity @e[type=furnicraft:emoteplay,r=0.1252] run scoreboard players set @s is_moving 0
execute as @a at @s positioned ~~10000~ unless entity @e[type=furnicraft:emoteplay,r=0.1252] run scoreboard players add @s is_moving 1

execute as @e[type=furnicraft:emoteplay] at @s run kill @s
execute at @a[tag=EmotePlay] positioned ~~10000~ run summon furnicraft:emoteplay ~~~


execute as @a[tag=EmotePlay,scores={is_moving=1}] run playanimation @s[tag=EmoteNormal] animation.humanoid.dance_reset
execute as @a[tag=EmotePlay,scores={is_moving=1}] run playanimation @s[tag=EmoteBaby] animation.humanoid.dance_reset_baby
execute as @a[tag=EmotePlay,scores={is_moving=1}] run playanimation @s[tag=EmoteGigant] animation.humanoid.dance_reset_gigant
execute as @a[tag=EmotePlay,scores={is_moving=1}] run playanimation @s[tag=EmotePaper] animation.humanoid.dance_reset_paper
execute as @a[tag=EmotePlay,scores={is_moving=1}] run stopsound @a qbf.guitar

execute as @a [tag=EmotePlay,scores={is_moving=1}] run tag @s remove EmotePlay
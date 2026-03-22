execute as @a at @s if block ~ ~ ~ anvil run playanimation @s animation.humanoid.dance_crushed
execute as @e[family=sit] at @s if block ~ ~ ~ air run kill @s
execute as @e[family=sit] at @s unless entity @a[r=2] run kill @s

execute as @e[family=smarthorn] at @s if block ~ ~ ~ air run kill @s
execute as @e[family=smarthorn] at @s unless entity @a[r=5] run kill @s

execute as @e[family=slide] at @s unless entity @a[r=1] run function swings_reset
execute as @e[family=slide] at @s unless entity @a[r=1] run event entity @s furnicraft:despawn
execute as @e[family=slide] at @s if block ~ ~ ~ air run event entity @s furnicraft:despawn

execute as @e[family=resbaladilla] at @s if block ~ ~ ~ air run camera @a[r=5] clear
execute as @e[family=resbaladilla] at @s unless entity @a[r=1] run function slides_reset
execute as @e[family=resbaladilla] at @s unless entity @a[r=1] run event entity @s furnicraft:despawn
execute as @e[family=resbaladilla] at @s if block ~ ~ ~ air run event entity @s furnicraft:despawn
execute as @e[family=resbaladilla] at @s if block ~ ~ ~ air run playanimation @a[r=3] animation.humanoid.dance_reset

execute as @e[family=security] at @s if block ~ ~ ~ air run kill @s

execute as @e[family=fdespawn] at @s if block ~ ~ ~ air run event entity @s furnicraft:despawn
execute as @e[family=fchests] at @s if block ~ ~ ~ air run kill @s

execute as @a[tag=f_admin] run scoreboard objectives add f_invisibility dummy
execute as @a[tag=f_admin] run scoreboard objectives add f_weather dummy
execute as @a[tag=f_admin] run scoreboard objectives add f_day dummy


execute as @a[scores={f_invisibility=2}] run effect @s invisibility 1 0 true
execute as @a[scores={f_invisibility=1}] run effect @s clear invisibility

execute as @a at @s if block ~ ~-1 ~ air positioned ~ ~2 ~ unless entity @s[dy=-0.3] if entity @s[dy=-0.6] run tp @e[family=parrot_tame,r=1] ^^^2 facing @s

execute as @e[type=furnicraft:configs_entity] at @s unless entity @a[hasitem={location=slot.weapon.mainhand,item=furnicraft:configs},r=1] run kill @s
execute as @e[type=furnicraft:emotes_entity] at @s unless entity @a[hasitem={location=slot.weapon.mainhand,item=furnicraft:emotes_item},r=1] run kill @s
execute as @e[type=furnicraft:camera_entity] at @s unless entity @a[hasitem={location=slot.weapon.mainhand,item=furnicraft:camera},r=1] run kill @s
execute as @e[type=furnicraft:camera_monitor_entity] at @s unless entity @a[hasitem={location=slot.weapon.mainhand,item=furnicraft:camera_monitor},r=1] run kill @s

execute as @a[tag=EmoteGigant] run effect @s[tag=EmoteGigant] speed 1 3 true
execute as @a[tag=EmoteGigant] run effect @s[tag=EmoteGigant] jump_boost 1 4 true

execute as @a[tag=treadmill] at @s positioned ~ ~ ~ unless block ~~~ furnicraft:treadmill run playanimation @s animation.humanoid.dance_reset
execute as @a[tag=treadmill] at @s positioned ~ ~ ~ unless block ~~~ furnicraft:treadmill run tag @s remove treadmill

execute as @a at @s positioned ~ ~ ~ if block ~ ~-4 ~ furnicraft:trampoline_colors run effect @s slow_falling 1 5 true

execute as @a at @s if block ~ ~-1.5 ~ furnicraft:trampoline_colors positioned ~ ~2 ~ if entity @s[dy=-0.3] if entity @s[dy=-0.6] run effect @s levitation 1 10 true


execute as @a[tag=telescope1] at @s positioned ~ ~2 ~ unless entity @s[dy=-0.3] if entity @s[dy=-0.6] run tag @s add telescope2


execute as @a[family=telescope,r=7] at @s positioned ~ ~ ~ if block ~ ~-1 ~ minecraft:air run camera @p[tag=telescope1,r=6] set minecraft:free pos ^^50^160 rot ~-35 ~
execute as @a[family=telescope,r=7] at @s positioned ~ ~ ~ if block ~ ~-1 ~ minecraft:air run camera @p[tag=telescope2,r=6] set minecraft:free pos ^^10^160 rot ~-35 ~
execute as @a[family=telescope,r=7] at @s positioned ~ ~ ~ if block ~ ~-1 ~ minecraft:air run camera @p[tag=telescope3,r=6] set minecraft:free pos ^^0^160 rot ~-35 ~

execute as @a[tag=telescope1] at @s positioned ~ ~ ~ if block ~ ~-1 ~ minecraft:air run tag @s add telescope2
execute as @a[tag=telescope1] at @s positioned ~ ~ ~ if block ~ ~-1 ~ minecraft:air run tag @s remove telescope1
execute as @a[tag=telescope2] at @s positioned ~ ~ ~ if block ~ ~-1 ~ minecraft:air run tag @s add telescope3
execute as @a[tag=telescope2] at @s positioned ~ ~ ~ if block ~ ~-1 ~ minecraft:air run tag @s remove telescope2


execute as @a[tag=telescope] at @s positioned ~ ~2 ~ unless entity @s[dy=-0.3] if entity @s[dy=-0.6] run camera @s clear
execute as @a[tag=telescope] at @s positioned ~ ~2 ~ unless entity @s[dy=-0.3] if entity @s[dy=-0.6] run inputpermission set @s lateral_movement enabled
execute as @a[tag=telescope] at @s positioned ~ ~2 ~ unless entity @s[dy=-0.3] if entity @s[dy=-0.6] run kill @e[family=telescope]
execute as @a[tag=telescope] at @s positioned ~ ~2 ~ unless entity @s[dy=-0.3] if entity @s[dy=-0.6] run tag @s remove telescope

execute as @e[family=telescope] at @s if block ~ ~ ~ air run inputpermission set @a[tag=telescope] lateral_movement enabled
execute as @e[family=telescope] at @s if block ~ ~ ~ air run camera @a[tag=telescope] clear
execute as @e[family=telescope] at @s if block ~ ~ ~ air run tag @a[tag=telescope] remove telescope
execute as @e[family=telescope] at @s if block ~ ~ ~ air run camera @a[tag=telescope] clear
execute as @e[family=telescope] at @s if block ~ ~ ~ air run kill @s


execute as @a[tag=security1] unless entity @s[hasitem={item=furnicraft:camera_monitor,location=slot.weapon.mainhand}] run tag @s add camera0
execute as @a[tag=security1] unless entity @s[hasitem={item=furnicraft:camera_monitor,location=slot.weapon.mainhand}] run tag @s remove security1
execute as @a[tag=security2] unless entity @s[hasitem={item=furnicraft:camera_monitor,location=slot.weapon.mainhand}] run tag @s add camera0
execute as @a[tag=security2] unless entity @s[hasitem={item=furnicraft:camera_monitor,location=slot.weapon.mainhand}] run tag @s remove security2
execute as @a[tag=security3] unless entity @s[hasitem={item=furnicraft:camera_monitor,location=slot.weapon.mainhand}] run tag @s add camera0
execute as @a[tag=security3] unless entity @s[hasitem={item=furnicraft:camera_monitor,location=slot.weapon.mainhand}] run tag @s remove security3
execute as @a[tag=security4] unless entity @s[hasitem={item=furnicraft:camera_monitor,location=slot.weapon.mainhand}] run tag @s add camera0
execute as @a[tag=security4] unless entity @s[hasitem={item=furnicraft:camera_monitor,location=slot.weapon.mainhand}] run tag @s remove security4
execute as @a[tag=security5] unless entity @s[hasitem={item=furnicraft:camera_monitor,location=slot.weapon.mainhand}] run tag @s add camera0
execute as @a[tag=security5] unless entity @s[hasitem={item=furnicraft:camera_monitor,location=slot.weapon.mainhand}] run tag @s remove security5
execute as @a[tag=security6] unless entity @s[hasitem={item=furnicraft:camera_monitor,location=slot.weapon.mainhand}] run tag @s add camera0
execute as @a[tag=security6] unless entity @s[hasitem={item=furnicraft:camera_monitor,location=slot.weapon.mainhand}] run tag @s remove security6
execute as @a[tag=security7] unless entity @s[hasitem={item=furnicraft:camera_monitor,location=slot.weapon.mainhand}] run tag @s add camera0
execute as @a[tag=security7] unless entity @s[hasitem={item=furnicraft:camera_monitor,location=slot.weapon.mainhand}] run tag @s remove security7
execute as @a[tag=security8] unless entity @s[hasitem={item=furnicraft:camera_monitor,location=slot.weapon.mainhand}] run tag @s add camera0
execute as @a[tag=security8] unless entity @s[hasitem={item=furnicraft:camera_monitor,location=slot.weapon.mainhand}] run tag @s remove security8
execute as @a[tag=security9] unless entity @s[hasitem={item=furnicraft:camera_monitor,location=slot.weapon.mainhand}] run tag @s add camera0
execute as @a[tag=security9] unless entity @s[hasitem={item=furnicraft:camera_monitor,location=slot.weapon.mainhand}] run tag @s remove security9
execute as @a[tag=security10] unless entity @s[hasitem={item=furnicraft:camera_monitor,location=slot.weapon.mainhand}] run tag @s add camera0
execute as @a[tag=security10] unless entity @s[hasitem={item=furnicraft:camera_monitor,location=slot.weapon.mainhand}] run tag @s remove security10
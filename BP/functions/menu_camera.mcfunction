summon furnicraft:camera_entity ~~~
execute as @e[type=furnicraft:camera_entity] run playsound camera.take_picture @p[r=1]
execute as @e[type=furnicraft:camera_entity] run playsound random.screenshot @p[r=1]
execute as @e[type=furnicraft:camera_entity] run dialogue open @e[type=furnicraft:camera_entity,r=1] @a[r=1] camera1_menu
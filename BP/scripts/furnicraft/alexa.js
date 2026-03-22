import { world } from "@minecraft/server";

world.beforeEvents.worldInitialize.subscribe((initEvent) => {
    initEvent.blockComponentRegistry.registerCustomComponent("furnicraft:alexa_on", {
        onPlayerInteract: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();

            const chairEntity = dimension.spawnEntity("furnicraft:ejecutes",{ x: blockCenter.x, y: blockCenter.y - 0.2, z: blockCenter.z })

            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'north':
                    chairEntity.runCommand(`execute unless entity @e[type=furnicraft:smart_horn,r=1] run summon furnicraft:smart_horn ~ ~ ~ ~ ~ furnicraft:home`)
                    chairEntity.runCommand(`dialogue open @e[type=furnicraft:smart_horn,r=1] @p[tag=!konami,r=3] smart_horn_menu`)
                    chairEntity.runCommand(`dialogue open @e[type=furnicraft:smart_horn,r=1] @p[tag=konami,r=3] smart_horn_menu2`)
                    chairEntity.runCommand(`playsound smart.off @p[r=3]`)
                    break;
                case 'south':
                    chairEntity.runCommand(`execute unless entity @e[type=furnicraft:smart_horn,r=1] run summon furnicraft:smart_horn ~ ~ ~ ~ ~ furnicraft:home`)
                    chairEntity.runCommand(`dialogue open @e[type=furnicraft:smart_horn,r=1] @p[tag=!konami,r=3] smart_horn_menu`)
                    chairEntity.runCommand(`dialogue open @e[type=furnicraft:smart_horn,r=1] @p[tag=konami,r=3] smart_horn_menu2`)
                    chairEntity.runCommand(`playsound smart.off @p[r=3]`)
                    break;
                case 'east':
                    chairEntity.runCommand(`execute unless entity @e[type=furnicraft:smart_horn,r=1] run summon furnicraft:smart_horn ~ ~ ~ ~ ~ furnicraft:home`)
                    chairEntity.runCommand(`dialogue open @e[type=furnicraft:smart_horn,r=1] @p[tag=!konami,r=3] smart_horn_menu`)
                    chairEntity.runCommand(`dialogue open @e[type=furnicraft:smart_horn,r=1] @p[tag=konami,r=3] smart_horn_menu2`)
                    chairEntity.runCommand(`playsound smart.off @p[r=3]`)
                    break;
                case 'west':
                    chairEntity.runCommand(`execute unless entity @e[type=furnicraft:smart_horn,r=1] run summon furnicraft:smart_horn ~ ~ ~ ~ ~ furnicraft:home`)
                    chairEntity.runCommand(`dialogue open @e[type=furnicraft:smart_horn,r=1] @p[tag=!konami,r=3] smart_horn_menu`)
                    chairEntity.runCommand(`dialogue open @e[type=furnicraft:smart_horn,r=1] @p[tag=konami,r=3] smart_horn_menu2`)
                    chairEntity.runCommand(`playsound smart.off @p[r=3]`)
                    break;
            }

        },
    });
});

world.beforeEvents.worldInitialize.subscribe((initEvent) => {
    initEvent.blockComponentRegistry.registerCustomComponent("furnicraft:security_camera_spawn", {
        onPlayerInteract: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();

            const chairEntity = dimension.spawnEntity("furnicraft:ejecutes",{ x: blockCenter.x, y: blockCenter.y - 0.275, z: blockCenter.z })

            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'north':
                    chairEntity.runCommand(`execute as @s unless entity @e[type=furnicraft:security_camera,r=1] unless entity @e[name=camera1,r=64] run summon furnicraft:security_camera ~ ~0.2 ~0.2 facing ~ ~ ~-10 spawn_adult camera1`)
                    chairEntity.runCommand(`execute as @s unless entity @e[type=furnicraft:security_camera,r=1] unless entity @e[name=camera2,r=64] run summon furnicraft:security_camera ~ ~0.2 ~0.2 facing ~ ~ ~-10 spawn_adult camera2`)
                    chairEntity.runCommand(`execute as @s unless entity @e[type=furnicraft:security_camera,r=1] unless entity @e[name=camera3,r=64] run summon furnicraft:security_camera ~ ~0.2 ~0.2 facing ~ ~ ~-10 spawn_adult camera3`)
                    chairEntity.runCommand(`execute as @s unless entity @e[type=furnicraft:security_camera,r=1] unless entity @e[name=camera4,r=64] run summon furnicraft:security_camera ~ ~0.2 ~0.2 facing ~ ~ ~-10 spawn_adult camera4`)
                    chairEntity.runCommand(`execute as @s unless entity @e[type=furnicraft:security_camera,r=1] unless entity @e[name=camera5,r=64] run summon furnicraft:security_camera ~ ~0.2 ~0.2 facing ~ ~ ~-10 spawn_adult camera5`)
                    chairEntity.runCommand(`execute as @s unless entity @e[type=furnicraft:security_camera,r=1] unless entity @e[name=camera6,r=64] run summon furnicraft:security_camera ~ ~0.2 ~0.2 facing ~ ~ ~-10 spawn_adult camera6`)
                    chairEntity.runCommand(`execute as @s unless entity @e[type=furnicraft:security_camera,r=1] unless entity @e[name=camera7,r=64] run summon furnicraft:security_camera ~ ~0.2 ~0.2 facing ~ ~ ~-10 spawn_adult camera7`)
                    chairEntity.runCommand(`execute as @s unless entity @e[type=furnicraft:security_camera,r=1] unless entity @e[name=camera8,r=64] run summon furnicraft:security_camera ~ ~0.2 ~0.2 facing ~ ~ ~-10 spawn_adult camera8`)
                    chairEntity.runCommand(`execute as @s unless entity @e[type=furnicraft:security_camera,r=1] unless entity @e[name=camera9,r=64] run summon furnicraft:security_camera ~ ~0.2 ~0.2 facing ~ ~ ~-10 spawn_adult camera9`)
                    chairEntity.runCommand(`execute as @s unless entity @e[type=furnicraft:security_camera,r=1] unless entity @e[name=camera10,r=64] run summon furnicraft:security_camera ~ ~0.2 ~0.2 facing ~ ~ ~-10 spawn_adult camera10`)
                    chairEntity.runCommand(`execute as @a[hasitem={item=furnicraft:camera_monitor,location=slot.weapon.mainhand},r=8] as @e[type=furnicraft:security_camera,tag=linked,r=1] run function security/link_activate`)
                    chairEntity.runCommand(`execute as @a[hasitem={item=furnicraft:camera_monitor,location=slot.weapon.mainhand},r=8] as @e[type=furnicraft:security_camera,tag=!linked,r=1] run function security/link`)
                    chairEntity.runCommand(`execute as @a[hasitem={item=furnicraft:camera_monitor,location=slot.weapon.mainhand},r=8] as @e[type=furnicraft:security_camera,tag=!linked,r=1] run tag @s add linked`)
                    chairEntity.runCommand(`execute as @a[hasitem={item=furnicraft:camera_monitor,location=slot.weapon.mainhand},r=8] as @e[type=furnicraft:security_camera,tag=linked,r=1] run msg @p §f`)
                    chairEntity.runCommand(`execute unless entity @e[type=furnicraft:security_camera,tag=linked,r=1] run function security/limit`)
                    break;
                case 'south':
                    chairEntity.runCommand(`execute as @s unless entity @e[type=furnicraft:security_camera,r=1] unless entity @e[name=camera1,r=64] run summon furnicraft:security_camera ~ ~0.2 ~-0.2 facing ~ ~ ~10 spawn_adult camera1`)
                    chairEntity.runCommand(`execute as @s unless entity @e[type=furnicraft:security_camera,r=1] unless entity @e[name=camera2,r=64] run summon furnicraft:security_camera ~ ~0.2 ~-0.2 facing ~ ~ ~10 spawn_adult camera2`)
                    chairEntity.runCommand(`execute as @s unless entity @e[type=furnicraft:security_camera,r=1] unless entity @e[name=camera3,r=64] run summon furnicraft:security_camera ~ ~0.2 ~-0.2 facing ~ ~ ~10 spawn_adult camera3`)
                    chairEntity.runCommand(`execute as @s unless entity @e[type=furnicraft:security_camera,r=1] unless entity @e[name=camera4,r=64] run summon furnicraft:security_camera ~ ~0.2 ~-0.2 facing ~ ~ ~10 spawn_adult camera4`)
                    chairEntity.runCommand(`execute as @s unless entity @e[type=furnicraft:security_camera,r=1] unless entity @e[name=camera5,r=64] run summon furnicraft:security_camera ~ ~0.2 ~-0.2 facing ~ ~ ~10 spawn_adult camera5`)
                    chairEntity.runCommand(`execute as @s unless entity @e[type=furnicraft:security_camera,r=1] unless entity @e[name=camera6,r=64] run summon furnicraft:security_camera ~ ~0.2 ~-0.2 facing ~ ~ ~10 spawn_adult camera6`)
                    chairEntity.runCommand(`execute as @s unless entity @e[type=furnicraft:security_camera,r=1] unless entity @e[name=camera7,r=64] run summon furnicraft:security_camera ~ ~0.2 ~-0.2 facing ~ ~ ~10 spawn_adult camera7`)
                    chairEntity.runCommand(`execute as @s unless entity @e[type=furnicraft:security_camera,r=1] unless entity @e[name=camera8,r=64] run summon furnicraft:security_camera ~ ~0.2 ~-0.2 facing ~ ~ ~10 spawn_adult camera8`)
                    chairEntity.runCommand(`execute as @s unless entity @e[type=furnicraft:security_camera,r=1] unless entity @e[name=camera9,r=64] run summon furnicraft:security_camera ~ ~0.2 ~-0.2 facing ~ ~ ~10 spawn_adult camera9`)
                    chairEntity.runCommand(`execute as @s unless entity @e[type=furnicraft:security_camera,r=1] unless entity @e[name=camera10,r=64] run summon furnicraft:security_camera ~ ~0.2 ~-0.2 facing ~ ~ ~10 spawn_adult camera10`)
                    chairEntity.runCommand(`execute as @a[hasitem={item=furnicraft:camera_monitor,location=slot.weapon.mainhand},r=8] as @e[type=furnicraft:security_camera,tag=linked,r=1] run function security/link_activate`)
                    chairEntity.runCommand(`execute as @a[hasitem={item=furnicraft:camera_monitor,location=slot.weapon.mainhand},r=8] as @e[type=furnicraft:security_camera,tag=!linked,r=1] run function security/link`)
                    chairEntity.runCommand(`execute as @a[hasitem={item=furnicraft:camera_monitor,location=slot.weapon.mainhand},r=8] as @e[type=furnicraft:security_camera,tag=!linked,r=1] run tag @s add linked`)
                    chairEntity.runCommand(`execute as @a[hasitem={item=furnicraft:camera_monitor,location=slot.weapon.mainhand},r=8] as @e[type=furnicraft:security_camera,tag=linked,r=1] run msg @p §f`)
                    chairEntity.runCommand(`execute unless entity @e[type=furnicraft:security_camera,tag=linked,r=1] run function security/limit`)
                    break;
                case 'east':
                    chairEntity.runCommand(`execute as @s unless entity @e[type=furnicraft:security_camera,r=1] unless entity @e[name=camera1,r=64] run summon furnicraft:security_camera ~-0.2 ~0.2 ~ facing ~10 ~ ~ spawn_adult camera1`)
                    chairEntity.runCommand(`execute as @s unless entity @e[type=furnicraft:security_camera,r=1] unless entity @e[name=camera2,r=64] run summon furnicraft:security_camera ~-0.2 ~0.2 ~ facing ~10 ~ ~ spawn_adult camera2`)
                    chairEntity.runCommand(`execute as @s unless entity @e[type=furnicraft:security_camera,r=1] unless entity @e[name=camera3,r=64] run summon furnicraft:security_camera ~-0.2 ~0.2 ~ facing ~10 ~ ~ spawn_adult camera3`)
                    chairEntity.runCommand(`execute as @s unless entity @e[type=furnicraft:security_camera,r=1] unless entity @e[name=camera4,r=64] run summon furnicraft:security_camera ~-0.2 ~0.2 ~ facing ~10 ~ ~ spawn_adult camera4`)
                    chairEntity.runCommand(`execute as @s unless entity @e[type=furnicraft:security_camera,r=1] unless entity @e[name=camera5,r=64] run summon furnicraft:security_camera ~-0.2 ~0.2 ~ facing ~10 ~ ~ spawn_adult camera5`)
                    chairEntity.runCommand(`execute as @s unless entity @e[type=furnicraft:security_camera,r=1] unless entity @e[name=camera6,r=64] run summon furnicraft:security_camera ~-0.2 ~0.2 ~ facing ~10 ~ ~ spawn_adult camera6`)
                    chairEntity.runCommand(`execute as @s unless entity @e[type=furnicraft:security_camera,r=1] unless entity @e[name=camera7,r=64] run summon furnicraft:security_camera ~-0.2 ~0.2 ~ facing ~10 ~ ~ spawn_adult camera7`)
                    chairEntity.runCommand(`execute as @s unless entity @e[type=furnicraft:security_camera,r=1] unless entity @e[name=camera8,r=64] run summon furnicraft:security_camera ~-0.2 ~0.2 ~ facing ~10 ~ ~ spawn_adult camera8`)
                    chairEntity.runCommand(`execute as @s unless entity @e[type=furnicraft:security_camera,r=1] unless entity @e[name=camera9,r=64] run summon furnicraft:security_camera ~-0.2 ~0.2 ~ facing ~10 ~ ~ spawn_adult camera9`)
                    chairEntity.runCommand(`execute as @s unless entity @e[type=furnicraft:security_camera,r=1] unless entity @e[name=camera10,r=64] run summon furnicraft:security_camera ~-0.2 ~0.2 ~ facing ~10 ~ ~ spawn_adult camera10`)
                    chairEntity.runCommand(`execute as @a[hasitem={item=furnicraft:camera_monitor,location=slot.weapon.mainhand},r=8] as @e[type=furnicraft:security_camera,tag=linked,r=1] run function security/link_activate`)
                    chairEntity.runCommand(`execute as @a[hasitem={item=furnicraft:camera_monitor,location=slot.weapon.mainhand},r=8] as @e[type=furnicraft:security_camera,tag=!linked,r=1] run function security/link`)
                    chairEntity.runCommand(`execute as @a[hasitem={item=furnicraft:camera_monitor,location=slot.weapon.mainhand},r=8] as @e[type=furnicraft:security_camera,tag=!linked,r=1] run tag @s add linked`)
                    chairEntity.runCommand(`execute as @a[hasitem={item=furnicraft:camera_monitor,location=slot.weapon.mainhand},r=8] as @e[type=furnicraft:security_camera,tag=linked,r=1] run msg @p §f`)
                    chairEntity.runCommand(`execute unless entity @e[type=furnicraft:security_camera,tag=linked,r=1] run function security/limit`)
                    break;
                case 'west':
                    chairEntity.runCommand(`execute as @s unless entity @e[type=furnicraft:security_camera,r=1] unless entity @e[name=camera1,r=64] run summon furnicraft:security_camera ~0.2 ~0.2 ~ facing ~-10 ~ ~ spawn_adult camera1`)
                    chairEntity.runCommand(`execute as @s unless entity @e[type=furnicraft:security_camera,r=1] unless entity @e[name=camera2,r=64] run summon furnicraft:security_camera ~0.2 ~0.2 ~ facing ~-10 ~ ~ spawn_adult camera2`)
                    chairEntity.runCommand(`execute as @s unless entity @e[type=furnicraft:security_camera,r=1] unless entity @e[name=camera3,r=64] run summon furnicraft:security_camera ~0.2 ~0.2 ~ facing ~-10 ~ ~ spawn_adult camera3`)
                    chairEntity.runCommand(`execute as @s unless entity @e[type=furnicraft:security_camera,r=1] unless entity @e[name=camera4,r=64] run summon furnicraft:security_camera ~0.2 ~0.2 ~ facing ~-10 ~ ~ spawn_adult camera4`)
                    chairEntity.runCommand(`execute as @s unless entity @e[type=furnicraft:security_camera,r=1] unless entity @e[name=camera5,r=64] run summon furnicraft:security_camera ~0.2 ~0.2 ~ facing ~-10 ~ ~ spawn_adult camera5`)
                    chairEntity.runCommand(`execute as @s unless entity @e[type=furnicraft:security_camera,r=1] unless entity @e[name=camera6,r=64] run summon furnicraft:security_camera ~0.2 ~0.2 ~ facing ~-10 ~ ~ spawn_adult camera6`)
                    chairEntity.runCommand(`execute as @s unless entity @e[type=furnicraft:security_camera,r=1] unless entity @e[name=camera7,r=64] run summon furnicraft:security_camera ~0.2 ~0.2 ~ facing ~-10 ~ ~ spawn_adult camera7`)
                    chairEntity.runCommand(`execute as @s unless entity @e[type=furnicraft:security_camera,r=1] unless entity @e[name=camera8,r=64] run summon furnicraft:security_camera ~0.2 ~0.2 ~ facing ~-10 ~ ~ spawn_adult camera8`)
                    chairEntity.runCommand(`execute as @s unless entity @e[type=furnicraft:security_camera,r=1] unless entity @e[name=camera9,r=64] run summon furnicraft:security_camera ~0.2 ~0.2 ~ facing ~-10 ~ ~ spawn_adult camera9`)
                    chairEntity.runCommand(`execute as @s unless entity @e[type=furnicraft:security_camera,r=1] unless entity @e[name=camera10,r=64] run summon furnicraft:security_camera ~0.2 ~0.2 ~ facing ~-10 ~ ~ spawn_adult camera10`)
                    chairEntity.runCommand(`execute as @a[hasitem={item=furnicraft:camera_monitor,location=slot.weapon.mainhand},r=8] as @e[type=furnicraft:security_camera,tag=linked,r=1] run function security/link_activate`)
                    chairEntity.runCommand(`execute as @a[hasitem={item=furnicraft:camera_monitor,location=slot.weapon.mainhand},r=8] as @e[type=furnicraft:security_camera,tag=!linked,r=1] run function security/link`)
                    chairEntity.runCommand(`execute as @a[hasitem={item=furnicraft:camera_monitor,location=slot.weapon.mainhand},r=8] as @e[type=furnicraft:security_camera,tag=!linked,r=1] run tag @s add linked`)
                    chairEntity.runCommand(`execute as @a[hasitem={item=furnicraft:camera_monitor,location=slot.weapon.mainhand},r=8] as @e[type=furnicraft:security_camera,tag=linked,r=1] run msg @p §f`)
                    chairEntity.runCommand(`execute unless entity @e[type=furnicraft:security_camera,tag=linked,r=1] run function security/limit`)
                    break;
            }

        },
    });
});
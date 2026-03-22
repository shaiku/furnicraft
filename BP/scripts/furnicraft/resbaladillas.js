import { world, GameMode, BlockPermutation } from "@minecraft/server";

world.beforeEvents.worldInitialize.subscribe((initEvent) => {
    initEvent.blockComponentRegistry.registerCustomComponent("furnicraft:spawn_ride_slides", {
        onPlayerInteract: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();

            const chairEntity = dimension.spawnEntity("furnicraft:ejecutes",{ x: blockCenter.x, y: blockCenter.y - 0.2, z: blockCenter.z })

            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'north':
                    chairEntity.runCommand(`summon furnicraft:resbaladilla_entity ~ ~0.5 ~ facing ~ ~ ~10`)
					player.runCommand(`ride @s[tag=!paint] start_riding @e[type=furnicraft:resbaladilla_entity,c=1] teleport_rider`)
                    player.runCommand(`playanimation @s[tag=!paint] animation.resbaladilla_entity.north`)
                    player.runCommand(`execute positioned ~ ~ ~ at @e[type=furnicraft:resbaladilla_entity,r=10] run camera @s[tag=!paint] set minecraft:free pos ~3 ~4 ~3 facing @e[type=furnicraft:resbaladilla_entity,r=10]`)
                    break;
                case 'south':
                    chairEntity.runCommand(`summon furnicraft:resbaladilla_entity ~ ~0.5 ~ facing ~ ~ ~-10`)
					player.runCommand(`ride @s[tag=!paint] start_riding @e[type=furnicraft:resbaladilla_entity,c=1] teleport_rider`)
                    player.runCommand(`playanimation @s[tag=!paint] animation.resbaladilla_entity.south`)
                    player.runCommand(`execute positioned ~ ~ ~ at @e[type=furnicraft:resbaladilla_entity,r=10] run camera @s[tag=!paint] set minecraft:free pos ~-3 ~4 ~-3 facing @e[type=furnicraft:resbaladilla_entity,r=10]`)
                    break;
                case 'east':
                    chairEntity.runCommand(`summon furnicraft:resbaladilla_entity ~ ~0.5 ~ facing ~-10 ~ ~`)
					player.runCommand(`ride @s[tag=!paint] start_riding @e[type=furnicraft:resbaladilla_entity,c=1] teleport_rider`)
                    player.runCommand(`playanimation @s[tag=!paint] animation.resbaladilla_entity.east`)
                    player.runCommand(`execute positioned ~ ~ ~ at @e[type=furnicraft:resbaladilla_entity,r=10] run camera @s[tag=!paint] set minecraft:free pos ~-4~4~3 facing @e[type=furnicraft:resbaladilla_entity,r=10]`)
                    break;
                case 'west':
                    chairEntity.runCommand(`summon furnicraft:resbaladilla_entity ~ ~0.5 ~ facing ~10 ~ ~`)
					player.runCommand(`ride @s[tag=!paint] start_riding @e[type=furnicraft:resbaladilla_entity,c=1] teleport_rider`)
                    player.runCommand(`playanimation @s[tag=!paint] animation.resbaladilla_entity.west`)
                    player.runCommand(`execute positioned ~ ~ ~ at @e[type=furnicraft:resbaladilla_entity,r=10] run camera @s[tag=!paint] set minecraft:free pos ~4~4~-3 facing @e[type=furnicraft:resbaladilla_entity,r=10]`)
                    break;
            }
            player.runCommand(`ride @s[tag=!paint] start_riding @e[type=furnicraft:resbaladilla_entity,c=1] teleport_rider`)

        },
    });
});

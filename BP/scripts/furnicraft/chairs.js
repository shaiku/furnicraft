import { EquipmentSlot, ItemStack, world, GameMode, BlockPermutation } from "@minecraft/server";

world.beforeEvents.worldInitialize.subscribe((initEvent) => {
    initEvent.blockComponentRegistry.registerCustomComponent("furnicraft:spawn_ride", {
        onPlayerInteract: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();
			
            const chairEntity = dimension.spawnEntity("furnicraft:ejecutes",{ x: blockCenter.x, y: blockCenter.y - 0.2, z: blockCenter.z })

            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'north':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:sit_middle_entity,r=0.5] run summon furnicraft:sit_middle_entity ~ ~ ~ facing ~ ~ ~-10`)
                    break;
                case 'south':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:sit_middle_entity,r=0.5] run summon furnicraft:sit_middle_entity ~ ~ ~ facing ~ ~ ~10`)
                    break;
                case 'east':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:sit_middle_entity,r=0.5] run summon furnicraft:sit_middle_entity ~ ~ ~ facing ~10 ~ ~`)
                    break;
                case 'west':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:sit_middle_entity,r=0.5] run summon furnicraft:sit_middle_entity ~ ~ ~ facing ~-10 ~ ~`)
                    break;
            }

            player.runCommand(`ride @s[tag=!paint] start_riding @e[type=furnicraft:sit_middle_entity,c=1] teleport_rider`)

        },
    });
});

world.beforeEvents.worldInitialize.subscribe((initEvent) => {
    initEvent.blockComponentRegistry.registerCustomComponent("furnicraft:spawn_ride_down", {
        onPlayerInteract: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();

            const chairEntity = dimension.spawnEntity("furnicraft:ejecutes",{ x: blockCenter.x, y: blockCenter.y - 0.2, z: blockCenter.z })

            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'north':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:sit_down_entity,r=0.5] run summon furnicraft:sit_down_entity ~ ~ ~ facing ~ ~ ~-10`)
                    break;
                case 'south':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:sit_down_entity,r=0.5] run summon furnicraft:sit_down_entity ~ ~ ~ facing ~ ~ ~10`)
                    break;
                case 'east':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:sit_down_entity,r=0.5] run summon furnicraft:sit_down_entity ~ ~ ~ facing ~10 ~ ~`)
                    break;
                case 'west':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:sit_down_entity,r=0.5] run summon furnicraft:sit_down_entity ~ ~ ~ facing ~-10 ~ ~`)
                    break;
            }

            player.runCommand(`ride @s[tag=!paint] start_riding @e[type=furnicraft:sit_down_entity,c=1] teleport_rider`)

        },
    });
});

world.beforeEvents.worldInitialize.subscribe((initEvent) => {
    initEvent.blockComponentRegistry.registerCustomComponent("furnicraft:spawn_ride_up", {
        onPlayerInteract: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();

            const chairEntity = dimension.spawnEntity("furnicraft:ejecutes",{ x: blockCenter.x, y: blockCenter.y - 0.2, z: blockCenter.z })

            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'north':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:sit_up_entity,r=0.5] run summon furnicraft:sit_up_entity ~ ~ ~ facing ~ ~ ~-10`)
                    break;
                case 'south':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:sit_up_entity,r=0.5] run summon furnicraft:sit_up_entity ~ ~ ~ facing ~ ~ ~10`)
                    break;
                case 'east':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:sit_up_entity,r=0.5] run summon furnicraft:sit_up_entity ~ ~ ~ facing ~10 ~ ~`)
                    break;
                case 'west':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:sit_up_entity,r=0.5] run summon furnicraft:sit_up_entity ~ ~ ~ facing ~-10 ~ ~`)
                    break;
            }

            player.runCommand(`ride @s[tag=!paint] start_riding @e[type=furnicraft:sit_up_entity,c=1] teleport_rider`)

        },
    });
});

world.beforeEvents.worldInitialize.subscribe((initEvent) => {
    initEvent.blockComponentRegistry.registerCustomComponent("furnicraft:spawn_ride_poltrona", {
        onPlayerInteract: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();

            const chairEntity = dimension.spawnEntity("furnicraft:ejecutes",{ x: blockCenter.x, y: blockCenter.y - 0.2, z: blockCenter.z })

            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'north':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:sit_up_entity,r=0.5] run summon furnicraft:sit_up_entity ~ ~ ~ facing ~ ~ ~-10`)
                    break;
                case 'south':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:sit_up_entity,r=0.5] run summon furnicraft:sit_up_entity ~ ~ ~ facing ~ ~ ~10`)
                    break;
                case 'east':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:sit_up_entity,r=0.5] run summon furnicraft:sit_up_entity ~ ~ ~ facing ~10 ~ ~`)
                    break;
                case 'west':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:sit_up_entity,r=0.5] run summon furnicraft:sit_up_entity ~ ~ ~ facing ~-10 ~ ~`)
                    break;
            }

            player.runCommand(`ride @s[tag=!paint] start_riding @e[type=furnicraft:sit_up_entity,c=1] teleport_rider`)

        },
    });
});

world.beforeEvents.worldInitialize.subscribe((initEvent) => {
    initEvent.blockComponentRegistry.registerCustomComponent("furnicraft:spawn_ride_park", {
        onPlayerInteract: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();

            const chairEntity = dimension.spawnEntity("furnicraft:ejecutes",{ x: blockCenter.x, y: blockCenter.y - 0.2, z: blockCenter.z })

            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'north':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:sit_park_entity,r=1] run summon furnicraft:sit_park_entity ~ ~ ~ facing ~ ~ ~-10`)
                    break;
                case 'south':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:sit_park_entity,r=1] run summon furnicraft:sit_park_entity ~ ~ ~ facing ~ ~ ~10`)
                    break;
                case 'east':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:sit_park_entity,r=1] run summon furnicraft:sit_park_entity ~ ~ ~ facing ~10 ~ ~`)
                    break;
                case 'west':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:sit_park_entity,r=1] run summon furnicraft:sit_park_entity ~ ~ ~ facing ~-10 ~ ~`)
                    break;
            }

            player.runCommand(`ride @s[tag=!paint] start_riding @e[type=furnicraft:sit_park_entity,c=1] teleport_rider`)

        },
    });
});

world.beforeEvents.worldInitialize.subscribe((initEvent) => {
    initEvent.blockComponentRegistry.registerCustomComponent("furnicraft:spawn_ride_picnic", {
        onPlayerInteract: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();

            const chairEntity = dimension.spawnEntity("furnicraft:ejecutes",{ x: blockCenter.x, y: blockCenter.y - 0.2, z: blockCenter.z })

            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'north':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:sit_picnic_entity,r=1] run summon furnicraft:sit_picnic_entity ~ ~ ~ facing ~ ~ ~-10`)
                    break;
                case 'south':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:sit_picnic_entity,r=1] run summon furnicraft:sit_picnic_entity ~ ~ ~ facing ~ ~ ~10`)
                    break;
                case 'east':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:sit_picnic_entity,r=1] run summon furnicraft:sit_picnic_entity ~ ~ ~ facing ~10 ~ ~`)
                    break;
                case 'west':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:sit_picnic_entity,r=1] run summon furnicraft:sit_picnic_entity ~ ~ ~ facing ~-10 ~ ~`)
                    break;
            }

            player.runCommand(`ride @s[tag=!paint] start_riding @e[type=furnicraft:sit_picnic_entity,c=1] teleport_rider`)

        },
    });
});

world.beforeEvents.worldInitialize.subscribe((initEvent) => {
    initEvent.blockComponentRegistry.registerCustomComponent("furnicraft:spawn_ride_wc", {
        onPlayerInteract: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();

            const chairEntity = dimension.spawnEntity("furnicraft:ejecutes",{ x: blockCenter.x, y: blockCenter.y - 0.2, z: blockCenter.z })

            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'north':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:sit_middle_entity,r=1] run summon furnicraft:sit_middle_entity ~ ~-0.9 ~ facing ~ ~ ~-10`)
                    break;
                case 'south':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:sit_middle_entity,r=1] run summon furnicraft:sit_middle_entity ~ ~-0.9 ~ facing ~ ~ ~10`)
                    break;
                case 'east':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:sit_middle_entity,r=1] run summon furnicraft:sit_middle_entity ~ ~-0.9 ~ facing ~10 ~ ~`)
                    break;
                case 'west':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:sit_middle_entity,r=1] run summon furnicraft:sit_middle_entity ~ ~-0.9 ~ facing ~-10 ~ ~`)
                    break;
            }

            player.runCommand(`ride @s[tag=!paint] start_riding @e[type=furnicraft:sit_middle_entity,c=1] teleport_rider`)
            chairEntity.runCommand(`execute if entity @a[r=0.5] run playsound mob.pedo.spawn @a[r=10] ~ ~1 ~ 1`)

        },
    });
});

world.beforeEvents.worldInitialize.subscribe((initEvent) => {
    initEvent.blockComponentRegistry.registerCustomComponent("furnicraft:bathtub_ride", {
        onPlayerInteract: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();

            const chairEntity = dimension.spawnEntity("furnicraft:ejecutes",{ x: blockCenter.x, y: blockCenter.y - 0.2, z: blockCenter.z })

            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'north':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:sit_bathtub_entity,r=1] run summon furnicraft:sit_bathtub_entity ~ ~ ~ facing ~ ~ ~-10`)
                    break;
                case 'south':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:sit_bathtub_entity,r=1] run summon furnicraft:sit_bathtub_entity ~ ~ ~ facing ~ ~ ~10`)
                    break;
                case 'east':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:sit_bathtub_entity,r=1] run summon furnicraft:sit_bathtub_entity ~ ~ ~ facing ~10 ~ ~`)
                    break;
                case 'west':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:sit_bathtub_entity,r=1] run summon furnicraft:sit_bathtub_entity ~ ~ ~ facing ~-10 ~ ~`)
                    break;
            }

            player.runCommand(`ride @s[tag=!paint] start_riding @e[type=furnicraft:sit_bathtub_entity,c=1] teleport_rider`)

        },
    });
});
   
   world.beforeEvents.worldInitialize.subscribe((initEvent) => {
       initEvent.blockComponentRegistry.registerCustomComponent("furnicraft:litter_box_ride", {
           onPlayerInteract: e => {
               const { player, block, dimension } = e;
               const blockCenter = block.center();
   
               const chairEntity = dimension.spawnEntity("furnicraft:ejecutes",{ x: blockCenter.x, y: blockCenter.y - 0.2, z: blockCenter.z })
   
               const faceLocation = block.permutation.getState("minecraft:cardinal_direction");
   
               switch(faceLocation){
                   case 'north':
                       chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:sit_litterbox_entity,r=1] run summon furnicraft:sit_litterbox_entity ~ ~ ~ facing ~ ~ ~-10`)
                       break;
                   case 'south':
                       chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:sit_litterbox_entity,r=1] run summon furnicraft:sit_litterbox_entity ~ ~ ~ facing ~ ~ ~10`)
                       break;
                   case 'east':
                       chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:sit_litterbox_entity,r=1] run summon furnicraft:sit_litterbox_entity ~ ~ ~ facing ~10 ~ ~`)
                       break;
                   case 'west':
                       chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:sit_litterbox_entity,r=1] run summon furnicraft:sit_litterbox_entity ~ ~ ~ facing ~-10 ~ ~`)
                       break;
               }
   
               player.runCommand(`ride @s[tag=!paint] start_riding @e[type=furnicraft:sit_litterbox_entity,c=1] teleport_rider`)
   
           },
       });
   });
   
   world.beforeEvents.worldInitialize.subscribe((initEvent) => {
       initEvent.blockComponentRegistry.registerCustomComponent("furnicraft:spawn_ride_seesaw", {
           onPlayerInteract: e => {
               const { player, block, dimension } = e;
               const blockCenter = block.center();
   
               const chairEntity = dimension.spawnEntity("furnicraft:ejecutes",{ x: blockCenter.x, y: blockCenter.y - 0.2, z: blockCenter.z })
   
               const faceLocation = block.permutation.getState("minecraft:cardinal_direction");
   
               switch(faceLocation){
                   case 'north':
                       chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:sit_seesaw_entity,r=1] run summon furnicraft:sit_seesaw_entity ~ ~ ~ facing ~ ~ ~-10`)
                       break;
                   case 'south':
                       chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:sit_seesaw_entity,r=1] run summon furnicraft:sit_seesaw_entity ~ ~ ~ facing ~ ~ ~10`)
                       break;
                   case 'east':
                       chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:sit_seesaw_entity,r=1] run summon furnicraft:sit_seesaw_entity ~ ~ ~ facing ~10 ~ ~`)
                       break;
                   case 'west':
                       chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:sit_seesaw_entity,r=1] run summon furnicraft:sit_seesaw_entity ~ ~ ~ facing ~-10 ~ ~`)
                       break;
               }
   
               player.runCommand(`ride @s[tag=!paint] start_riding @e[type=furnicraft:sit_seesaw_entity,c=1] teleport_rider`)
   
           },
       });
   });
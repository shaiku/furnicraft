import { world } from "@minecraft/server";

world.beforeEvents.worldInitialize.subscribe((initEvent) => {
    initEvent.blockComponentRegistry.registerCustomComponent("furnicraft:chests", {
        onPlayerInteract: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();

            const chairEntity = dimension.spawnEntity("furnicraft:ejecutes",{ x: blockCenter.x, y: blockCenter.y - 0.2, z: blockCenter.z })

            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'north':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:chest,r=1] run summon furnicraft:chest ~ ~0.5 ~ 180`)
                    break;
                case 'south':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:chest,r=1] run summon furnicraft:chest ~ ~0.5 ~ 0`)
                    break;
                case 'east':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:chest,r=1] run summon furnicraft:chest ~ ~0.5 ~ -90`)
                    break;
                case 'west':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:chest,r=1] run summon furnicraft:chest ~ ~0.5 ~ 90`)
                    break;
            }

        },
    });
});

world.beforeEvents.worldInitialize.subscribe((initEvent) => {
    initEvent.blockComponentRegistry.registerCustomComponent("furnicraft:lockers_chests", {
        onPlayerInteract: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();

            const chairEntity = dimension.spawnEntity("furnicraft:ejecutes",{ x: blockCenter.x, y: blockCenter.y - 0.2, z: blockCenter.z })

            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'north':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:inventory_chest,r=1] run summon furnicraft:inventory_chest ~ ~0.5 ~ 180 ~ furnicraft:lockers §l§o§c§k§e§r`)
                    break;
                case 'south':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:inventory_chest,r=1] run summon furnicraft:inventory_chest ~ ~0.5 ~ 0 ~ furnicraft:lockers §l§o§c§k§e§r`)
                    break;
                case 'east':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:inventory_chest,r=1] run summon furnicraft:inventory_chest ~ ~0.5 ~ -90 ~ furnicraft:lockers §l§o§c§k§e§r`)
                    break;
                case 'west':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:inventory_chest,r=1] run summon furnicraft:inventory_chest ~ ~0.5 ~ 90 ~ furnicraft:lockers §l§o§c§k§e§r`)
                    break;
            }

        },
    });
});

world.beforeEvents.worldInitialize.subscribe((initEvent) => {
    initEvent.blockComponentRegistry.registerCustomComponent("furnicraft:chests_gifts", {
        onPlayerInteract: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();

            const chairEntity = dimension.spawnEntity("furnicraft:ejecutes",{ x: blockCenter.x, y: blockCenter.y - 0.2, z: blockCenter.z })

            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'north':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:inventory_chest,r=1] run summon furnicraft:inventory_chest ~ ~-0.4 ~ 180 ~ furnicraft:gifts §g§i§f§t§s`)
                    break;
                case 'south':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:inventory_chest,r=1] run summon furnicraft:inventory_chest ~ ~-0.4 ~ 0 ~ furnicraft:gifts §g§i§f§t§s`)
                    break;
                case 'east':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:inventory_chest,r=1] run summon furnicraft:inventory_chest ~ ~-0.4 ~ -90 ~ furnicraft:gifts §g§i§f§t§s`)
                    break;
                case 'west':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:inventory_chest,r=1] run summon furnicraft:inventory_chest ~ ~-0.4 ~ 90 ~ furnicraft:gifts §g§i§f§t§s`)
                    break;
            }

        },
    });
});

world.beforeEvents.worldInitialize.subscribe((initEvent) => {
    initEvent.blockComponentRegistry.registerCustomComponent("furnicraft:cabinet1_chest", {
        onPlayerInteract: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();

            const chairEntity = dimension.spawnEntity("furnicraft:ejecutes",{ x: blockCenter.x, y: blockCenter.y - 0.2, z: blockCenter.z })

            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'south':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:inventory_chest,r=1] run summon furnicraft:inventory_chest ~ ~ ~-0.4 0 ~ furnicraft:cabinet §c§a§b§i§n§e§t§1`)
                    break;
                case 'north':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:inventory_chest,r=1] run summon furnicraft:inventory_chest ~ ~ ~0.4 180 ~ furnicraft:cabinet §c§a§b§i§n§e§t§1`)
                    break;
                case 'west':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:inventory_chest,r=1] run summon furnicraft:inventory_chest ~0.4 ~ ~ 90 ~ furnicraft:cabinet §c§a§b§i§n§e§t§1`)
                    break;
                case 'east':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:inventory_chest,r=1] run summon furnicraft:inventory_chest ~-0.4 ~ ~ -90 ~ furnicraft:cabinet §c§a§b§i§n§e§t§1`)
                    break;
            }

        },
    });
});

world.beforeEvents.worldInitialize.subscribe((initEvent) => {
    initEvent.blockComponentRegistry.registerCustomComponent("furnicraft:cabinet2_chest", {
        onPlayerInteract: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();

            const chairEntity = dimension.spawnEntity("furnicraft:ejecutes",{ x: blockCenter.x, y: blockCenter.y - 0.2, z: blockCenter.z })

            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'south':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:inventory_chest,r=1] run summon furnicraft:inventory_chest ~ ~ ~-0.4 0 ~ furnicraft:cabinet §c§a§b§i§n§e§t§2`)
                    break;
                case 'north':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:inventory_chest,r=1] run summon furnicraft:inventory_chest ~ ~ ~0.4 180 ~ furnicraft:cabinet §c§a§b§i§n§e§t§2`)
                    break;
                case 'west':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:inventory_chest,r=1] run summon furnicraft:inventory_chest ~0.4 ~ ~ 90 ~ furnicraft:cabinet §c§a§b§i§n§e§t§2`)
                    break;
                case 'east':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:inventory_chest,r=1] run summon furnicraft:inventory_chest ~-0.4 ~ ~ -90 ~ furnicraft:cabinet §c§a§b§i§n§e§t§2`)
                    break;
            }

        },
    });
});

world.beforeEvents.worldInitialize.subscribe((initEvent) => {
    initEvent.blockComponentRegistry.registerCustomComponent("furnicraft:cabinet3_chest", {
        onPlayerInteract: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();

            const chairEntity = dimension.spawnEntity("furnicraft:ejecutes",{ x: blockCenter.x, y: blockCenter.y - 0.2, z: blockCenter.z })

            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'south':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:inventory_chest,r=1] run summon furnicraft:inventory_chest ~ ~ ~-0.4 0 ~ furnicraft:cabinet §c§a§b§i§n§e§t§3`)
                    break;
                case 'north':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:inventory_chest,r=1] run summon furnicraft:inventory_chest ~ ~ ~0.4 180 ~ furnicraft:cabinet §c§a§b§i§n§e§t§3`)
                    break;
                case 'west':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:inventory_chest,r=1] run summon furnicraft:inventory_chest ~0.4 ~ ~ 90 ~ furnicraft:cabinet §c§a§b§i§n§e§t§3`)
                    break;
                case 'east':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:inventory_chest,r=1] run summon furnicraft:inventory_chest ~-0.4 ~ ~ -90 ~ furnicraft:cabinet §c§a§b§i§n§e§t§3`)
                    break;
            }

        },
    });
});

world.beforeEvents.worldInitialize.subscribe((initEvent) => {
    initEvent.blockComponentRegistry.registerCustomComponent("furnicraft:trash1_chests", {
        onPlayerInteract: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();

            const chairEntity = dimension.spawnEntity("furnicraft:ejecutes",{ x: blockCenter.x, y: blockCenter.y - 0.2, z: blockCenter.z })

            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'north':
                    chairEntity.runCommand(`summon furnicraft:inventory_chest ~~0.25~ 0 ~ furnicraft:trash §t§r§a§s§h§1`)
                    break;
                case 'south':
                    chairEntity.runCommand(`summon furnicraft:inventory_chest ~~0.25~ 180 ~ furnicraft:trash §t§r§a§s§h§1`)
                    break;
                case 'east':
                    chairEntity.runCommand(`summon furnicraft:inventory_chest ~~0.25~ 90 ~ furnicraft:trash §t§r§a§s§h§1`)
                    break;
                case 'west':
                    chairEntity.runCommand(`summon furnicraft:inventory_chest ~~0.25~ -90 ~ furnicraft:trash §t§r§a§s§h§1`)
                    break;
            }

        },
    });
});

world.beforeEvents.worldInitialize.subscribe((initEvent) => {
    initEvent.blockComponentRegistry.registerCustomComponent("furnicraft:trash2_chests", {
        onPlayerInteract: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();

            const chairEntity = dimension.spawnEntity("furnicraft:ejecutes",{ x: blockCenter.x, y: blockCenter.y - 0.2, z: blockCenter.z })

            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'north':
                    chairEntity.runCommand(`summon furnicraft:inventory_chest ~~0.25~ 0 ~ furnicraft:trash §t§r§a§s§h§2`)
                    break;
                case 'south':
                    chairEntity.runCommand(`summon furnicraft:inventory_chest ~~0.25~ 180 ~ furnicraft:trash §t§r§a§s§h§2`)
                    break;
                case 'east':
                    chairEntity.runCommand(`summon furnicraft:inventory_chest ~~0.25~ 90 ~ furnicraft:trash §t§r§a§s§h§2`)
                    break;
                case 'west':
                    chairEntity.runCommand(`summon furnicraft:inventory_chest ~~0.25~ -90 ~ furnicraft:trash §t§r§a§s§h§2`)
                    break;
            }

        },
    });
});

world.beforeEvents.worldInitialize.subscribe((initEvent) => {
    initEvent.blockComponentRegistry.registerCustomComponent("furnicraft:stove_open", {
        onPlayerInteract: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();

            const chairEntity = dimension.spawnEntity("furnicraft:ejecutes",{ x: blockCenter.x, y: blockCenter.y - 0.2, z: blockCenter.z })

            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'north':
                    chairEntity.runCommand(`summon furnicraft:estufa_trade ~~0.5~ 180`)
                    break;
                case 'south':
                    chairEntity.runCommand(`summon furnicraft:estufa_trade ~~0.5~ 0`)
                    break;
                case 'east':
                    chairEntity.runCommand(`summon furnicraft:estufa_trade ~~0.5~ -90`)
                    break;
                case 'west':
                    chairEntity.runCommand(`summon furnicraft:estufa_trade ~~0.5~ 90`)
                    break;
            }

        },
    });
});

world.beforeEvents.worldInitialize.subscribe((initEvent) => {
    initEvent.blockComponentRegistry.registerCustomComponent("furnicraft:microwave_open", {
        onPlayerInteract: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();

            const chairEntity = dimension.spawnEntity("furnicraft:ejecutes",{ x: blockCenter.x, y: blockCenter.y - 0.2, z: blockCenter.z })

            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'north':
                    chairEntity.runCommand(`summon furnicraft:microondas_trade ~~~ 180`)
                    break;
                case 'south':
                    chairEntity.runCommand(`summon furnicraft:microondas_trade ~~~ 0`)
                    break;
                case 'east':
                    chairEntity.runCommand(`summon furnicraft:microondas_trade ~~~ -90`)
                    break;
                case 'west':
                    chairEntity.runCommand(`summon furnicraft:microondas_trade ~~~ 90`)
                    break;
            }

        },
    });
});
world.beforeEvents.worldInitialize.subscribe((initEvent) => {
    initEvent.blockComponentRegistry.registerCustomComponent("furnicraft:kill_trade", {
        onPlayerInteract: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();

            const chairEntity = dimension.spawnEntity("furnicraft:ejecutes",{ x: blockCenter.x, y: blockCenter.y - 0.2, z: blockCenter.z })

            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'north':
                    chairEntity.runCommand(`kill @e[family=ftrade,r=1.5]`)
                    break;
                case 'south':
                    chairEntity.runCommand(`kill @e[family=ftrade,r=1.5]`)
                    break;
                case 'east':
                    chairEntity.runCommand(`kill @e[family=ftrade,r=1.5]`)
                    break;
                case 'west':
                    chairEntity.runCommand(`kill @e[family=ftrade,r=1.5]`)
                    break;
            }

        },
    });
});

world.beforeEvents.worldInitialize.subscribe((initEvent) => {
    initEvent.blockComponentRegistry.registerCustomComponent("furnicraft:kill", {
        onPlayerInteract: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();

            const chairEntity = dimension.spawnEntity("furnicraft:ejecutes",{ x: blockCenter.x, y: blockCenter.y - 0.2, z: blockCenter.z })

            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'north':
                    chairEntity.runCommand(`kill @e[family=trash,r=1.5]`)
                    chairEntity.runCommand(`kill @e[type=item,r=2]`)
                    break;
                case 'south':
                    chairEntity.runCommand(`kill @e[family=trash,r=1.5]`)
                    chairEntity.runCommand(`kill @e[type=item,r=2]`)
                    break;
                case 'east':
                    chairEntity.runCommand(`kill @e[family=trash,r=1.5]`)
                    chairEntity.runCommand(`kill @e[type=item,r=2]`)
                    break;
                case 'west':
                    chairEntity.runCommand(`kill @e[family=trash,r=1.5]`)
                    chairEntity.runCommand(`kill @e[type=item,r=2]`)
                    break;
            }

        },
    });
});

world.beforeEvents.worldInitialize.subscribe((initEvent) => {
    initEvent.blockComponentRegistry.registerCustomComponent("furnicraft:chests_cash_register", {
        onPlayerInteract: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();

            const chairEntity = dimension.spawnEntity("furnicraft:ejecutes",{ x: blockCenter.x, y: blockCenter.y - 0.0, z: blockCenter.z })

            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'north':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:inventory_chest,r=1] run summon furnicraft:inventory_chest ~ ~-0.5 ~ 180 ~ furnicraft:cash §c§a§s§h`)
                    break;
                case 'south':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:inventory_chest,r=1] run summon furnicraft:inventory_chest ~ ~-0.5 ~ 0 ~ furnicraft:cash §c§a§s§h`)
                    break;
                case 'east':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:inventory_chest,r=1] run summon furnicraft:inventory_chest ~ ~-0.5 ~ -90 ~ furnicraft:cash §c§a§s§h`)
                    break;
                case 'west':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:inventory_chest,r=1] run summon furnicraft:inventory_chest ~ ~-0.5 ~ 90 ~ furnicraft:cash §c§a§s§h`)
                    break;
            }

        },
    });
});

world.beforeEvents.worldInitialize.subscribe((initEvent) => {
    initEvent.blockComponentRegistry.registerCustomComponent("furnicraft:mailbox", {
        onPlayerInteract: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();

            const chairEntity = dimension.spawnEntity("furnicraft:ejecutes",{ x: blockCenter.x, y: blockCenter.y - 0.2, z: blockCenter.z })

            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'north':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:inventory_chest,r=1] run summon furnicraft:inventory_chest ~ ~0.9 ~-0.1 180 ~ furnicraft:mailbox §m§a§i§l`)
                    break;
                case 'south':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:inventory_chest,r=1] run summon furnicraft:inventory_chest ~ ~0.9 ~0.1 0 ~ furnicraft:mailbox §m§a§i§l`)
                    break;
                case 'east':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:inventory_chest,r=1] run summon furnicraft:inventory_chest ~0.1 ~0.9 ~ -90 ~ furnicraft:mailbox §m§a§i§l`)
                    break;
                case 'west':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:inventory_chest,r=1] run summon furnicraft:inventory_chest ~-0.1 ~0.9 ~ 90 ~ furnicraft:mailbox §m§a§i§l`)
                    break;
            }

        },
    });
});

world.beforeEvents.worldInitialize.subscribe((initEvent) => {
    initEvent.blockComponentRegistry.registerCustomComponent("furnicraft:fridge_chests", {
        onPlayerInteract: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();

            const chairEntity = dimension.spawnEntity("furnicraft:ejecutes",{ x: blockCenter.x, y: blockCenter.y - 0.2, z: blockCenter.z })

            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'north':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:inventory_chest,r=1] run summon furnicraft:inventory_chest ~ ~0.5 ~ 180 ~ furnicraft:fridge §f§r§i§d§g§e`)
                    break;
                case 'south':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:inventory_chest,r=1] run summon furnicraft:inventory_chest ~ ~0.5 ~ 0 ~ furnicraft:fridge §f§r§i§d§g§e`)
                    break;
                case 'east':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:inventory_chest,r=1] run summon furnicraft:inventory_chest ~ ~0.5 ~ -90 ~ furnicraft:fridge §f§r§i§d§g§e`)
                    break;
                case 'west':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:inventory_chest,r=1] run summon furnicraft:inventory_chest ~ ~0.5 ~ 90 ~ furnicraft:fridge §f§r§i§d§g§e`)
                    break;
            }

        },
    });
});

world.beforeEvents.worldInitialize.subscribe((initEvent) => {
    initEvent.blockComponentRegistry.registerCustomComponent("furnicraft:closets_chests", {
        onPlayerInteract: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();

            const chairEntity = dimension.spawnEntity("furnicraft:ejecutes",{ x: blockCenter.x, y: blockCenter.y - 0.2, z: blockCenter.z })

            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'north':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:inventory_chest,r=1] run summon furnicraft:inventory_chest ~ ~0.5 ~ 180 ~ furnicraft:closets §c§l§o§s§e§t`)
                    break;
                case 'south':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:inventory_chest,r=1] run summon furnicraft:inventory_chest ~ ~0.5 ~ 0 ~ furnicraft:closets §c§l§o§s§e§t`)
                    break;
                case 'east':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:inventory_chest,r=1] run summon furnicraft:inventory_chest ~ ~0.5 ~ -90 ~ furnicraft:closets §c§l§o§s§e§t`)
                    break;
                case 'west':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:inventory_chest,r=1] run summon furnicraft:inventory_chest ~ ~0.5 ~ 90 ~ furnicraft:closets §c§l§o§s§e§t`)
                    break;
            }

        },
    });
});

world.beforeEvents.worldInitialize.subscribe((initEvent) => {
    initEvent.blockComponentRegistry.registerCustomComponent("furnicraft:nightstand_chests", {
        onPlayerInteract: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();

            const chairEntity = dimension.spawnEntity("furnicraft:ejecutes",{ x: blockCenter.x, y: blockCenter.y - 0.2, z: blockCenter.z })

            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'north':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:inventory_chest,r=1] run summon furnicraft:inventory_chest ~ ~0.1 ~ 180 ~ furnicraft:nightstand §n§i§g§t§h`)
                    break;
                case 'south':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:inventory_chest,r=1] run summon furnicraft:inventory_chest ~ ~0.1 ~ 0 ~ furnicraft:nightstand §n§i§g§t§h`)
                    break;
                case 'east':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:inventory_chest,r=1] run summon furnicraft:inventory_chest ~ ~0.1 ~ -90 ~ furnicraft:nightstand §n§i§g§t§h`)
                    break;
                case 'west':
                    chairEntity.runCommand(`execute positioned ~ ~ ~ unless entity @e[type=furnicraft:inventory_chest,r=1] run summon furnicraft:inventory_chest ~ ~0.1 ~ 90 ~ furnicraft:nightstand §n§i§g§t§h`)
                    break;
            }

        },
    });
});
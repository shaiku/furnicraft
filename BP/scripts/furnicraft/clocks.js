import { world, GameMode, BlockPermutation } from "@minecraft/server";

world.beforeEvents.worldInitialize.subscribe(eventData => {
    eventData.blockComponentRegistry.registerCustomComponent("furnicraft:clock_1", {
        onTick: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();
            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'north':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",1))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
                case 'south':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",1))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
                case 'east':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",1))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
                case 'west':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",1))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
            }
        },
    });
});

world.beforeEvents.worldInitialize.subscribe(eventData => {
    eventData.blockComponentRegistry.registerCustomComponent("furnicraft:clock_2", {
        onTick: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();
            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'north':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",2))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
                case 'south':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",2))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
                case 'east':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",2))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
                case 'west':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",2))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
            }
        },
    });
});

world.beforeEvents.worldInitialize.subscribe(eventData => {
    eventData.blockComponentRegistry.registerCustomComponent("furnicraft:clock_3", {
        onTick: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();
            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'north':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",3))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
                case 'south':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",3))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
                case 'east':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",3))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
                case 'west':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",3))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
            }
        },
    });
});

world.beforeEvents.worldInitialize.subscribe(eventData => {
    eventData.blockComponentRegistry.registerCustomComponent("furnicraft:clock_4", {
        onTick: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();
            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'north':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",4))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
                case 'south':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",4))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
                case 'east':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",4))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
                case 'west':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",4))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
            }
        },
    });
});

world.beforeEvents.worldInitialize.subscribe(eventData => {
    eventData.blockComponentRegistry.registerCustomComponent("furnicraft:clock_5", {
        onTick: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();
            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'north':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",5))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
                case 'south':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",5))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
                case 'east':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",5))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
                case 'west':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",5))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
            }
        },
    });
});

world.beforeEvents.worldInitialize.subscribe(eventData => {
    eventData.blockComponentRegistry.registerCustomComponent("furnicraft:clock_6", {
        onTick: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();
            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'north':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",6))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
                case 'south':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",6))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
                case 'east':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",6))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
                case 'west':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",6))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
            }
        },
    });
});

world.beforeEvents.worldInitialize.subscribe(eventData => {
    eventData.blockComponentRegistry.registerCustomComponent("furnicraft:clock_7", {
        onTick: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();
            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'north':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",7))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
                case 'south':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",7))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
                case 'east':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",7))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
                case 'west':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",7))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
            }
        },
    });
});

world.beforeEvents.worldInitialize.subscribe(eventData => {
    eventData.blockComponentRegistry.registerCustomComponent("furnicraft:clock_8", {
        onTick: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();
            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'north':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",8))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
                case 'south':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",8))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
                case 'east':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",8))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
                case 'west':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",8))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
            }
        },
    });
});

world.beforeEvents.worldInitialize.subscribe(eventData => {
    eventData.blockComponentRegistry.registerCustomComponent("furnicraft:clock_9", {
        onTick: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();
            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'north':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",9))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
                case 'south':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",9))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
                case 'east':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",9))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
                case 'west':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",9))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
            }
        },
    });
});

world.beforeEvents.worldInitialize.subscribe(eventData => {
    eventData.blockComponentRegistry.registerCustomComponent("furnicraft:clock_10", {
        onTick: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();
            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'north':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",10))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
                case 'south':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",10))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
                case 'east':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",10))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
                case 'west':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",10))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
            }
        },
    });
});

world.beforeEvents.worldInitialize.subscribe(eventData => {
    eventData.blockComponentRegistry.registerCustomComponent("furnicraft:clock_11", {
        onTick: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();
            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'north':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",11))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
                case 'south':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",11))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
                case 'east':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",11))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
                case 'west':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",11))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
            }
        },
    });
});

world.beforeEvents.worldInitialize.subscribe(eventData => {
    eventData.blockComponentRegistry.registerCustomComponent("furnicraft:clock_12", {
        onTick: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();
            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'north':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",12))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
                case 'south':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",12))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
                case 'east':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",12))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
                case 'west':
                    block.setPermutation(block.permutation.withState("furnicraft:interact",12))
                    block.dimension.playSound("clock.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
            }
        },
    });
});

world.beforeEvents.worldInitialize.subscribe((initEvent) => {
    initEvent.blockComponentRegistry.registerCustomComponent("furnicraft:treadmill", {
        onPlayerInteract: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();

            const chairEntity = dimension.spawnEntity("furnicraft:ejecutes",{ x: blockCenter.x, y: blockCenter.y - 0.2, z: blockCenter.z })

            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'north':
                    chairEntity.runCommand(`execute as @a[r=1] if block ~~~ furnicraft:treadmill run tag @s add treadmill`)
                    chairEntity.runCommand(`execute as @a[tag=treadmill,r=1] if block ~~~ furnicraft:treadmill run playanimation @s animation.humanoid.dance_run animation.humanoid.dance_run`)
                    break;
                case 'south':
                    chairEntity.runCommand(`execute as @a[r=1] if block ~~~ furnicraft:treadmill run tag @s add treadmill`)
                    chairEntity.runCommand(`execute as @a[tag=treadmill,r=1] if block ~~~ furnicraft:treadmill run playanimation @s animation.humanoid.dance_run animation.humanoid.dance_run`)
                    break;
                case 'east':
                    chairEntity.runCommand(`execute as @a[r=1] if block ~~~ furnicraft:treadmill run tag @s add treadmill`)
                    chairEntity.runCommand(`execute as @a[tag=treadmill,r=1] if block ~~~ furnicraft:treadmill run playanimation @s animation.humanoid.dance_run animation.humanoid.dance_run`)
                    break;
                case 'west':
                    chairEntity.runCommand(`execute as @a[r=1] if block ~~~ furnicraft:treadmill run tag @s add treadmill`)
                    chairEntity.runCommand(`execute as @a[tag=treadmill,r=1] if block ~~~ furnicraft:treadmill run playanimation @s animation.humanoid.dance_run animation.humanoid.dance_run`)
                    break;
            }

        },
    });
});

//ticking 6,6
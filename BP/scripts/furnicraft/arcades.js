import { world } from "@minecraft/server";

world.beforeEvents.worldInitialize.subscribe((initEvent) => {
    initEvent.blockComponentRegistry.registerCustomComponent("furnicraft:arcade_sound", {
        onPlayerInteract: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();
            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");
            switch(faceLocation){
                case 'north':
					block.dimension.playSound("insertcoin.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
                case 'south':
					block.dimension.playSound("insertcoin.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
                case 'east':
					block.dimension.playSound("insertcoin.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
                case 'west':
					block.dimension.playSound("insertcoin.on",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    break;
            }

        },
    });
});
import { world, BlockPermutation } from "@minecraft/server";

world.beforeEvents.worldInitialize.subscribe((initEvent) => {
    initEvent.blockComponentRegistry.registerCustomComponent("furnicraft:fence", {
        onPlace: e => {
            const { player, block, previousBlock } = e;

            if ( block.north().hasTag("furnicraft_fence") ) {
                block.setPermutation(block.permutation.withState("furnicraft:north",true));
                block.north().setPermutation(block.north().permutation.withState("furnicraft:south",true));
            }
            if ( block.south().hasTag("furnicraft_fence") ) {
                block.setPermutation(block.permutation.withState("furnicraft:south",true));
                block.south().setPermutation(block.south().permutation.withState("furnicraft:north",true));
            }
            if ( block.west().hasTag("furnicraft_fence") ) {
                block.setPermutation(block.permutation.withState("furnicraft:west",true));
                block.west().setPermutation(block.west().permutation.withState("furnicraft:east",true));
            }
            if ( block.east().hasTag("furnicraft_fence") ) {
                block.setPermutation(block.permutation.withState("furnicraft:east",true));
                block.east().setPermutation(block.east().permutation.withState("furnicraft:west",true));
            }
        },
        onPlayerDestroy: e => {
            const { player, block, dimension } = e;
            if ( block.north().hasTag("furnicraft_fence") ) {
                block.north().setPermutation(block.north().permutation.withState("furnicraft:south",false));
            }
            if ( block.south().hasTag("furnicraft_fence") ) {
                block.south().setPermutation(block.south().permutation.withState("furnicraft:north",false));
            }
            if ( block.west().hasTag("furnicraft_fence") ) {
                block.west().setPermutation(block.west().permutation.withState("furnicraft:east",false));
            }
            if ( block.east().hasTag("furnicraft_fence") ) {
                block.east().setPermutation(block.east().permutation.withState("furnicraft:west",false));
            }
        },
    });
});


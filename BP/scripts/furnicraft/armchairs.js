import { world, BlockPermutation } from "@minecraft/server";

world.beforeEvents.worldInitialize.subscribe((initEvent) => {
    initEvent.blockComponentRegistry.registerCustomComponent("furnicraft:armchairs", {
        onPlace: e => {
            const { player, block, previousBlock } = e;

            if ( block.north().hasTag("armchair") ) {
                block.setPermutation(block.permutation.withState("furnicraft:north",true));
                block.north().setPermutation(block.north().permutation.withState("furnicraft:south",true));
            }
            if ( block.south().hasTag("armchair") ) {
                block.setPermutation(block.permutation.withState("furnicraft:south",true));
                block.south().setPermutation(block.south().permutation.withState("furnicraft:north",true));
            }
            if ( block.west().hasTag("armchair") ) {
                block.setPermutation(block.permutation.withState("furnicraft:west",true));
                block.west().setPermutation(block.west().permutation.withState("furnicraft:east",true));
            }
            if ( block.east().hasTag("armchair") ) {
                block.setPermutation(block.permutation.withState("furnicraft:east",true));
                block.east().setPermutation(block.east().permutation.withState("furnicraft:west",true));
            }
        },
        onPlayerDestroy: e => {
            const { player, block, dimension } = e;
            if ( block.north().hasTag("armchair") ) {
                block.north().setPermutation(block.north().permutation.withState("furnicraft:south",false));
            }
            if ( block.south().hasTag("armchair") ) {
                block.south().setPermutation(block.south().permutation.withState("furnicraft:north",false));
            }
            if ( block.west().hasTag("armchair") ) {
                block.west().setPermutation(block.west().permutation.withState("furnicraft:east",false));
            }
            if ( block.east().hasTag("armchair") ) {
                block.east().setPermutation(block.east().permutation.withState("furnicraft:west",false));
            }
        },
    });
});

world.beforeEvents.worldInitialize.subscribe((initEvent) => {
    initEvent.blockComponentRegistry.registerCustomComponent("furnicraft:armchairs_two", {
        onPlace: e => {
            const { player, block, previousBlock } = e;

            if ( block.north().hasTag("armchair_two") ) {
                block.setPermutation(block.permutation.withState("furnicraft:north",true));
                block.north().setPermutation(block.north().permutation.withState("furnicraft:south",true));
            }
            if ( block.south().hasTag("armchair_two") ) {
                block.setPermutation(block.permutation.withState("furnicraft:south",true));
                block.south().setPermutation(block.south().permutation.withState("furnicraft:north",true));
            }
            if ( block.west().hasTag("armchair_two") ) {
                block.setPermutation(block.permutation.withState("furnicraft:west",true));
                block.west().setPermutation(block.west().permutation.withState("furnicraft:east",true));
            }
            if ( block.east().hasTag("armchair_two") ) {
                block.setPermutation(block.permutation.withState("furnicraft:east",true));
                block.east().setPermutation(block.east().permutation.withState("furnicraft:west",true));
            }
        },
        onPlayerDestroy: e => {
            const { player, block, dimension } = e;
            if ( block.north().hasTag("armchair_two") ) {
                block.north().setPermutation(block.north().permutation.withState("furnicraft:south",false));
            }
            if ( block.south().hasTag("armchair_two") ) {
                block.south().setPermutation(block.south().permutation.withState("furnicraft:north",false));
            }
            if ( block.west().hasTag("armchair_two") ) {
                block.west().setPermutation(block.west().permutation.withState("furnicraft:east",false));
            }
            if ( block.east().hasTag("armchair_two") ) {
                block.east().setPermutation(block.east().permutation.withState("furnicraft:west",false));
            }
        },
    });
});

world.beforeEvents.worldInitialize.subscribe((initEvent) => {
    initEvent.blockComponentRegistry.registerCustomComponent("furnicraft:armchairs_three", {
        onPlace: e => {
            const { player, block, previousBlock } = e;

            if ( block.north().hasTag("armchair_three") ) {
                block.setPermutation(block.permutation.withState("furnicraft:north",true));
                block.north().setPermutation(block.north().permutation.withState("furnicraft:south",true));
            }
            if ( block.south().hasTag("armchair_three") ) {
                block.setPermutation(block.permutation.withState("furnicraft:south",true));
                block.south().setPermutation(block.south().permutation.withState("furnicraft:north",true));
            }
            if ( block.west().hasTag("armchair_three") ) {
                block.setPermutation(block.permutation.withState("furnicraft:west",true));
                block.west().setPermutation(block.west().permutation.withState("furnicraft:east",true));
            }
            if ( block.east().hasTag("armchair_three") ) {
                block.setPermutation(block.permutation.withState("furnicraft:east",true));
                block.east().setPermutation(block.east().permutation.withState("furnicraft:west",true));
            }
        },
        onPlayerDestroy: e => {
            const { player, block, dimension } = e;
            if ( block.north().hasTag("armchair_three") ) {
                block.north().setPermutation(block.north().permutation.withState("furnicraft:south",false));
            }
            if ( block.south().hasTag("armchair_three") ) {
                block.south().setPermutation(block.south().permutation.withState("furnicraft:north",false));
            }
            if ( block.west().hasTag("armchair_three") ) {
                block.west().setPermutation(block.west().permutation.withState("furnicraft:east",false));
            }
            if ( block.east().hasTag("armchair_three") ) {
                block.east().setPermutation(block.east().permutation.withState("furnicraft:west",false));
            }
        },
    });
});

world.beforeEvents.worldInitialize.subscribe((initEvent) => {
    initEvent.blockComponentRegistry.registerCustomComponent("furnicraft:tv_cabinet", {
        onPlace: e => {
            const { player, block, previousBlock } = e;

            if ( block.north().hasTag("tv_cabinet") ) {
                block.setPermutation(block.permutation.withState("furnicraft:north",true));
                block.north().setPermutation(block.north().permutation.withState("furnicraft:south",true));
            }
            if ( block.south().hasTag("tv_cabinet") ) {
                block.setPermutation(block.permutation.withState("furnicraft:south",true));
                block.south().setPermutation(block.south().permutation.withState("furnicraft:north",true));
            }
            if ( block.west().hasTag("tv_cabinet") ) {
                block.setPermutation(block.permutation.withState("furnicraft:west",true));
                block.west().setPermutation(block.west().permutation.withState("furnicraft:east",true));
            }
            if ( block.east().hasTag("tv_cabinet") ) {
                block.setPermutation(block.permutation.withState("furnicraft:east",true));
                block.east().setPermutation(block.east().permutation.withState("furnicraft:west",true));
            }
        },
        onPlayerDestroy: e => {
            const { player, block, dimension } = e;
            if ( block.north().hasTag("tv_cabinet") ) {
                block.north().setPermutation(block.north().permutation.withState("furnicraft:south",false));
            }
            if ( block.south().hasTag("tv_cabinet") ) {
                block.south().setPermutation(block.south().permutation.withState("furnicraft:north",false));
            }
            if ( block.west().hasTag("tv_cabinet") ) {
                block.west().setPermutation(block.west().permutation.withState("furnicraft:east",false));
            }
            if ( block.east().hasTag("tv_cabinet") ) {
                block.east().setPermutation(block.east().permutation.withState("furnicraft:west",false));
            }
        },
    });
});

world.beforeEvents.worldInitialize.subscribe((initEvent) => {
    initEvent.blockComponentRegistry.registerCustomComponent("furnicraft:benchm", {
        onPlace: e => {
            const { player, block, previousBlock } = e;

            if ( block.north().hasTag("benchm") ) {
                block.setPermutation(block.permutation.withState("furnicraft:north",true));
                block.north().setPermutation(block.north().permutation.withState("furnicraft:south",true));
            }
            if ( block.south().hasTag("benchm") ) {
                block.setPermutation(block.permutation.withState("furnicraft:south",true));
                block.south().setPermutation(block.south().permutation.withState("furnicraft:north",true));
            }
            if ( block.west().hasTag("benchm") ) {
                block.setPermutation(block.permutation.withState("furnicraft:west",true));
                block.west().setPermutation(block.west().permutation.withState("furnicraft:east",true));
            }
            if ( block.east().hasTag("benchm") ) {
                block.setPermutation(block.permutation.withState("furnicraft:east",true));
                block.east().setPermutation(block.east().permutation.withState("furnicraft:west",true));
            }
        },
        onPlayerDestroy: e => {
            const { player, block, dimension } = e;
            if ( block.north().hasTag("benchm") ) {
                block.north().setPermutation(block.north().permutation.withState("furnicraft:south",false));
            }
            if ( block.south().hasTag("benchm") ) {
                block.south().setPermutation(block.south().permutation.withState("furnicraft:north",false));
            }
            if ( block.west().hasTag("benchm") ) {
                block.west().setPermutation(block.west().permutation.withState("furnicraft:east",false));
            }
            if ( block.east().hasTag("benchm") ) {
                block.east().setPermutation(block.east().permutation.withState("furnicraft:west",false));
            }
        },
    });
});

world.beforeEvents.worldInitialize.subscribe((initEvent) => {
    initEvent.blockComponentRegistry.registerCustomComponent("furnicraft:monitor", {
        onPlace: e => {
            const { player, block, previousBlock } = e;

            if ( block.north().hasTag("monitor") ) {
                block.setPermutation(block.permutation.withState("furnicraft:north",true));
                block.north().setPermutation(block.north().permutation.withState("furnicraft:south",true));
            }
            if ( block.south().hasTag("monitor") ) {
                block.setPermutation(block.permutation.withState("furnicraft:south",true));
                block.south().setPermutation(block.south().permutation.withState("furnicraft:north",true));
            }
            if ( block.west().hasTag("monitor") ) {
                block.setPermutation(block.permutation.withState("furnicraft:west",true));
                block.west().setPermutation(block.west().permutation.withState("furnicraft:east",true));
            }
            if ( block.east().hasTag("monitor") ) {
                block.setPermutation(block.permutation.withState("furnicraft:east",true));
                block.east().setPermutation(block.east().permutation.withState("furnicraft:west",true));
            }
        },
        onPlayerDestroy: e => {
            const { player, block, dimension } = e;
            if ( block.north().hasTag("monitor") ) {
                block.north().setPermutation(block.north().permutation.withState("furnicraft:south",false));
            }
            if ( block.south().hasTag("monitor") ) {
                block.south().setPermutation(block.south().permutation.withState("furnicraft:north",false));
            }
            if ( block.west().hasTag("monitor") ) {
                block.west().setPermutation(block.west().permutation.withState("furnicraft:east",false));
            }
            if ( block.east().hasTag("monitor") ) {
                block.east().setPermutation(block.east().permutation.withState("furnicraft:west",false));
            }
        },
    });
});
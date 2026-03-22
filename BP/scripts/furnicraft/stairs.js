import { EquipmentSlot, ItemStack, world, GameMode, BlockPermutation } from "@minecraft/server";

world.beforeEvents.worldInitialize.subscribe(eventData => {
    eventData.blockComponentRegistry.registerCustomComponent("furnicraft:stairs_spiral", {
        onStepOn: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();
            const furniEntity = dimension.spawnEntity("furnicraft:ejecutes",{ x: blockCenter.x, y: blockCenter.y - 0.2, z: blockCenter.z })
            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'north':
                    furniEntity.runCommand(`fill ~-1 ~ ~ ~-1 ~ ~ furnicraft:stairs_zero replace air`)
                    furniEntity.runCommand(`fill ~-1 ~ ~ ~-1 ~ ~ furnicraft:stairs_zero replace water`)
                    furniEntity.runCommand(`fill ~ ~-1 ~ ~ ~-1 ~ furnicraft:stairs_zero["furnicraft:materials"="off"] replace furnicraft:stairs_zero["furnicraft:materials"="on"]`)
                    break;
                case 'south':
                    furniEntity.runCommand(`fill ~1 ~ ~ ~1 ~ ~ furnicraft:stairs_zero replace air`)
                    furniEntity.runCommand(`fill ~1 ~ ~ ~1 ~ ~ furnicraft:stairs_zero replace water`)
                    furniEntity.runCommand(`fill ~ ~-1 ~ ~ ~-1 ~ furnicraft:stairs_zero["furnicraft:materials"="off"] replace furnicraft:stairs_zero["furnicraft:materials"="on"]`)
                    break;
                case 'east':
                    furniEntity.runCommand(`fill ~ ~ ~-1 ~ ~ ~-1 furnicraft:stairs_zero replace air`)
                    furniEntity.runCommand(`fill ~ ~ ~-1 ~ ~ ~-1 furnicraft:stairs_zero replace water`)
                    furniEntity.runCommand(`fill ~ ~-1 ~ ~ ~-1 ~ furnicraft:stairs_zero["furnicraft:materials"="off"] replace furnicraft:stairs_zero["furnicraft:materials"="on"]`)
                    break;
                case 'west':
                    furniEntity.runCommand(`fill ~ ~ ~1 ~ ~ ~1 furnicraft:stairs_zero replace air`)
                    furniEntity.runCommand(`fill ~ ~ ~1 ~ ~ ~1 furnicraft:stairs_zero replace water`)
                    furniEntity.runCommand(`fill ~ ~-1 ~ ~ ~-1 ~ furnicraft:stairs_zero["furnicraft:materials"="off"] replace furnicraft:stairs_zero["furnicraft:materials"="on"]`)
                    break;
            }
        },
    });
});

world.beforeEvents.worldInitialize.subscribe(eventData => {
    eventData.blockComponentRegistry.registerCustomComponent("furnicraft:stairs_normal", {
        onStepOn: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();
            const furniEntity = dimension.spawnEntity("furnicraft:ejecutes",{ x: blockCenter.x, y: blockCenter.y - 0.2, z: blockCenter.z })
            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'north':
                    furniEntity.runCommand(`fill ~ ~ ~1 ~ ~ ~1 furnicraft:stairs_zero replace air`)
                    furniEntity.runCommand(`fill ~ ~ ~1 ~ ~ ~1 furnicraft:stairs_zero replace water`)
                    furniEntity.runCommand(`fill ~ ~-1 ~ ~ ~-1 ~ furnicraft:stairs_zero["furnicraft:materials"="off"] replace furnicraft:stairs_zero["furnicraft:materials"="on"]`)
                    break;
                case 'south':
                    furniEntity.runCommand(`fill ~ ~ ~-1 ~ ~ ~-1 furnicraft:stairs_zero replace air`)
                    furniEntity.runCommand(`fill ~ ~ ~-1 ~ ~ ~-1 furnicraft:stairs_zero replace water`)
                    furniEntity.runCommand(`fill ~ ~-1 ~ ~ ~-1 ~ furnicraft:stairs_zero["furnicraft:materials"="off"] replace furnicraft:stairs_zero["furnicraft:materials"="on"]`)
                    break;
                case 'east':
                    furniEntity.runCommand(`fill ~-1 ~ ~ ~-1 ~ ~ furnicraft:stairs_zero replace air`)
                    furniEntity.runCommand(`fill ~-1 ~ ~ ~-1 ~ ~ furnicraft:stairs_zero replace water`)
                    furniEntity.runCommand(`fill ~ ~-1 ~ ~ ~-1 ~ furnicraft:stairs_zero["furnicraft:materials"="off"] replace furnicraft:stairs_zero["furnicraft:materials"="on"]`)
                    break;
                case 'west':
                    furniEntity.runCommand(`fill ~1 ~ ~ ~1 ~ ~ furnicraft:stairs_zero replace air`)
                    furniEntity.runCommand(`fill ~1 ~ ~ ~1 ~ ~ furnicraft:stairs_zero replace water`)
                    furniEntity.runCommand(`fill ~ ~-1 ~ ~ ~-1 ~ furnicraft:stairs_zero["furnicraft:materials"="off"] replace furnicraft:stairs_zero["furnicraft:materials"="on"]`)
                    break;
            }
        },
    });
});


world.beforeEvents.worldInitialize.subscribe(eventData => {
    eventData.blockComponentRegistry.registerCustomComponent("furnicraft:stairs_zero_off", {
        onTick: e => {
            const { player, block, dimension } = e;
            const blockCenter = block.center();
            const furniEntity = dimension.spawnEntity("furnicraft:ejecutes",{ x: blockCenter.x, y: blockCenter.y - 0.2, z: blockCenter.z })
            const faceLocation = block.permutation.getState("minecraft:cardinal_direction");

            switch(faceLocation){
                case 'north':
                    furniEntity.runCommand(`execute if block ~ ~1 ~ air run fill ~ ~ ~ ~ ~ ~ air replace furnicraft:stairs_zero["furnicraft:materials"="off"]`)
                    furniEntity.runCommand(`execute if block ~ ~1 ~ water run fill ~ ~ ~ ~ ~ ~ water replace furnicraft:stairs_zero["furnicraft:materials"="off"]`)
                    break;
                case 'south':
                    furniEntity.runCommand(`execute if block ~ ~1 ~ air run fill ~ ~ ~ ~ ~ ~ air replace furnicraft:stairs_zero["furnicraft:materials"="off"]`)
                    furniEntity.runCommand(`execute if block ~ ~1 ~ water run fill ~ ~ ~ ~ ~ ~ water replace furnicraft:stairs_zero["furnicraft:materials"="off"]`)
                    break;
                case 'east':
                    furniEntity.runCommand(`execute if block ~ ~1 ~ air run fill ~ ~ ~ ~ ~ ~ air replace furnicraft:stairs_zero["furnicraft:materials"="off"]`)
                    furniEntity.runCommand(`execute if block ~ ~1 ~ water run fill ~ ~ ~ ~ ~ ~ water replace furnicraft:stairs_zero["furnicraft:materials"="off"]`)
                    break;
                case 'west':
                    furniEntity.runCommand(`execute if block ~ ~1 ~ air run fill ~ ~ ~ ~ ~ ~ air replace furnicraft:stairs_zero["furnicraft:materials"="off"]`)
                    furniEntity.runCommand(`execute if block ~ ~1 ~ water run fill ~ ~ ~ ~ ~ ~ water replace furnicraft:stairs_zero["furnicraft:materials"="off"]`)
                    break;
            }
        },
    });
});

world.beforeEvents.worldInitialize.subscribe(eventData => {
    eventData.blockComponentRegistry.registerCustomComponent("furnicraft:stairs_model_one", {
        onPlayerInteract(event){
            const {block, player, dimension} = event
            const blockCenter = block.center();
            const itemStack = player.getComponent("equippable").getEquipment(EquipmentSlot.Mainhand)
            if(itemStack){
                if(itemStack.typeId == "furnicraft:wrench" && block.permutation.getState("minecraft:cardinal_direction")){
                    block.setPermutation(block.permutation.withState("furnicraft:model",'one'))
					block.dimension.playSound("fall.amethyst_block",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    if(itemStack.amount != 0){
                        player.getComponent("equippable").setEquipment(EquipmentSlot.Mainhand, new ItemStack(itemStack.typeId, itemStack.amount-0))
                    }else{
                        player.getComponent("equippable").setEquipment(EquipmentSlot.Mainhand, undefined)
                    }
                }
            }
        }
    });
})
world.beforeEvents.worldInitialize.subscribe(eventData => {
    eventData.blockComponentRegistry.registerCustomComponent("furnicraft:stairs_model_two", {
        onPlayerInteract(event){
            const {block, player, dimension} = event
            const blockCenter = block.center();
            const itemStack = player.getComponent("equippable").getEquipment(EquipmentSlot.Mainhand)
            if(itemStack){
                if(itemStack.typeId == "furnicraft:wrench" && block.permutation.getState("minecraft:cardinal_direction")){
                    block.setPermutation(block.permutation.withState("furnicraft:model",'two'))
					block.dimension.playSound("fall.amethyst_block",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    if(itemStack.amount != 0){
                        player.getComponent("equippable").setEquipment(EquipmentSlot.Mainhand, new ItemStack(itemStack.typeId, itemStack.amount-0))
                    }else{
                        player.getComponent("equippable").setEquipment(EquipmentSlot.Mainhand, undefined)
                    }
                }
            }
        }
    });
})
world.beforeEvents.worldInitialize.subscribe(eventData => {
    eventData.blockComponentRegistry.registerCustomComponent("furnicraft:stairs_model_three", {
        onPlayerInteract(event){
            const {block, player, dimension} = event
            const blockCenter = block.center();
            const itemStack = player.getComponent("equippable").getEquipment(EquipmentSlot.Mainhand)
            if(itemStack){
                if(itemStack.typeId == "furnicraft:wrench" && block.permutation.getState("minecraft:cardinal_direction")){
                    block.setPermutation(block.permutation.withState("furnicraft:model",'three'))
					block.dimension.playSound("fall.amethyst_block",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    if(itemStack.amount != 0){
                        player.getComponent("equippable").setEquipment(EquipmentSlot.Mainhand, new ItemStack(itemStack.typeId, itemStack.amount-0))
                    }else{
                        player.getComponent("equippable").setEquipment(EquipmentSlot.Mainhand, undefined)
                    }
                }
            }
        }
    });
})
world.beforeEvents.worldInitialize.subscribe(eventData => {
    eventData.blockComponentRegistry.registerCustomComponent("furnicraft:stairs_model_four", {
        onPlayerInteract(event){
            const {block, player, dimension} = event
            const blockCenter = block.center();
            const itemStack = player.getComponent("equippable").getEquipment(EquipmentSlot.Mainhand)
            if(itemStack){
                if(itemStack.typeId == "furnicraft:wrench" && block.permutation.getState("minecraft:cardinal_direction")){
                    block.setPermutation(block.permutation.withState("furnicraft:model",'four'))
					block.dimension.playSound("fall.amethyst_block",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    if(itemStack.amount != 0){
                        player.getComponent("equippable").setEquipment(EquipmentSlot.Mainhand, new ItemStack(itemStack.typeId, itemStack.amount-0))
                    }else{
                        player.getComponent("equippable").setEquipment(EquipmentSlot.Mainhand, undefined)
                    }
                }
            }
        }
    });
})
world.beforeEvents.worldInitialize.subscribe(eventData => {
    eventData.blockComponentRegistry.registerCustomComponent("furnicraft:stairs_model_five", {
        onPlayerInteract(event){
            const {block, player, dimension} = event
            const blockCenter = block.center();
            const itemStack = player.getComponent("equippable").getEquipment(EquipmentSlot.Mainhand)
            if(itemStack){
                if(itemStack.typeId == "furnicraft:wrench" && block.permutation.getState("minecraft:cardinal_direction")){
                    block.setPermutation(block.permutation.withState("furnicraft:model",'five'))
					block.dimension.playSound("fall.amethyst_block",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    if(itemStack.amount != 0){
                        player.getComponent("equippable").setEquipment(EquipmentSlot.Mainhand, new ItemStack(itemStack.typeId, itemStack.amount-0))
                    }else{
                        player.getComponent("equippable").setEquipment(EquipmentSlot.Mainhand, undefined)
                    }
                }
            }
        }
    });
})
world.beforeEvents.worldInitialize.subscribe(eventData => {
    eventData.blockComponentRegistry.registerCustomComponent("furnicraft:stairs_model_six", {
        onPlayerInteract(event){
            const {block, player, dimension} = event
            const blockCenter = block.center();
            const itemStack = player.getComponent("equippable").getEquipment(EquipmentSlot.Mainhand)
            if(itemStack){
                if(itemStack.typeId == "furnicraft:wrench" && block.permutation.getState("minecraft:cardinal_direction")){
                    block.setPermutation(block.permutation.withState("furnicraft:model",'six'))
					block.dimension.playSound("fall.amethyst_block",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    if(itemStack.amount != 0){
                        player.getComponent("equippable").setEquipment(EquipmentSlot.Mainhand, new ItemStack(itemStack.typeId, itemStack.amount-0))
                    }else{
                        player.getComponent("equippable").setEquipment(EquipmentSlot.Mainhand, undefined)
                    }
                }
            }
        }
    });
})
world.beforeEvents.worldInitialize.subscribe(eventData => {
    eventData.blockComponentRegistry.registerCustomComponent("furnicraft:stairs_model_seven", {
        onPlayerInteract(event){
            const {block, player, dimension} = event
            const blockCenter = block.center();
            const itemStack = player.getComponent("equippable").getEquipment(EquipmentSlot.Mainhand)
            if(itemStack){
                if(itemStack.typeId == "furnicraft:wrench" && block.permutation.getState("minecraft:cardinal_direction")){
                    block.setPermutation(block.permutation.withState("furnicraft:model",'seven'))
					block.dimension.playSound("fall.amethyst_block",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    if(itemStack.amount != 0){
                        player.getComponent("equippable").setEquipment(EquipmentSlot.Mainhand, new ItemStack(itemStack.typeId, itemStack.amount-0))
                    }else{
                        player.getComponent("equippable").setEquipment(EquipmentSlot.Mainhand, undefined)
                    }
                }
            }
        }
    });
})
world.beforeEvents.worldInitialize.subscribe(eventData => {
    eventData.blockComponentRegistry.registerCustomComponent("furnicraft:stairs_model_eight", {
        onPlayerInteract(event){
            const {block, player, dimension} = event
            const blockCenter = block.center();
            const itemStack = player.getComponent("equippable").getEquipment(EquipmentSlot.Mainhand)
            if(itemStack){
                if(itemStack.typeId == "furnicraft:wrench" && block.permutation.getState("minecraft:cardinal_direction")){
                    block.setPermutation(block.permutation.withState("furnicraft:model",'eight'))
					block.dimension.playSound("fall.amethyst_block",{ x: blockCenter.x - 0.1, y: blockCenter.y - 0.0, z: blockCenter.z - 0.1 });
                    if(itemStack.amount != 0){
                        player.getComponent("equippable").setEquipment(EquipmentSlot.Mainhand, new ItemStack(itemStack.typeId, itemStack.amount-0))
                    }else{
                        player.getComponent("equippable").setEquipment(EquipmentSlot.Mainhand, undefined)
                    }
                }
            }
        }
    });
})

//ticking 6,6
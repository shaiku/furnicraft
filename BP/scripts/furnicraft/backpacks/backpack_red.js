import { world, system, EntityComponentTypes, Player, ItemStack, StructureSaveMode, Entity, Direction } from "@minecraft/server";

if (!world.scoreboard.getObjective("%%backfPack%%")) {
    world.scoreboard.addObjective("%%backfPack%%", "Backpack Objective");
    const backPackObjective = world.scoreboard.getObjective("%%backfPack%%");
    backPackObjective.setScore("bpID", 0);
}
if (!world.scoreboard.getObjective("%%backfPack%%").getParticipants().find(participant => participant.displayName === 'bpID')) {
    const obeliskObjective = world.scoreboard.getObjective("%%backfPack%%");
    obeliskObjective.setScore("bpID", 0);
}

world.afterEvents.itemUse.subscribe((event) => {
    const item = event.itemStack;
    const player = event.source;
    const block = player.getBlockFromViewDirection({ maxDistance: 9, ignoreEntities: true });

    if (item.typeId === "furnicraft:backpack_red_item") {
        const obelisk = world.scoreboard.getObjective("%%backfPack%%");
        let participants = obelisk.getParticipants();
        let bpID = participants.find(participant => participant.displayName === 'bpID');
        let amountID = obelisk.getScore(bpID);
        const obeliskItem = new ItemStack("furnicraft:backpack_red_item");
        obeliskItem.setDynamicProperty("id", amountID);
        const inventory = player.getComponent(EntityComponentTypes.Inventory);
        try {
            if (item.typeId === "furnicraft:backpack_red_item") {
                if (item.getDynamicProperty("id") == undefined) {
                    inventory.container.setItem(player.selectedSlotIndex, obeliskItem);
                    obelisk.addScore("bpID", 1);
                }
            }
        }
        catch (error) { }
        for (let index = 0; index < inventory.inventorySize; index++) {
            try {
                if (inventory.container.getItem(index).typeId == "furnicraft:backpack_red_item") {
                    if (inventory.container.getItem(index).getDynamicProperty("id") == undefined) {
                        inventory.container.setItem(index, obeliskItem);
                        obelisk.addScore("bpID", 1);
                        inventory.container.getItem(index).setCanDestroy(["minecraft:grass"])
                    }
                }
            }
            catch (error) { }
        }
        const obid = item.getDynamicProperty("id");
        try {
            if (block) {
                if (item.getDynamicProperty("id") != undefined) {
                    const placedLocation = {
                        x: block.block.x, 
                        y: block.block.y, 
                        z: block.block.z, 
                    }
    
                    player.runCommand("replaceitem entity @s slot.weapon.mainhand 0 air")
					player.playSound("bundle.drop_contents", {volume: 1.0,pitch: 1.0});

                    switch (block.face) {
                        case Direction.Up:
                            placedLocation.y += 1;
                            break;
                        case Direction.Down:
                            placedLocation.y += -1;
                            break;
                        case Direction.East:
                            placedLocation.x += 1;
                            break;
                        case Direction.West:
                            placedLocation.x += -1;
                            break;
                        case Direction.South:
                            placedLocation.z += 1;
                            placedLocation.x += 0.5;
                            break;
                        case Direction.North:
                            placedLocation.z += -1;
                            break;
                        default:
                            break;
                    }

                    world.structureManager.place(
                        `furnicraft:bp${obid}`,
                        player.dimension,
                        {
                            x: placedLocation.x, 
                            y: placedLocation.y, 
                            z: placedLocation.z
                        },
                        { includeBlocks: true }
                    )
                }
            }
        } catch (error) {
            try {
                if (block) {
                    if (item.getDynamicProperty("id") != undefined) {
                        const placedLocation = {
                            x: block.block.x + 0.5, 
                            y: block.block.y + 0.5, 
                            z: block.block.z + 0.5, 
                        }
						
                        player.runCommand("replaceitem entity @s slot.weapon.mainhand 0 air")
                        const bp = player.dimension.spawnEntity("furnicraft:backpack_normal<minecraft:color_red>", placedLocation);
                        bp.nameTag = "§r§e§d";
						bp.setDynamicProperty("id", obid);
                    }
                }
            } catch (error) { }
        }
    }
}
);

world.afterEvents.entityHitEntity.subscribe((event) => {
    const player = event.damagingEntity
    const backP = event.hitEntity
	const playerName = player.name;
    if (backP.nameTag == "§r§e§d" && backP.getDynamicProperty("id") !== undefined) {
        const bpid = backP.getDynamicProperty("id")
        const backPackItem = new ItemStack("furnicraft:backpack_red_item");
        backPackItem.setLore([`§f§l${playerName} Backpack`]);
		backPackItem.keepOnDeath = true;
		backPackItem.lockMode = "none";
        backPackItem.setDynamicProperty("id", bpid);
        const backPackObjective = world.scoreboard.getObjective("%%backfPack%%");
        backPackObjective.setScore(backP, bpid)
        backP.dimension.spawnItem(backPackItem, { x: backP.location.x, y: backP.location.y, z: backP.location.z })
        backP.runCommand(`execute as @s as @e[r=0.8,type=!player] unless entity @s[scores={\"%%backfPack%%\"=${bpid}}] run tp ~ ~1 ~`)
        world.structureManager.delete(`furnicraft:bp${bpid}`)
        world.structureManager.createFromWorld(`furnicraft:bp${bpid}`, backP.dimension, { x: backP.location.x, y: backP.location.y, z: backP.location.z }, { x: backP.location.x, y: backP.location.y, z: backP.location.z }, { saveMode: "World", includeBlocks: false })
        backP.runCommand(`execute as @s positioned ~ ~1 ~ as @e[r=0.8,type=!player] run tp ~ ~ ~`)
        backP.remove();
    }
});
function backPackCreate(player) {
    const obelisk = world.scoreboard.getObjective("%%backfPack%%");
    let participants = obelisk.getParticipants();
    let bpID = participants.find(participant => participant.displayName === 'bpID');
    let amountID = obelisk.getScore(bpID);
    const obeliskItem = new ItemStack("furnicraft:backpack_red_item");
    obeliskItem.setDynamicProperty("id", amountID);
    const inventory = player.getComponent(EntityComponentTypes.Inventory);
    for (let index = 0; index < inventory.inventorySize; index++) {
        try {
            if (inventory.container.getItem(index).typeId == "furnicraft:backpack_red_item") {
                if (inventory.container.getItem(index).getDynamicProperty("id") == undefined) {
                    if (index <= 8) {
                        if (player.runCommand(`replaceitem entity @s[hasitem={item=furnicraft:backpack_red_item,data=0,location=slot.hotbar}] slot.hotbar ${index} furnicraft:backpack_red_item 1 1`)) {

                        }
                    }
                    inventory.container.setItem(index, obeliskItem);
                    obelisk.addScore("bpID", 1);
                    inventory.container.getItem(index).setCanDestroy(["minecraft:grass"]);
                    inventory.container.getItem(index).setDynamicProperty("id", amountID);
                }
            }
        }
        catch (error) { }
    }
};

world.afterEvents.playerInteractWithEntity.subscribe((event) => {

    const player = event.player;
    const entity = event.target;

    if (entity.typeId.startsWith('furnicraft:backpack_')) {

        player.playSound("bundle.drop_contents", {volume: 1.0,pitch: 0.8});
    }
});

world.afterEvents.playerInteractWithEntity.subscribe(ev => {
    const player = ev.player;
    const entity = ev.target;

    if (entity.typeId.startsWith('furnicraft:backpack_')) {
        centrarEntidad(entity);
    }
});

function centrarEntidad(entity) {
    const loc = entity.location;

    const x = Math.floor(loc.x) + 0.5;
    const y = loc.y;
    const z = Math.floor(loc.z) + 0.5;

    entity.teleport(
        { x, y, z },
        {
            dimension: entity.dimension,
            keepVelocity: false
        }
    );
}
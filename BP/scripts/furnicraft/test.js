import { world, system, ItemStack, EntityInventoryComponent } from "@minecraft/server"
import { hasEquipmentSlot, hasEquipmentFurnItems, randomInt } from '../furnicraft/functions.js'

system.runInterval(() => {
    let players = world.getAllPlayers()
    players.forEach(player => {
        let legsEquipment = player.getComponent('equippable').getEquipment('Offhand') || player.getComponent('equippable').getEquipment('Mainhand')

        if (hasEquipmentFurnItems(player, legsEquipment, 'furnicraft:magnet') && player.isSneaking) {
            let entities = player.dimension.getEntities({ location: player.location, maxDistance: 10, type: 'minecraft:item' });
            entities.forEach(entity => {
                if (entity) {
                    let dx = player.location.x - entity.location.x;
                    let dy = player.location.y - entity.location.y;
                    let dz = player.location.z - entity.location.z;

                    let magnitude = Math.sqrt(dx * dx + dy * dy + dz * dz);

                    let normalizedDx = magnitude === 0 ? 0 : dx / magnitude;
                    let normalizedDy = magnitude === 0 ? 0 : dy / magnitude;
                    let normalizedDz = magnitude === 0 ? 0 : dz / magnitude;

                    let strength = 0.35
                    normalizedDx *= strength
                    normalizedDy *= strength
                    normalizedDz *= strength

                    entity.clearVelocity();
                    entity.applyImpulse({ x: normalizedDx, y: normalizedDy, z: normalizedDz });
                }
            })
        }
    })
}, 1)

system.runInterval(() => {
    let players = world.getAllPlayers()
    players.forEach(player => {
        let legsEquipment = player.getComponent('equippable').getEquipment('Offhand') || player.getComponent('equippable').getEquipment('Mainhand')

        if (hasEquipmentFurnItems(player, legsEquipment, 'furnicraft:magnet')) {
            let entities = player.dimension.getEntities({ location: player.location, maxDistance: 2, type: 'minecraft:arrow' });
            entities.forEach(entity => {
                if (entity) {
                    let dx = player.location.x - entity.location.x;
                    let dy = player.location.y - entity.location.y;
                    let dz = player.location.z - entity.location.z;

                    let magnitude = Math.sqrt(dx * dx + dy * dy + dz * dz);

                    let normalizedDx = magnitude === 0 ? 0 : dx / magnitude;
                    let normalizedDy = magnitude === 0 ? 0 : dy / magnitude;
                    let normalizedDz = magnitude === 0 ? 0 : dz / magnitude;

                    let strength = -2.35
                    normalizedDx *= strength
                    normalizedDy *= strength
                    normalizedDz *= strength

                    entity.clearVelocity();
                    entity.applyImpulse({ x: normalizedDx, y: normalizedDy, z: normalizedDz });
                }
            })
        }
    })
}, 1)

system.runInterval(() => {
    for (let player of world.getAllPlayers()) {
        const equippableComponent = player.getComponent('equippable');
        const equipment = {
            mainhand: equippableComponent.getEquipment('Mainhand')
        };
        if (hasEquipmentFurnItems(player, equipment.mainhand, 'furnicraft:umbrella_item') && !player.isOnGround && !player.isSneaking) {
            player.addEffect('levitation', 5 * 0.229, { amplifier: 0.05, showParticles: false })
        }
        if (hasEquipmentFurnItems(player, equipment.mainhand, 'furnicraft:umbrella_item') && !player.isOnGround && !player.isSneaking) {
            player.addEffect('slow_falling', 20 * 1, { amplifier: 0.05, showParticles: false })
        }
        if (hasEquipmentFurnItems(player, equipment.mainhand, 'furnicraft:umbrella_item') && player.isOnGround && !player.isSneaking) {
            player.addEffect('jump_boost', 20 * 1, { amplifier: 1, showParticles: false })
        }
        if (hasEquipmentFurnItems(player, equipment.mainhand, 'furnicraft:umbrella_item') && !player.isOnGround && player.isSneaking) {
            player.addEffect('slow_falling', 20 * 1, { amplifier: 0, showParticles: false })
        }
		
        if (hasEquipmentFurnItems(player, equipment.mainhand, 'furnicraft:stick_with_flower') && !player.isOnGround && !player.isSneaking) {
            player.addEffect('levitation', 5 * 0.229, { amplifier: 0.05, showParticles: false })
        }
        if (hasEquipmentFurnItems(player, equipment.mainhand, 'furnicraft:stick_with_flower') && !player.isOnGround && !player.isSneaking) {
            player.addEffect('slow_falling', 20 * 1, { amplifier: 0.05, showParticles: false })
        }
        if (hasEquipmentFurnItems(player, equipment.mainhand, 'furnicraft:stick_with_flower') && player.isOnGround && !player.isSneaking) {
            player.addEffect('jump_boost', 20 * 1, { amplifier: 1, showParticles: false })
        }
        if (hasEquipmentFurnItems(player, equipment.mainhand, 'furnicraft:stick_with_flower') && !player.isOnGround && player.isSneaking) {
            player.addEffect('slow_falling', 20 * 1, { amplifier: 0, showParticles: false })
        }
		
        if (hasEquipmentFurnItems(player, equipment.mainhand, 'furnicraft:stick_with_leaf') && !player.isOnGround && !player.isSneaking) {
            player.addEffect('levitation', 5 * 0.229, { amplifier: 0.05, showParticles: false })
        }
        if (hasEquipmentFurnItems(player, equipment.mainhand, 'furnicraft:stick_with_leaf') && !player.isOnGround && !player.isSneaking) {
            player.addEffect('slow_falling', 20 * 1, { amplifier: 0.05, showParticles: false })
        }
        if (hasEquipmentFurnItems(player, equipment.mainhand, 'furnicraft:stick_with_leaf') && player.isOnGround && !player.isSneaking) {
            player.addEffect('jump_boost', 20 * 1, { amplifier: 1, showParticles: false })
        }
        if (hasEquipmentFurnItems(player, equipment.mainhand, 'furnicraft:stick_with_leaf') && !player.isOnGround && player.isSneaking) {
            player.addEffect('slow_falling', 20 * 1, { amplifier: 0, showParticles: false })
        }
    }
}, 5);

system.runInterval(() => {
    for (let player of world.getAllPlayers()) {
        const equippableComponent = player.getComponent('equippable');
        const equipment = {
            offhand: equippableComponent.getEquipment('Offhand')
        };
        if (hasEquipmentFurnItems(player, equipment.offhand, 'furnicraft:umbrella_item') && !player.isOnGround && !player.isSneaking) {
            player.addEffect('levitation', 5 * 0.229, { amplifier: 0.05, showParticles: false })
        }
        if (hasEquipmentFurnItems(player, equipment.offhand, 'furnicraft:umbrella_item') && !player.isOnGround && !player.isSneaking) {
            player.addEffect('slow_falling', 20 * 1, { amplifier: 0.05, showParticles: false })
			player.playAnimation('animation.player.shield_block_off_hand', { stopExpression: 'q.is_on_ground || q.is_in_water' })
        }
        if (hasEquipmentFurnItems(player, equipment.offhand, 'furnicraft:umbrella_item') && player.isOnGround && !player.isSneaking) {
            player.addEffect('jump_boost', 20 * 1, { amplifier: 1, showParticles: false })
        }
        if (hasEquipmentFurnItems(player, equipment.offhand, 'furnicraft:umbrella_item') && !player.isOnGround && player.isSneaking) {
            player.addEffect('slow_falling', 20 * 1, { amplifier: 0, showParticles: false })
			player.playAnimation('animation.player.shield_block_off_hand', { stopExpression: 'q.is_on_ground || q.is_in_water' })
        }
		
        if (hasEquipmentFurnItems(player, equipment.offhand, 'furnicraft:stick_with_flower') && !player.isOnGround && !player.isSneaking) {
            player.addEffect('levitation', 5 * 0.229, { amplifier: 0.05, showParticles: false })
        }
        if (hasEquipmentFurnItems(player, equipment.offhand, 'furnicraft:stick_with_flower') && !player.isOnGround && !player.isSneaking) {
            player.addEffect('slow_falling', 20 * 1, { amplifier: 0.05, showParticles: false })
			player.playAnimation('animation.player.shield_block_off_hand', { stopExpression: 'q.is_on_ground || q.is_in_water' })
        }
        if (hasEquipmentFurnItems(player, equipment.offhand, 'furnicraft:stick_with_flower') && player.isOnGround && !player.isSneaking) {
            player.addEffect('jump_boost', 20 * 1, { amplifier: 1, showParticles: false })
        }
        if (hasEquipmentFurnItems(player, equipment.offhand, 'furnicraft:stick_with_flower') && !player.isOnGround && player.isSneaking) {
            player.addEffect('slow_falling', 20 * 1, { amplifier: 0, showParticles: false })
			player.playAnimation('animation.player.shield_block_off_hand', { stopExpression: 'q.is_on_ground || q.is_in_water' })
        }
		
        if (hasEquipmentFurnItems(player, equipment.offhand, 'furnicraft:stick_with_leaf') && !player.isOnGround && !player.isSneaking) {
            player.addEffect('levitation', 5 * 0.229, { amplifier: 0.05, showParticles: false })
        }
        if (hasEquipmentFurnItems(player, equipment.offhand, 'furnicraft:stick_with_leaf') && !player.isOnGround && !player.isSneaking) {
            player.addEffect('slow_falling', 20 * 1, { amplifier: 0.05, showParticles: false })
			player.playAnimation('animation.player.shield_block_off_hand', { stopExpression: 'q.is_on_ground || q.is_in_water' })
        }
        if (hasEquipmentFurnItems(player, equipment.offhand, 'furnicraft:stick_with_leaf') && player.isOnGround && !player.isSneaking) {
            player.addEffect('jump_boost', 20 * 1, { amplifier: 1, showParticles: false })
        }
        if (hasEquipmentFurnItems(player, equipment.offhand, 'furnicraft:stick_with_leaf') && !player.isOnGround && player.isSneaking) {
            player.addEffect('slow_falling', 20 * 1, { amplifier: 0, showParticles: false })
			player.playAnimation('animation.player.shield_block_off_hand', { stopExpression: 'q.is_on_ground || q.is_in_water' })
        }
    }
}, 5);

system.runInterval(() => {
    for (let player of world.getAllPlayers()) {
        const equippableComponent = player.getComponent('equippable');
        const equipment = {
            mainhand: equippableComponent.getEquipment('Mainhand'),
            offhand: equippableComponent.getEquipment('Offhand'),
            head: equippableComponent.getEquipment('Head'),
            chest: equippableComponent.getEquipment('Chest'),
            legs: equippableComponent.getEquipment('Legs'),
            feet: equippableComponent.getEquipment('Feet')
        };
        if (hasEquipmentFurnItems(player, equipment.mainhand, 'minecraft:diamond') && player.isInWater) {
            player.addEffect('levitation', 20 * 0.1, { amplifier: 0, showParticles: false })
        }
        if (hasEquipmentFurnItems(player, equipment.mainhand, 'minecraft:diamond')) {
            const entity = player.getComponent("riding")?.entityRidingOn;
            entity?.addEffect('speed', 5 * 1, { amplifier: 4, showParticles: false })
        }
    }
}, 5);


// Guardamos qué jugador está usando qué minecart
const usoBackpack = new Map();

// Cuando alguien interactúa con la backpack
world.beforeEvents.playerInteractWithEntity.subscribe(ev => {

    const player = ev.player;
    const entity = ev.target;

    if (entity.typeId.startsWith('furnicraft:backpack_')) {
        usoBackpack.set(entity.id, player);
    }
});

system.runInterval(() => {

    for (const [entityId, player] of usoBackpack.entries()) {

        if (!player || !player.isValid()) {
            usoBackpack.delete(entityId);
            continue;
        }

        const cart = world.getEntity(entityId);
        if (!cart || !cart.isValid()) {
            usoBackpack.delete(entityId);
            continue;
        }

        const invComp = cart.getComponent(EntityInventoryComponent.componentId);
        if (!invComp) continue;

        const container = invComp.container;

        for (let i = 0; i < container.size; i++) {

            const item = container.getItem(i);
            if (!item) continue;

            if (item.typeId.startsWith('furnicraft:backpack_')) {

                // Guardar posición original
                const originalLocation = {
                    x: cart.location.x,
                    y: cart.location.y,
                    z: cart.location.z
                };

                // Quitar item
                container.setItem(i, undefined);

                // Teletransportar 50 bloques arriba
                cart.teleport({
                    x: originalLocation.x,
                    y: originalLocation.y - 20,
                    z: originalLocation.z
                }, {
                    dimension: cart.dimension
                });

                // Regresarlo después de 5 ticks
                system.runTimeout(() => {
                    if (cart.isValid()) {
                        cart.teleport(originalLocation, {
                            dimension: cart.dimension
                        });
                    }
                }, 1);

                // Devolver item al jugador correcto
                const playerInv = player.getComponent(EntityInventoryComponent.componentId);
                if (playerInv) {

                    const leftover = playerInv.container.addItem(item);

                    if (leftover) {
                        player.dimension.spawnItem(leftover, player.location);
                    }
                }

                player.runCommandAsync(`titleraw @s actionbar {"rawtext": [{"translate":"item.inside.backpack"}]}`);
                player.playSound("note.bass");
            }
        }
    }

}, 4);


const MAX_HEIGHT = 320;
const MIN_HEIGHT = -64;

const lastY = new Map();
const cooldown = new Map();

system.runInterval(() => {

    for (const player of world.getPlayers()) {

        const id = player.id;
        const loc = player.location;

        const x = Math.floor(loc.x);
        const y = Math.floor(loc.y);
        const z = Math.floor(loc.z);

        const dimension = player.dimension;

        if (!cooldown.has(id)) cooldown.set(id, 0);

        if (cooldown.get(id) > 0) {
            cooldown.set(id, cooldown.get(id) - 1);
            continue;
        }

        const blockBelow = dimension.getBlock({ x, y: y - 1, z });
        if (!blockBelow || !blockBelow.typeId.startsWith('furnicraft:elevator_')) continue;

        const previousY = lastY.get(id) ?? loc.y;
        lastY.set(id, loc.y);

        function teleportWithEffects(targetY) {

            // Partículas salida
            dimension.spawnParticle("minecraft:portal_reverse_particle", {
                x: x + 0.5,
                y: y + 0.5,
                z: z + 0.5
            });

            // 🔊 Sonido SOLO para ese jugador
            player.runCommandAsync(
                `playsound mob.endermen.portal @s`
            );

            player.teleport(
                { x: x + 0.5, y: targetY, z: z + 0.5 },
                { dimension }
            );

            // Partículas llegada
            dimension.spawnParticle("minecraft:portal_reverse_particle", {
                x: x + 0.5,
                y: targetY,
                z: z + 0.5
            });

            cooldown.set(id, 5);
        }

        // ==================
        // SALTO
        // ==================

        if (player.isJumping) {

            for (let i = y + 1; i <= MAX_HEIGHT; i++) {
                const block = dimension.getBlock({ x, y: i, z });

                if (block && block.typeId.startsWith('furnicraft:elevator_')) {
                    teleportWithEffects(i + 1);
                    break;
                }
            }
        }

        // ==================
        // SHIFT
        // ==================

        if (player.isSneaking) {

            for (let i = y - 2; i >= MIN_HEIGHT; i--) {
                const block = dimension.getBlock({ x, y: i, z });

                if (block && block.typeId.startsWith('furnicraft:elevator_')) {
                    teleportWithEffects(i + 1);
                    break;
                }
            }
        }

    }

}, 2);

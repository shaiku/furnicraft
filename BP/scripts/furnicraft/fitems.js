import { world, system } from "@minecraft/server";

function durabilityOnChanged(item, player, isHitEntity = false) {
    let level = item.getComponent("minecraft:enchantable")?.getEnchantment("unbreaking")?.level;

    function durability() {
        let durability = item.getComponent("minecraft:durability");

        const t = Math.floor(Math.random() * 100);

        if (t < durability.getDamageChance()) {
            if (!isHitEntity) durability.damage += 1;
            if (durability.damage >= durability.maxDurability) {
                player.playSound("random.break");
                if (!isHitEntity) player.getComponent('equippable').setEquipment('Mainhand', undefined)
            } else {
                if (!isHitEntity) player.getComponent('equippable').setEquipment('Mainhand', item)
            }
        } else {
            if (!isHitEntity) return;
            durability.damage -= 1;
            if (!isHitEntity) player.getComponent('equippable').setEquipment('Mainhand', item);
        }
    }

    const t = Math.floor(Math.random() * 10)
    if (level === 1 && t > 8) return;
    else if (level === 2 && t > 6) return;
    else if (level === 3 && t > 4) return;
    else durability();
}

world.beforeEvents.worldInitialize.subscribe(initEvent => { initEvent.itemComponentRegistry.registerCustomComponent('furnicraft:durability', {
  
  onHitEntity: e => { durabilityOnChanged(e.itemStack, e.source, true); e.attackingEntity.runCommand("function teste"); },
  onUse: e => { durabilityOnChanged(e.itemStack, e.source, true); },
  onMineBlock: e => { durabilityOnChanged(e.itemStack, e.source, false); },
});
 });
 
world.beforeEvents.worldInitialize.subscribe(initEvent => { initEvent.itemComponentRegistry.registerCustomComponent('furnicraft:emotes', {
  
onUse({ source }) {
    source.runCommand("execute positioned as @s[hasitem={location=slot.weapon.mainhand,item=furnicraft:emotes_item}] unless entity @e[type=furnicraft:emotes_entity,r=1] positioned ~~~ run summon furnicraft:emotes_entity ~~~")
    source.runCommand("execute if entity @s positioned ~~~ run playsound note.bell @s[hasitem={location=slot.weapon.mainhand,item=furnicraft:emotes_item}]")
    source.runCommand("execute if entity @s positioned ~~~ run dialogue open @e[type=furnicraft:emotes_entity,r=1] @s[hasitem={location=slot.weapon.mainhand,item=furnicraft:emotes_item}] emotes1_menu")
}
});
 });
 
world.beforeEvents.worldInitialize.subscribe(initEvent => { initEvent.itemComponentRegistry.registerCustomComponent('furnicraft:katanna', {
  
onUse({ source }) {
    source.runCommand("summon furnicraft:katana_spawn ~~~")
    source.runCommand("playanimation @s[tag=EmoteNormal] animation.humanoid.custom_katana_normal")
    source.runCommand("playanimation @s[tag=EmoteBaby] animation.humanoid.custom_katana_baby")
    source.runCommand("playanimation @s[tag=EmoteGigant] animation.humanoid.custom_katana_gigant")
    source.runCommand("playanimation @s[tag=EmotePaper] animation.humanoid.custom_katana_paper")
}
});
 });
 
 world.beforeEvents.worldInitialize.subscribe(initEvent => { initEvent.itemComponentRegistry.registerCustomComponent('furnicraft:stormbraker', {
  
onUse({ source }) {
    source.runCommand("playanimation @s[tag=EmoteNormal] animation.humanoid.custom_stormbraker_normal")
    source.runCommand("playanimation @s[tag=EmoteBaby] animation.humanoid.custom_stormbraker_baby")
    source.runCommand("playanimation @s[tag=EmoteGigant] animation.humanoid.custom_stormbraker_gigant")
    source.runCommand("playanimation @s[tag=EmotePaper] animation.humanoid.custom_stormbraker_paper")
    source.runCommand("summon lightning_bolt ^^^5")
}
});
 });
 
 world.beforeEvents.worldInitialize.subscribe(initEvent => { initEvent.itemComponentRegistry.registerCustomComponent('furnicraft:meguminstaff', {
  
onUse({ source }) {
    source.runCommand("playanimation @s[tag=EmoteNormal] animation.humanoid.custom_stormbraker_normal")
    source.runCommand("playanimation @s[tag=EmoteBaby] animation.humanoid.custom_stormbraker_baby")
    source.runCommand("playanimation @s[tag=EmoteGigant] animation.humanoid.custom_stormbraker_gigant")
    source.runCommand("playanimation @s[tag=EmotePaper] animation.humanoid.custom_stormbraker_paper")
    source.runCommand("event entity @e[type=sheep,c=1,r=10] wololo")
	source.runCommand("effect @e[type=creeper,r=10] levitation 1 30 false")
    source.runCommand("replaceitem entity @e[type=zombie,c=1,r=10] slot.weapon.offhand 0 furnicraft:yandere_one_cosplay")
    source.runCommand("replaceitem entity @e[type=skeleton,c=1,r=10] slot.weapon.offhand 0 furnicraft:yandere_three_cosplay")
    source.runCommand("xp -1L @s ")
    source.runCommand("playsound mob.evocation_illager.cast_spell @a[r=10]")
    source.runCommand("tag @s add EmotePlay")
}
});
 });
 
world.beforeEvents.worldInitialize.subscribe(initEvent => { initEvent.itemComponentRegistry.registerCustomComponent('furnicraft:cameras', {
  
onUse({ source }) {
    source.runCommand("execute positioned as @s[hasitem={location=slot.weapon.mainhand,item=furnicraft:camera}] unless entity @e[type=furnicraft:camera_entity,r=1] positioned ~~~ run summon furnicraft:camera_entity ~~~~~")
    source.runCommand("execute if entity @s positioned ~~~ run playsound camera.take_picture @s[hasitem={location=slot.weapon.mainhand,item=furnicraft:camera}]")
    source.runCommand("execute if entity @s positioned ~~~ run playsound random.screenshot @s[hasitem={location=slot.weapon.mainhand,item=furnicraft:camera}]")
    source.runCommand("execute if entity @s positioned ~~~ run dialogue open @e[type=furnicraft:camera_entity,r=1] @s[hasitem={location=slot.weapon.mainhand,item=furnicraft:camera}] camera1_menu")
}
});
 });
 
world.beforeEvents.worldInitialize.subscribe(initEvent => { initEvent.itemComponentRegistry.registerCustomComponent('furnicraft:acoustic_guitar', {
  
onUse({ source }) {
    source.runCommand("execute if entity @s[hasitem={location=slot.weapon.mainhand,item=furnicraft:acoustic_guitar},tag=!EmotePlay] run playanimation @s animation.acoustic_guitar.player2")
    source.runCommand("execute if entity @s[hasitem={location=slot.weapon.mainhand,item=furnicraft:acoustic_guitar},tag=!EmotePlay] at @s positioned ~ ~2 ~ unless entity @s[dy=-0.3] if entity @s[dy=-0.6] run playanimation @s animation.acoustic_guitar.player")
    source.runCommand("execute if entity @s[hasitem={location=slot.weapon.mainhand,item=furnicraft:acoustic_guitar},tag=!EmotePlay] run playsound qbf.guitar @a[r=15] ~ ~ ~ 0.6 1")
    source.runCommand("execute if entity @s[hasitem={location=slot.weapon.mainhand,item=furnicraft:acoustic_guitar}] run tag @s add EmotePlay")
}
});
 });
 
world.beforeEvents.worldInitialize.subscribe(initEvent => { initEvent.itemComponentRegistry.registerCustomComponent('furnicraft:npcinfo', {
  
onUse({ source }) {
    source.runCommand("function sca/npcinfo")
}
});
 });
 
world.beforeEvents.worldInitialize.subscribe(initEvent => { initEvent.itemComponentRegistry.registerCustomComponent('furnicraft:camera_monitor', {
  
onUse({ source }) {
    source.runCommand("execute positioned as @s[hasitem={location=slot.weapon.mainhand,item=furnicraft:camera_monitor}] unless entity @e[type=furnicraft:camera_monitor_entity,r=1] positioned ~~~ run summon furnicraft:camera_monitor_entity ~~~~~")
    source.runCommand("execute if entity @s positioned ~~~ run playsound camera.take_picture @s[hasitem={location=slot.weapon.mainhand,item=furnicraft:camera_monitor}]")
    source.runCommand("execute if entity @s positioned ~~~ run dialogue open @e[type=furnicraft:camera_monitor_entity,r=1] @s[hasitem={location=slot.weapon.mainhand,item=furnicraft:camera_monitor}] security_camera_menu")
}
});
 });
 
world.beforeEvents.worldInitialize.subscribe(initEvent => { initEvent.itemComponentRegistry.registerCustomComponent('furnicraft:configs', {
  
onUse({ source }) {
    source.runCommand("execute positioned as @s[tag=f_admin,hasitem={location=slot.weapon.mainhand,item=furnicraft:configs}] unless entity @e[type=furnicraft:configs_entity,r=1] positioned ~~~ run summon furnicraft:configs_entity ~~~~~")
    source.runCommand("execute if entity @s positioned ~~~ run playsound note.bell @s[tag=f_admin,hasitem={location=slot.weapon.mainhand,item=furnicraft:configs}]")
    source.runCommand("execute if entity @s positioned ~~~ run dialogue open @e[type=furnicraft:configs_entity,r=1] @s[tag=f_admin,hasitem={location=slot.weapon.mainhand,item=furnicraft:configs}] configs1_menu")
}
});
 });
 
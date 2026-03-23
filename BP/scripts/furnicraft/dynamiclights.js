import {world, system, EquipmentSlot, ItemStack, EntityEquippableComponent, Player} from "@minecraft/server";

const light_all = ["minecraft:redstone_torch", "minecraft:soul_torch", "minecraft:torch", "minecraft:copper_torch", "minecraft:sea_pickle", "minecraft:lantern", "minecraft:soul_lantern", "minecraft:copper_lantern", "furnicraft:stick_with_flower", "furnicraft:stick_with_leaf", "minecraft:glowstone", "minecraft:lava_bucket", "minecraft:beacon", "minecraft:shroomlight", "minecraft:lit_pumpkin", "minecraft:campfire", "minecraft:soul_campfire", "minecraft:blaze_rod", "minecraft:comparator", "minecraft:repeater", "minecraft:ochre_froglight", "minecraft:pearlescent_froglight", "minecraft:verdant_froglight", "minecraft:brewing_stand", "minecraft:magma", "minecraft:blaze_powder", "minecraft:enchanting_table", "minecraft:sea_lantern", "minecraft:glow_berries", "minecraft:glowstone_dust", "minecraft:glow_ink_sac", "minecraft:end_crystal", "minecraft:glistering_melon_slice", "minecraft:glow_frame", "minecraft:crying_obsidian", "minecraft:redstone_block", "minecraft:music_disc_5", "minecraft:nether_star", "minecraft:glow_lichen", "furnicraft:brocha_item", "minecraft:dye"]
system.runInterval( () =>{
  try{
    for(const p of world.getPlayers()){
      const inv = p.getComponent("minecraft:inventory")?.container;
      if (inv) {
        for (let slot = 0; slot < inv.size; slot++) {
          const item = inv.getItem(slot);
          if (!item) continue;
          const id = item.typeId;
          const lore = item.getLore?.() ?? [];
          if (lore.length === 0) {
            if (id === "furnicraft:creative_sword") {
              item.setLore(["§r§c§lUse Only Creative"]);
              inv.setItem(slot, item);
            }
          }
        }
      }
      const equip = p.getComponent(EntityEquippableComponent.componentId);
      const hand = equip.getEquipment(EquipmentSlot.Mainhand);
      const offhand = equip.getEquipment(EquipmentSlot.Offhand);
      for(const offlight of light_all){
        if(p.hasTag("offhand") && !p.hasTag("mainhand")){
          p.removeTag("offhand")
          p.runCommandAsync(`execute as @s[hasitem={item=${offlight},location=slot.weapon.offhand,quantity=0}] run function dynamiclights/no_light`);
        }
      }
      for(const light of light_all){
        if(p.hasTag("mainhand") && !p.hasTag("offhand")){
          p.removeTag("mainhand")
          p.runCommandAsync(`execute as @s[hasitem={item=${light},location=slot.weapon.mainhand,quantity=0}] run function dynamiclights/no_light`);
        }
      }
      for(const light of light_all){
        if(p.hasTag("paint")){
          p.removeTag("paint");
        }
      }
      if(offhand){
        if(offhand.typeId=="minecraft:torch"){
          p.addTag("offhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light13`);
        }
        if(offhand.typeId=="minecraft:lantern"){
          p.addTag("offhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light13`);
        }
        if(offhand.typeId=="minecraft:sea_pickle"){
          p.addTag("offhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/sea_pickle`);
        }
        if(offhand.typeId=="minecraft:soul_torch"){
          p.addTag("offhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light11`);
        }
        if(offhand.typeId=="minecraft:soul_lantern"){
          p.addTag("offhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light11`);
        }
        if(offhand.typeId=="minecraft:copper_lantern"){
          p.addTag("offhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light11`);
        }
        if(offhand.typeId=="minecraft:redstone_torch"){
          p.addTag("offhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light9`);
        }
        if(offhand.typeId=="minecraft:copper_torch"){
          p.addTag("offhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light11`);
        }
        if(offhand.typeId=="minecraft:glowstone"){
          p.addTag("offhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light13`);
        }
        if(offhand.typeId=="minecraft:lava_bucket"){
          p.addTag("offhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light13`);
        }
        if(offhand.typeId=="minecraft:beacon"){
          p.addTag("offhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light13`);
        }
        if(offhand.typeId=="minecraft:shroomlight"){
          p.addTag("offhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light13`);
        }
        if(offhand.typeId=="minecraft:lit_pumpkin"){
          p.addTag("offhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light13`);
        }
        if(offhand.typeId=="minecraft:campfire"){
          p.addTag("offhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light13`);
        }
        if(offhand.typeId=="minecraft:soul_campfire"){
          p.addTag("offhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light13`);
        }
        if(offhand.typeId=="minecraft:blaze_rod"){
          p.addTag("offhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light9`);
        }
        if(offhand.typeId=="minecraft:comparator"){
          p.addTag("offhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light9`);
        }
        if(offhand.typeId=="minecraft:repeater"){
          p.addTag("offhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light9`);
        }
        if(offhand.typeId=="minecraft:ochre_froglight"){
          p.addTag("offhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light9`);
        }
        if(offhand.typeId=="minecraft:pearlescent_froglight"){
          p.addTag("offhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light9`);
        }
        if(offhand.typeId=="minecraft:verdant_froglight"){
          p.addTag("offhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light9`);
        }
        if(offhand.typeId=="minecraft:brewing_stand"){
          p.addTag("offhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light9`);
        }
        if(offhand.typeId=="minecraft:magma"){
          p.addTag("offhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light9`);
        }
        if(offhand.typeId=="minecraft:blaze_powder"){
          p.addTag("offhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light9`);
        }
        if(offhand.typeId=="minecraft:enchanting_table"){
          p.addTag("offhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light9`);
        }
        if(offhand.typeId=="minecraft:sea_lantern"){
          p.addTag("offhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light9`);
        }
        if(offhand.typeId=="minecraft:glow_berries"){
          p.addTag("offhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light6`);
        }
        if(offhand.typeId=="minecraft:glowstone_dust"){
          p.addTag("offhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light6`);
        }
        if(offhand.typeId=="minecraft:glow_ink_sac"){
          p.addTag("offhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light6`);
        }
        if(offhand.typeId=="minecraft:end_crystal"){
          p.addTag("offhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light6`);
        }
        if(offhand.typeId=="minecraft:glistering_melon_slice"){
          p.addTag("offhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light6`);
        }
        if(offhand.typeId=="minecraft:glow_frame"){
          p.addTag("offhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light6`);
        }
        if(offhand.typeId=="minecraft:crying_obsidian"){
          p.addTag("offhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light6`);
        }
        if(offhand.typeId=="minecraft:redstone_block"){
          p.addTag("offhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light6`);
        }
        if(offhand.typeId=="minecraft:music_disc_5"){
          p.addTag("offhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light6`);
        }
        if(offhand.typeId=="minecraft:nether_star"){
          p.addTag("offhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light11`);
        }
        if(offhand.typeId=="minecraft:glow_lichen"){
          p.addTag("offhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light6`);
        }
      }
      if(hand && !p.hasTag("offhand")){
        if(hand.typeId=="minecraft:torch"){
          p.addTag("mainhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light13`);
        }
        if(hand.typeId=="minecraft:lantern"){
          p.addTag("mainhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light13`);
        }
        if(hand.typeId=="minecraft:sea_pickle"){
          p.addTag("mainhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/sea_pickle`);
        }
        if(hand.typeId=="minecraft:soul_torch"){
          p.addTag("mainhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light11`);
        }
        if(hand.typeId=="minecraft:soul_lantern"){
          p.addTag("mainhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light11`);
        }
        if(hand.typeId=="minecraft:copper_lantern"){
          p.addTag("mainhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light11`);
        }
        if(hand.typeId=="minecraft:redstone_torch"){
          p.addTag("mainhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light9`);
        }
        if(hand.typeId=="minecraft:copper_torch"){
          p.addTag("mainhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light11`);
        }
        if(hand.typeId=="minecraft:glowstone"){
          p.addTag("mainhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light13`);
        }
        if(hand.typeId=="minecraft:lava_bucket"){
          p.addTag("mainhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light13`);
        }
        if(hand.typeId=="minecraft:beacon"){
          p.addTag("mainhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light13`);
        }
        if(hand.typeId=="minecraft:shroomlight"){
          p.addTag("mainhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light13`);
        }
        if(hand.typeId=="minecraft:lit_pumpkin"){
          p.addTag("mainhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light13`);
        }
        if(hand.typeId=="minecraft:campfire"){
          p.addTag("mainhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light13`);
        }
        if(hand.typeId=="minecraft:soul_campfire"){
          p.addTag("mainhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light13`);
        }
        if(hand.typeId=="minecraft:blaze_rod"){
          p.addTag("mainhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light9`);
        }
        if(hand.typeId=="minecraft:comparator"){
          p.addTag("mainhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light9`);
        }
        if(hand.typeId=="minecraft:repeater"){
          p.addTag("mainhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light9`);
        }
        if(hand.typeId=="minecraft:ochre_froglight"){
          p.addTag("mainhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light9`);
        }
        if(hand.typeId=="minecraft:pearlescent_froglight"){
          p.addTag("mainhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light9`);
        }
        if(hand.typeId=="minecraft:verdant_froglight"){
          p.addTag("mainhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light9`);
        }
        if(hand.typeId=="minecraft:brewing_stand"){
          p.addTag("mainhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light9`);
        }
        if(hand.typeId=="minecraft:magma"){
          p.addTag("mainhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light9`);
        }
        if(hand.typeId=="minecraft:blaze_powder"){
          p.addTag("mainhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light9`);
        }
        if(hand.typeId=="minecraft:enchanting_table"){
          p.addTag("mainhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light9`);
        }
        if(hand.typeId=="minecraft:sea_lantern"){
          p.addTag("mainhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light9`);
        }
        if(hand.typeId=="minecraft:glow_berries"){
          p.addTag("mainhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light6`);
        }
        if(hand.typeId=="minecraft:glowstone_dust"){
          p.addTag("mainhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light6`);
        }
        if(hand.typeId=="minecraft:glow_ink_sac"){
          p.addTag("mainhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light6`);
        }
        if(hand.typeId=="minecraft:end_crystal"){
          p.addTag("mainhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light6`);
        }
        if(hand.typeId=="minecraft:glistering_melon_slice"){
          p.addTag("mainhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light6`);
        }
        if(hand.typeId=="minecraft:glow_frame"){
          p.addTag("mainhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light6`);
        }
        if(hand.typeId=="minecraft:crying_obsidian"){
          p.addTag("mainhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light6`);
        }
        if(hand.typeId=="minecraft:redstone_block"){
          p.addTag("mainhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light6`);
        }
        if(hand.typeId=="minecraft:music_disc_5"){
          p.addTag("mainhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light6`);
        }
        if(hand.typeId=="minecraft:nether_star"){
          p.addTag("mainhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light11`);
        }
        if(hand.typeId=="minecraft:glow_lichen"){
          p.addTag("mainhand")
          p.runCommandAsync(`execute as @s positioned ~~1~ run function dynamiclights/light6`);
        }
      }
      if(hand){
        if(hand.typeId=="furnicraft:brocha_item"||hand.typeId == "minecraft:black_dye"||hand.typeId == "minecraft:blue_dye"||hand.typeId == "minecraft:brown_dye"||hand.typeId == "minecraft:cyan_dye"||hand.typeId == "minecraft:gray_dye"||hand.typeId == "minecraft:green_dye"||hand.typeId == "minecraft:light_blue_dye"||hand.typeId == "minecraft:light_gray_dye"||hand.typeId == "minecraft:lime_dye"||hand.typeId == "minecraft:magenta_dye"||hand.typeId == "minecraft:orange_dye"||hand.typeId == "minecraft:pink_dye"||hand.typeId == "minecraft:purple_dye"||hand.typeId == "minecraft:red_dye"||hand.typeId == "minecraft:white_dye"||hand.typeId == "minecraft:yellow_dye"){
          p.addTag("paint");
        }
      }
    } 
  }catch(e){

  }
})


world.afterEvents.itemUse.subscribe(use =>{
  let item = use.itemStack;
  let p = use.source;
  let equip = p.getComponent(EntityEquippableComponent.componentId);
  let off = equip.getEquipment(EquipmentSlot.Offhand);
  const b = p.getBlockFromViewDirection({maxDistance: 8})
  if(!b){
    if(item.typeId == "minecraft:bell"||item.typeId == "minecraft:torch"||item.typeId == "minecraft:redstone_torch"||item.typeId == "minecraft:copper_torch"||item.typeId == "minecraft:soul_torch"||item.typeId == "minecraft:sea_pickle"||item.typeId == "minecraft:lantern"||item.typeId == "minecraft:soul_lantern"||item.typeId == "minecraft:copper_lantern"||item.typeId == "furnicraft:stick_with_flower"||item.typeId == "furnicraft:stick_with_leaf"||item.typeId == "furnicraft:umbrella_item"||item.typeId == "minecraft:nether_star"||item.typeId == "minecraft:end_crystal"||item.typeId == "minecraft:blaze_rod"||item.typeId == "minecraft:blaze_powder"||item.typeId == "minecraft:glow_berries"||item.typeId == "minecraft:glowstone_dust"||item.typeId == "minecraft:lava_bucket"||item.typeId == "minecraft:glow_frame"||item.typeId == "minecraft:glow_ink_sac"||item.typeId == "minecraft:glow_lichen"||item.typeId == "minecraft:music_disc_5"||item.typeId == "minecraft:campfire"||item.typeId == "minecraft:soul_campfire"||item.typeId == "minecraft:nether_star"){
      if(off == undefined){
        p.runCommand(`replaceitem entity @s slot.weapon.offhand 0 ${item.typeId} ${item.amount}`)
        p.runCommand(`playsound armor.equip_generic @s ~ ~ ~`)
        equip.setEquipment(EquipmentSlot.Mainhand, undefined)
      }
    }
  }
})

world.afterEvents.itemUse.subscribe(use =>{
  let item = use.itemStack;
  let p = use.source;
  let equip = p.getComponent(EntityEquippableComponent.componentId);
  let off = equip.getEquipment(EquipmentSlot.Head);
  const b = p.getBlockFromViewDirection({maxDistance: 1})
  if(!b){
    if(item.typeId == "furnicraft:master_chief_cosplay"||item.typeId == "furnicraft:demon_wings"||item.typeId == "furnicraft:fairy_wings_item"||item.typeId == "furnicraft:master_chief_cosplay"||item.typeId == "furnicraft:tb3_cosplay"||item.typeId == "furnicraft:gm08_cosplay"||item.typeId == "furnicraft:allay_cosplay"||item.typeId == "furnicraft:raccoon_cosplay"||item.typeId == "furnicraft:fox_cosplay"||item.typeId == "furnicraft:artic_fox_cosplay"||item.typeId == "furnicraft:freddy_cosplay"||item.typeId == "furnicraft:chica_cosplay"||item.typeId == "furnicraft:bonnie_cosplay"||item.typeId == "furnicraft:csm_cosplay"||item.typeId == "furnicraft:miku_cosplay"||item.typeId == "furnicraft:megumin_cosplay"||item.typeId == "furnicraft:mexican_hat_cosplay"||item.typeId == "furnicraft:straw_hat_cosplay"||item.typeId == "furnicraft:robert_toy_item"||item.typeId == "furnicraft:natys_toy_item"||item.typeId == "furnicraft:dragon_wings_cosplay"||item.typeId == "furnicraft:alien_cosplay"||item.typeId == "furnicraft:yandere_one_cosplay"||item.typeId == "furnicraft:yandere_two_cosplay"||item.typeId == "furnicraft:yandere_three_cosplay"){
      if(off == undefined){
        p.runCommand(`replaceitem entity @s slot.armor.head 0 ${item.typeId} ${item.amount}`)
        p.runCommand(`playsound armor.equip_generic @s ~ ~ ~`)
        equip.setEquipment(EquipmentSlot.Mainhand, undefined)
      }
    }
  }
})

world.afterEvents.itemUse.subscribe(use =>{
  let item = use.itemStack;
  let p = use.source;
  let equip = p.getComponent(EntityEquippableComponent.componentId);
  let off = equip.getEquipment(EquipmentSlot.Head);
  const b = p.getBlockFromViewDirection({maxDistance: 8})
  if(!b){
    if(item.typeId == "furnicraft:cone_colors"||item.typeId == "furnicraft:hk_toys"||item.typeId == "furnicraft:umbrellas"||item.typeId == "furnicraft:telescope"||item.typeId == "furnicraft:christmas_tree"||item.typeId == "furnicraft:toilet"||item.typeId == "furnicraft:arrow_target"||item.typeId == "furnicraft:flag_mexico"||item.typeId == "furnicraft:flag_eeuu"||item.typeId == "furnicraft:flag_colombia"||item.typeId == "furnicraft:flag_brasil"||item.typeId == "furnicraft:flag_venezuela"||item.typeId == "furnicraft:flag_reinounido"||item.typeId == "furnicraft:flags_lights"||item.typeId == "furnicraft:earth_globe"||item.typeId == "furnicraft:speakers_one"||item.typeId == "furnicraft:tv_vintage_stripped_log"||item.typeId == "furnicraft:tv_vintage_log"||item.typeId == "minecraft:emerald"||item.typeId == "minecraft:cake"||item.typeId == "minecraft:hay_block"||item.typeId == "minecraft:lit_pumpkin"||item.typeId == "minecraft:glass"||item.typeId == "minecraft:white_stained_glass"){
      if(off == undefined){
        p.runCommand(`replaceitem entity @s slot.armor.head 0 ${item.typeId} ${item.amount}`)
        p.runCommand(`playsound armor.equip_generic @s ~ ~ ~`)
        equip.setEquipment(EquipmentSlot.Mainhand, undefined)
      }
    }
  }
})


world.afterEvents.itemUse.subscribe(use =>{
  let item = use.itemStack;
  let p = use.source;
  let equip = p.getComponent(EntityEquippableComponent.componentId);
  let off = equip.getEquipment(EquipmentSlot.Offhand);
  const b = p.getBlockFromViewDirection({maxDistance: 8})
  if(!b){
    if(item.typeId == "furnicraft:robert_toy"||item.typeId == "furnicraft:natys_toy"||item.typeId == "furnicraft:xime_toy"||item.typeId == "furnicraft:xmvdx"||item.typeId == "furnicraft:juanjo_toy"||item.typeId == "furnicraft:pkchu_toy"||item.typeId == "furnicraft:magnet"||item.typeId == "furnicraft:cape_item"){
      if(off == undefined){
        p.runCommand(`replaceitem entity @s slot.weapon.offhand 0 ${item.typeId} ${item.amount}`)
        p.runCommand(`playsound armor.equip_generic @s ~ ~ ~`)
        equip.setEquipment(EquipmentSlot.Mainhand, undefined)
      }
    }
  }
})


world.afterEvents.itemUse.subscribe(use => {

  const item = use.itemStack;
  const p = use.source;

  if (!item) return;

  const equip = p.getComponent(EntityEquippableComponent.componentId);
  if (!equip) return;

  const main = equip.getEquipment(EquipmentSlot.Mainhand);
  const off = equip.getEquipment(EquipmentSlot.Offhand);

  const b = p.getBlockFromViewDirection({ maxDistance: 8 });

  // Solo si NO está mirando un bloque
  if (!b) {

    if (item.typeId == "minecraft:totem_of_undying" || item.typeId == "minecraft:shield") {

      // 🔁 INTERCAMBIO
      equip.setEquipment(EquipmentSlot.Offhand, main);
      equip.setEquipment(EquipmentSlot.Mainhand, off);

      p.runCommandAsync("playsound armor.equip_generic @s");
    }
  }
});

// 📦 Lista de mochilas permitidas
const BACKPACKS = [
  "furnicraft:backpack_black_cherry_item",
  "furnicraft:backpack_white_cherry_item",
  "furnicraft:backpack_cmr_item",
  "furnicraft:backpack_raccoon_item",
  "furnicraft:backpack_fox_item",
  "furnicraft:backpack_artic_fox_item",
  "furnicraft:backpack_white_item",
  "furnicraft:backpack_silver_item",
  "furnicraft:backpack_gray_item",
  "furnicraft:backpack_black_item",
  "furnicraft:backpack_brown_item",
  "furnicraft:backpack_red_item",
  "furnicraft:backpack_orange_item",
  "furnicraft:backpack_yellow_item",
  "furnicraft:backpack_lime_item",
  "furnicraft:backpack_green_item",
  "furnicraft:backpack_cyan_item",
  "furnicraft:backpack_lightblue_item",
  "furnicraft:backpack_blue_item",
  "furnicraft:backpack_purple_item",
  "furnicraft:backpack_magenta_item",
  "furnicraft:backpack_pink_item"
];

world.afterEvents.itemUse.subscribe(use => {

  const item = use.itemStack;
  const p = use.source;

  if (!item) return;

  const equip = p.getComponent(EntityEquippableComponent.componentId);
  if (!equip) return;

  const main = equip.getEquipment(EquipmentSlot.Mainhand);
  const off = equip.getEquipment(EquipmentSlot.Offhand);

  const b = p.getBlockFromViewDirection({ maxDistance: 8 });

  // 👀 Solo si NO está mirando un bloque
  if (!b) {

    // 🔎 Verifica si el item está en la lista
    if (BACKPACKS.includes(item.typeId)) {

      // 🔁 Intercambio
      equip.setEquipment(EquipmentSlot.Offhand, main);
      equip.setEquipment(EquipmentSlot.Mainhand, off);

      p.runCommandAsync("playsound armor.equip_generic @s");
    }
  }
});
# Furnicraft - Error Fix & Cleanup

A comprehensive error fix and cleanup pass for **Furnicraft**, a massive furniture addon for **Minecraft Bedrock Edition** with hundreds of furniture blocks, entities, items, cosplays, backpacks, and interactive features.

Originally created by **ROBERTGAMER69** (Furnicraft v26.4.1). This cleanup fixes all 192 content log errors and eliminates thousands of warnings without changing gameplay.

## What Was Fixed

### Content Log: 192 Errors → 0

#### JavaScript Script Fixes
- Fixed 2 duplicate custom component registrations (`furnicraft:arcade_sound`, `furnicraft:material_chiseled_quartz_block`) that caused silent overwrites
- Fixed `getLore` API casing in `dynamiclights.js` (`getlore` → `getLore`)
- Fixed undefined variable `index` and wrong method `selectedSlotIndex.setItem()` in all 22 backpack scripts
- Added missing `return false` in `hasEquipmentSlot()` utility function

#### Block JSON Fixes
- Fixed 3 structurally broken JSON files (`glass_panel_three`, `culling_block`, `guitarra` render controller)
- Unified mixed render methods across 194 block files (Bedrock requires all `material_instances` in a block to use the same `render_method`)
- Fixed collision/selection boxes exceeding Bedrock limits in 28 blocks (stairs, barrels, castle_sand, foosball_table, guitars, skeleton poses)
- Fixed geometry references: `geometry.windows_roof` → `_one`/`_two` (18 blocks), `geometry.stairs_normal_three` → `_one` (6 blocks)
- Fixed bone name `esquina` → `escalera` in 8 bridge blocks
- Removed invalid `bone_visibility` entries for non-existent bones (wall shelves, cinema_camera, hk_toys, paintings)
- Removed deprecated `minecraft:unit_cube` from 11 blocks and `minecraft:armor` from 2 items
- Added missing `minecraft:tick` component to crafting_table block
- Fixed item catalog group conflicts (void_barrel, log_bridge, telescope, gifts)

#### Entity Fixes
- Replaced deprecated `run_command` with `queue_command` in 10 sit/ride entity events
- Moved `furnicraft:despawn` from wrong JSON level into `events` object in 7 entity files
- Fixed `geometry.Columpio_entity2` case sensitivity → `geometry.columpio_entity2`

#### Resource Pack Fixes
- Fixed villager animation Molang (`global.anim_time` → `query.anim_time`, `query.walk_position` → `query.modified_distance_moved`)
- Fixed cosplays render controller geometry schema (array → string)
- Fixed umbrella attachable geometry reference (`geometry.umbrella` → `geometry.umbrella_mainhand`)
- Added 4 missing texture entries to `terrain_texture.json` (`mbig_oak`, `fhamburgesa`, `rainbow_leds`, `display`)
- Removed invalid piglin `jealous` sound event (not a valid `LevelSoundEvent`)
- Removed missing `act:elytra_trails` particle reference from elytra attachable
- Removed 5 orphan entries from `blocks.json` (rose gold blocks, red_planks)

#### Orphan Cleanup
- Deleted stale Blockbench model export (`katana.json` — correct file is `katanna.json`)
- Deleted 2 orphan golden_rose_shield attachable files (abandoned feature, no BP item or geometry)
- Deleted sf_afm:shelf entity and render controller (leftover from foreign addon merge)
- Deleted 9 broken recipe files referencing non-existent items
- Deleted 3 stale `.mcfunction` files (`sound`, `smarried`, `umbrella`)

### Warnings Reduced (~4000 → ~850)

- Removed deprecated `events` field from 68 item files
- Removed 33 unused custom component references from block/item files
- Removed 26 unused component registrations from 11 script files
- Cleaned up crafting catalog (removed 13 missing item references, duplicate `cone_colors` group)
- Removed invalid `nada.json` loot table references from 10 blocks
- Fixed lang file formatting across all 29 locales (comment syntax, missing keys, dead keys)
- Added missing translation keys (`dcs_text.name`, `action.interact.backpackrot`) to all locales
- Remaining warnings are recipe duplicate ingredients (~840, by design for the furnicraft crafting system)

## Requirements

- Minecraft Bedrock Edition **1.21.0** or later

## Installation

Download the `.mcaddon` file from [Releases](../../releases) and open it with Minecraft. Both the Behavior Pack and Resource Pack will be imported automatically.

## Building

```bash
bun run build    # Creates dist/furnicraft_v26.4.1.mcaddon
bun run deploy   # Copies to Minecraft development packs folder
```

## Credits

- **ROBERTGAMER69** - Original addon creator ([Twitter](https://twitter.com/ROBERTGAMER69), [YouTube](https://youtube.com/ROBERTGAMER69), [Patreon](https://patreon.com/ROBERTGAMER69))

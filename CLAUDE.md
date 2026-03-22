# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Furnicraft is a Minecraft Bedrock Edition add-on (behavior pack + resource pack) that adds hundreds of furniture blocks, entities, and items to the game. It uses the `@minecraft/server` scripting API (v1.14.0) with JavaScript and targets Bedrock engine version 1.21.0+. Author: ROBERTGAMER69. Pack version: 26.4.1.

## Architecture

The add-on follows the standard Bedrock add-on two-pack structure:

- **BP/** — Behavior Pack: game logic, block/entity/item definitions, scripts, recipes, loot tables, trading, functions, structures
- **RP/** — Resource Pack: models, textures, animations, render controllers, sounds, UI, particles, attachables

### Scripting

Entry point: `BP/scripts/furnimain.js` — imports all feature modules from `BP/scripts/furnicraft/`.

Each script module registers custom block components via `world.beforeEvents.worldInitialize` using `blockComponentRegistry.registerCustomComponent()`. Modules are organized by furniture category (chairs, tables, lights, kitchen, etc.).

Shared utility functions live in `BP/scripts/furnicraft/functions.js` — inventory checks, equipment handling, durability management, item amount updates.

Backpack scripts are in `BP/scripts/furnicraft/backpacks/` — one file per color/variant.

### Block Definitions

All block JSON files are under `BP/blocks/furniture/`, organized by category subdirectories (armchairs, bar, bathroom, beds, bridges, christmas, concerts, kitchen, etc.).

Blocks use format_version `1.20.80` and commonly define:
- `minecraft:placement_direction` trait for cardinal direction rotation
- Custom states prefixed with `furnicraft:` (e.g., `furnicraft:colors`, `furnicraft:interact`, directional states)
- Custom block components registered in scripts (e.g., `furnicraft:open`, `furnicraft:close`)
- Material instances referencing textures by shortname

### Entities

Entity definitions in `BP/entities/furnicraft/` are organized by feature: backpacks, concerts, emotes, interactions (chests, trading), NPCs, smart horn, spawns.

### Resource Pack Key Files

- `RP/models/blocks/furnicraft/` — block geometry models (JSON)
- `RP/models/entity/` — entity geometry (cosplays, emotes, backpacks, umbrellas)
- `RP/textures/` — all texture assets
- `RP/sounds.json` — sound definitions
- `RP/blocks.json` — block texture mappings
- `RP/ui/` — custom UI screens (chest, backpack, NPC dialog, how-to-play)

### Commands

`BP/functions/` contains `.mcfunction` files for in-game commands: camera controls, dynamic lighting levels, emotes, config toggles (day/weather), concert screens.

## Development

This is a Minecraft Bedrock add-on — there is no build system, package manager, or test framework. Development is done by editing JSON definitions and JavaScript scripts directly, then loading the packs in Minecraft Bedrock Edition.

To test changes, place the BP and RP folders in the Bedrock `development_behavior_packs` and `development_resource_packs` directories and load them in a world.

## Conventions

- Block/item identifiers use the `furnicraft:` namespace prefix
- Custom block states use the `furnicraft:` prefix
- Color variants use a standard 16-color set: white, silver, gray, black, brown, red, orange, yellow, lime, green, cyan, lightblue, blue, purple, magenta, pink
- Material variants (wood types, stone types) are handled via block states and permutations
- Scripts use ES module imports; each feature module is self-contained
- Some variable names and comments are in Spanish (e.g., `resbaladillas` = slides, `mesas` = tables, `lamparas` = lamps)

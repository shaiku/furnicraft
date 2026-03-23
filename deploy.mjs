import { cpSync, rmSync } from "fs";
import { join } from "path";

const mojang = join(
  process.env.APPDATA,
  "Minecraft Bedrock/Users/Shared/games/com.mojang"
);

const bpDest = join(mojang, "development_behavior_packs/furnicraft_bp");
const rpDest = join(mojang, "development_resource_packs/furnicraft_rp");

// Remove old copies
try { rmSync(bpDest, { recursive: true }); } catch {}
try { rmSync(rpDest, { recursive: true }); } catch {}

// Copy fresh
cpSync("BP", bpDest, { recursive: true });
cpSync("RP", rpDest, { recursive: true });

console.log("Deployed BP →", bpDest);
console.log("Deployed RP →", rpDest);

import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

const assets = readdirSync("dist/assets").sort().join(",");
const id = createHash("sha256").update(assets).digest("hex").slice(0, 10);
const path = "dist/sw.js";
const src = readFileSync(path, "utf8");
const out = src.replace(/const CACHE = "[^"]*";/, `const CACHE = "groundwork-${id}";`);
if (out === src) {
  console.error("stamp-sw: cache line not found, sw.js left unchanged");
  process.exit(1);
}
writeFileSync(path, out);
console.log(`stamp-sw: cache groundwork-${id}`);

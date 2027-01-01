// Phase 01 showroom backgrounds are stored as base64 text in
// assets/showroom/ because the GitHub connector used to push this
// branch only supports UTF-8 text files. This script (run via the
// predev/prebuild npm hooks) restores the real WebP files into
// public/images/showroom/ before Next.js starts.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const sourceDir = join(root, "assets", "showroom");
const targetDir = join(root, "public", "images", "showroom");

mkdirSync(targetDir, { recursive: true });

for (const file of readdirSync(sourceDir)) {
  if (!file.endsWith(".webp.b64")) continue;
  const encoded = readFileSync(join(sourceDir, file), "utf8");
  const target = join(targetDir, file.replace(/\.b64$/, ""));
  writeFileSync(target, Buffer.from(encoded, "base64"));
  console.log(`showroom: decoded ${file} -> public/images/showroom/${file.replace(/\.b64$/, "")}`);
}

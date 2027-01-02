// Generated imagery is stored as base64 text under assets/ because
// the GitHub connector used to push these branches only supports
// UTF-8 text files. This script (run via the predev/prebuild npm
// hooks) restores the real WebP files into public/images/ before
// Next.js starts.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

// [assets subdir, public/images subdir]
const pairs = [
  ["showroom", "showroom"], // Phase 01 showroom backgrounds
  ["order", "order"], // Phase 04 closed-parcel illustration
];

for (const [assetDir, publicDir] of pairs) {
  const sourceDir = join(root, "assets", assetDir);
  const targetDir = join(root, "public", "images", publicDir);
  if (!existsSync(sourceDir)) continue;
  mkdirSync(targetDir, { recursive: true });

  for (const file of readdirSync(sourceDir)) {
    if (!file.endsWith(".webp.b64")) continue;
    const encoded = readFileSync(join(sourceDir, file), "utf8");
    const target = join(targetDir, file.replace(/\.b64$/, ""));
    writeFileSync(target, Buffer.from(encoded, "base64"));
    console.log(`images: decoded assets/${assetDir}/${file} -> public/images/${publicDir}/${file.replace(/\.b64$/, "")}`);
  }
}

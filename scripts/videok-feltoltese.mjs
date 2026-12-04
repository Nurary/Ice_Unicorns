#!/usr/bin/env node
// ===== Gólvideók feltöltése (Cloudflare R2) =====
//
// A kivágott gólklipeket (~/Movies/IceUnicorns-golok/<meccs>/<NN-név-pp-mm>.mp4)
// tölti fel egy R2 bucketba, ugyanabban a mappaszerkezetben. Az élő oldal a
// statisztika.js VIDEO_KULSO címéről játssza le őket.
//
//   node scripts/videok-feltoltese.mjs           → feltöltés (csak az új / változott fájlok)
//   node scripts/videok-feltoltese.mjs --proba   → csak kiírja, mit töltene fel
//
// Egyszeri beállítás:
//   1. Cloudflare → R2 → bucket létrehozása (pl. iceunicorns-2026-2027-season-golok).
//      Settings → Public access: r2.dev cím, vagy saját domain
//      (pl. videok.iceunicorns.hu). Ez a cím kerül a VIDEO_KULSO-ba.
//   2. R2 → Manage API tokens → „Object Read & Write” token erre a bucketre.
//   3. brew install rclone, majd `rclone config`:
//        név: r2, típus: s3, provider: Cloudflare,
//        access_key_id / secret_access_key: a tokenből,
//        endpoint: https://<account-id>.r2.cloudflarestorage.com
//      (A kulcsok az rclone saját beállításában maradnak, a repóba nem kerülnek.)
//
// Más forrás vagy cél:  VIDEO_FORRAS=/út/a/mappához VIDEO_CEL=r2:masik-bucket node scripts/…
//
// A klipek az MJSZ közvetítéséből vannak – nyilvános feltöltés előtt kérjetek
// engedélyt az MJSZ-től.

import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const FORRAS = process.env.VIDEO_FORRAS || join(homedir(), "Movies", "IceUnicorns-golok");
const CEL = process.env.VIDEO_CEL || "r2:iceunicorns-2026-2027-season-golok";
const PROBA = process.argv.includes("--proba");

if (!existsSync(FORRAS)) {
  console.error(`Nincs meg a forrásmappa: ${FORRAS}`);
  process.exit(1);
}
if (spawnSync("rclone", ["version"], { stdio: "ignore" }).status !== 0) {
  console.error("Az rclone nincs telepítve: brew install rclone, majd rclone config (lásd a fájl elején).");
  process.exit(1);
}

const args = [
  "copy",
  FORRAS,
  CEL,
  "--include", "*/*.mp4",
  // Újravágott klip ugyanazzal a névvel is frissüljön egy napon belül
  "--header-upload", "Cache-Control: public, max-age=86400",
  "--header-upload", "Content-Type: video/mp4",
  "--progress",
];
if (PROBA) args.push("--dry-run");

console.log(`${PROBA ? "[próba] " : ""}${FORRAS} → ${CEL}`);
const r = spawnSync("rclone", args, { stdio: "inherit" });
process.exit(r.status ?? 1);

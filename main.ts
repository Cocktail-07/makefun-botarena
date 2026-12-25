// BotArena — Sealed-Bid Duel Arena — make.fun entrypoint (Node 22+).
// Copies game/ and screenshots/ to the output dir and writes dossier.json.
// NOTE: vendor/makefun-game.ts from the competition kit starter was not
// available when this package was prepared; copy it unchanged from the kit
// and switch dossier writing to its buildDossier() before submitting.
import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || join(here, "out");
mkdirSync(out, { recursive: true });
for (const dir of ["game", "screenshots"]) {
  const src = join(here, dir);
  if (existsSync(src)) cpSync(src, join(out, dir), { recursive: true });
}
const shots = existsSync(join(here, "screenshots"))
  ? readdirSync(join(here, "screenshots")).filter((f) => /\.(png|jpe?g|webp)$/i.test(f)).sort()
  : [];
const dossier = {
  title: 'BotArena — Sealed-Bid Duel Arena',
  description: 'Deterministic sealed-bid delivery-order duel arena: 5 built-in bots, live duel, replay with seed+log hash, round-robin leaderboard, version comparison, developer page with JSON export/import. Static files, no network.',
  entry: "game/index.html",
  screenshots: shots.map((f) => "screenshots/" + f),
};
writeFileSync(join(out, "dossier.json"), JSON.stringify(dossier, null, 2) + "\n");
console.log(JSON.stringify(dossier));

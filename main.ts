// BotArena — Sealed-Bid Duel Arena — make.fun entrypoint (Node 22+).
// Rules: 30 delivery orders contested over 2 seat-swapped legs; capacity 24,
// cost 3 per unit, lowest valid bid wins each order, seat A wins ties.
// Includes 5 deterministic reference bots and 5 views (Arena, Replay,
// Leaderboard, Version comparison, Developer with JSON import/export);
// the same seed reproduces the same log, verified by its hash.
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
  description: 'Deterministic sealed-bid delivery-order duel arena: 30 orders over 2 seat-swapped legs, capacity 24, cost 3/unit, lowest valid bid wins (seat A wins ties), 5 reference bots, 5 views (Arena, Replay, Leaderboard, Version comparison, Developer with JSON import/export), same seed reproduces the same hashed log. Static files, no network.',
  entry: "game/index.html",
  screenshots: shots.map((f) => "screenshots/" + f),
};
writeFileSync(join(out, "dossier.json"), JSON.stringify(dossier, null, 2) + "\n");
console.log(JSON.stringify(dossier));

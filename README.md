[![make.fun](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)
[![rank](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/Cocktail-07/makefun-botarena/rank.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)
[![reward](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/Cocktail-07/makefun-botarena/reward.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)

# BotArena — Sealed-Bid Duel Arena

A complete browser app where autonomous bot strategies compete in replayable
sealed-bid delivery-order duels: 30 orders (size 1–5, ceiling 8–28), 24
capacity each, cost 3/unit, lowest valid bid wins, seat A wins ties, every
sequence played twice with seats swapped.

## Open the app
Open `game/index.html` in desktop Chrome (static, no network, no build step),
or run `node main.ts` to copy `game/` + `screenshots/` to
`$MAKEFUN_OUTPUT_DIR`/`./out` and write `dossier.json`.

Screens: Arena (live duel, play/pause/step), Replay (seed + duel-log hash,
step through every order with win/loss reasons), Leaderboard (round-robin,
3/1/0 league points, average score), Version comparison (Sprint vs
Sprint-v2 vs three opponents on shared seeds, changed orders listed),
Developer page (bot interface, JSON export/import).

## Bot interface
A bot is `bot(state) -> integer bid | null` with
`state = {order:{size,ceiling}, capacity, oppCapacity, ordersLeft, score,
oppScore, seat, seed, index}`. Built-ins: Sprint, Marge, Taktik, Zufall-fix
(seeded), Sprint-v2. Add a bot by adding an entry to `BOTS` in
`game/index.html`. Same seed + same bots always produce the same duel log.

Entered for make.fun's BotArena bounty ($28 USDC, free to enter). MIT.

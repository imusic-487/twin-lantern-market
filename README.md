# Twin Lantern Market — Spot the Difference

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/imusic-487/twin-lantern-market/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/imusic-487/twin-lantern-market/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

Two pictures, almost twins. Seven little lies hide between them — find them all.

A spot-the-difference game with three hand-drawn-by-code scenes, each shown as a
pair of near-identical canvas pictures with exactly **7 differences**:

1. **Night Market** — lantern strings, striped stalls, a rooftop cat, a crescent moon.
2. **Moon Garden** — an observatory with a telescope, a fruit tree, flower beds, a bench.
3. **Mountain Village** — snowy peaks, cottages, a bridge over a stream, a goat.

Every scene is drawn procedurally with canvas shapes (no image assets, no
network), deterministically, so the twins differ *only* where the seven
differences say they do: missing or extra objects, colour changes, a changed
glyph, a changed shape.

## How to play

- **Mouse:** click either picture where the two disagree. A correct guess rings
  the spot on **both** pictures and counts down the big "Differences left"
  counter (with progress dots). A wrong guess shakes the picture, shows a red
  ✗, costs 40 points and adds 5 seconds.
- **Keyboard:** arrow keys move the reticle, `Enter`/`Space` marks, `Tab`
  switches picture, `H` uses a hint (a pulsing ring, −75 points, 3 per round),
  `R` restarts, `1`–`3` jump between rounds.
- Scoring: +150 per find, streak bonuses from three finds in a row, and a time
  bonus when a round is solved. The win overlay shows your time, mistakes and
  score, then moves to the next round.

## How to run

Open `game/index.html` in a desktop browser — that's it. No build step, no
server, no network; all code and art live in that one file.

To produce the make.fun entry bundle (copies `game/` and `screenshots/` to the
output directory and writes `dossier.json`):

```sh
node main.ts            # writes to /output, or $MAKEFUN_OUTPUT_DIR if set
```

Requires Node 22+. `vendor/makefun-game.ts` is the make.fun kit library,
included unchanged.

## Screenshots

`screenshots/` holds real browser renders of the three rounds mid-game
(`?shot=1`, `?shot=2`, `?shot=3` preset those states), each with found
differences ringed on both panels and several still to find.

## License

MIT — see [LICENSE](LICENSE).

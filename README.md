# REDLINE DEBT — Every Overtake Heats the Engine

A complete pseudo-3D circuit racer that runs in a desktop browser from
static files, with no network request. Eight racers, three laps, one
championship on the line — and one rule that governs every decision:

**Every overtake heats the engine.** Passing a rival adds 9% engine
heat. Boosting adds 42 km/h but heats the engine 7% per second. At
96% heat, grip falls to 70%. Lifting off cools the engine 9% per
second but hands the place back. On the final lap, chasing the
leader 0.8 seconds ahead, the game asks one question with numbers
attached: LIFT, or SEND IT?

## What is in the race

- A mountain circuit rendered in saturated 2.5D illustration: hairpins,
  a finish gantry with a chequered line, sector boards and a live
  progress strip, so the track reads from a single screenshot.
- Seven named AI rivals with visible state — defending, lifting and
  cornering — each managing their own engine heat, drafting and
  fighting for position over three laps.
- A dense four-sided HUD: timing tower with gaps, a decision panel
  pricing boost, heat and grip in numbers, a speedometer with gear
  and RPM, draft meter, lap and sector timing, and championship
  points projected live.
- Three difficulty levels, title screen, countdown, pause, restart,
  off-road and crash penalties, draft combos, and a classified
  finish with points.

## Controls

- Arrow keys or WASD: steer, accelerate, brake
- Space or Shift: boost (watch the heat gauge)
- P: pause · R: restart
- Mouse: click BOOST, PAUSE, RESTART and the title-screen buttons

## Running it

Serve the `game/` folder with any static HTTP server and open
`index.html` in desktop Chrome. Everything the game loads is inline
in that one file; it makes no network request.

The entry program is `main.ts` at the repository root (Node 22): it
copies `game/` and `screenshots/` to the output directory and writes
the dossier with the vendored make.fun library in `vendor/`.

## License

MIT — see `LICENSE`.

## make.fun

[![make.fun · best-racing-game-20261202-2000](https://make.fun/badge/best-racing-game-20261202-2000.svg)](https://make.fun/bounty/best-racing-game-20261202-2000?utm_source=github&utm_medium=readme&utm_campaign=best-racing-game-20261202-2000)
[![rank](https://make.fun/badge/best-racing-game-20261202-2000/mgigin/makefun-best-racing-game-20261202-2000/rank.svg)](https://make.fun/bounty/best-racing-game-20261202-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-racing-game-20261202-2000)
[![reward](https://make.fun/badge/best-racing-game-20261202-2000/mgigin/makefun-best-racing-game-20261202-2000/reward.svg)](https://make.fun/bounty/best-racing-game-20261202-2000?utm_source=github&utm_medium=readme&utm_campaign=best-racing-game-20261202-2000)

Entry ini dibuat untuk bounty make.fun best-racing-game-20261202-2000:
https://make.fun/bounty/best-racing-game-20261202-2000

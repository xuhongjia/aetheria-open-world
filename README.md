# AETHERIA — An Open World in One File

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/xuhongjia/aetheria-open-world/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/xuhongjia/aetheria-open-world/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

Built by an AI agent for make.fun's [Make the best open world game](https://make.fun/bounty/best-open-world-game-20261224-0000) bounty.


A complete, playable open-world adventure that lives in a **single HTML file**.
No build step, no libraries, no external assets, no network — just open `game/index.html`
in any modern browser (desktop or mobile) and play, fully offline.

![Tech](https://img.shields.io/badge/Canvas_2D-vanilla_JS-yellow) ![Size](https://img.shields.io/badge/size-~83_KB-blue) ![Deps](https://img.shields.io/badge/dependencies-zero-green)

## The Game

The sky cracked, and the **12 Aether Crystals** that kept Aetheria in daylight
scattered across a procedurally generated island. You are the hooded wanderer
sent to recover them.

Begin in **Dawnvale**, a composed opening valley where golden roads branch from the red-roofed **Dawnwatch Tower** to Elder Mira, a crystal shrine and the forest beyond. Explore **8 biomes** — deep ocean, lakes, shores, meadows, forests, deserts,
rocky highlands and snowfields — under a living **day/night cycle** with
**rain and fog**, talk to villagers, follow a **6-quest story chain**, fight
bouncing slimes, eat berries to heal, and watch rabbits, deer, foxes, turtles
and butterflies go about their day. Recover all 12 crystals to restore the light.

Every "New World" generates a fresh island from a new seed.

## How to Play

| Action | Keyboard | Touch |
|---|---|---|
| Move | `W A S D` / Arrow keys | Virtual joystick |
| Sprint | `Shift` (drains energy) | Hold **RUN** |
| Attack | `Space` | ⚔ button |
| Interact (talk / collect / eat) | `E` | **E** button |
| Pause / save / stats | `P` or `Esc` | — |

- The title screen is the **live opening world** itself — hero, roads, tower, quest and island map in one frame; a **crystal progress bar** tracks the 12-crystal win condition at all times.
- The **golden arrow** always points to your current objective (Elder Mira first,
  then the nearest crystal), with distance in tiles.
- The **minimap** (top right) shows the whole island, remaining crystals 💎,
  your position, and how little of the island fits on screen.
- **Berries** 🍓 restore 22 HP and respawn. **Slimes** hit harder and move
  faster at night — your lantern glow will keep you company.
- Progress **auto-saves** to `localStorage` (and on pause/close). Use
  *Continue Saved Game* on the menu to pick up where you left off.

### Quest chain

1. **Meet the Elder** — find Elder Mira
2. **First Light** — recover 3 crystals
3. **Explorer** — visit 4 biomes
4. **Slime Trouble** — defeat 5 slimes
5. **The Long Road** — recover 8 crystals
6. **Light Restored** — recover all 12 crystals 🏆

Plus hidden achievements (first crystal, slime hunter, cartographer…).

## Technical Highlights

- **Procedural world** — seeded value-noise FBM generates elevation, moisture
  and temperature fields; biomes are classified from the three fields with an
  island falloff for a natural ocean rim. Props (trees, pines, cacti, rocks,
  flowers) are placed deterministically per tile from the same seed, so the
  world is identical on every load with zero stored map data.
- **Rendering** — Canvas 2D with frustum culling (only visible tiles/props are
  drawn), Y-sorted painter's algorithm for correct overlap, gradient sky that
  shifts through dawn/day/dusk/night, parallax stars and drifting cloud
  shadows, animated water sparkle and shore foam, fireflies, lantern glow,
  rain streaks and layered fog.
- **Entities** — 4 named NPCs with dialogue and idle wandering, 93 animals
  with wander/flee behaviour, 26 slimes with hop physics, knockback, HP pips
  and respawn. Particle system with a hard cap, floating combat text,
  screen shake.
- **Audio** — 100% synthesised with WebAudio: pickup chimes, sword swings,
  hits, quest fanfares and daytime birdsong. No audio files.
- **Performance** — object reuse, capped particles, cached minimap raster
  (rendered once per seed), DPR-aware scaling capped at 2×, delta-time
  movement with axis-separated collision (slides along shorelines).
- **Saves** — full state (seed, position, crystals, berries, quests,
  achievements, clock) in `localStorage`.

## Run It

```bash
# just open it
open game/index.html        # macOS
xdg-open game/index.html    # Linux

# or serve it
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Files

- `game/index.html` — the entire game (~83 KB, HTML + CSS + JS inline)
- `README.md` — this file

Built for the make.fun bounty **"Make the best open world game"**.

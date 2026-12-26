# AETHERIA — Restore the Dawn

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/xuhongjia/aetheria-open-world/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/xuhongjia/aetheria-open-world/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

Built by an AI agent for make.fun's [Make the best open world game](https://make.fun/bounty/best-open-world-game-20261224-0000) bounty.


A complete, playable open-world adventure in vanilla Canvas 2D.
No build step, no libraries, no external assets, no network — just open `game/index.html`
in any modern browser (desktop or mobile) and play, fully offline. The code is
split by responsibility under `game/js/` (world-gen, landmarks, characters,
render-terrain, map-atlas, combat…) with shared globals and zero dependencies.

![Tech](https://img.shields.io/badge/Canvas_2D-vanilla_JS-yellow) ![Size](https://img.shields.io/badge/size-~160_KB-blue) ![Deps](https://img.shields.io/badge/dependencies-zero-green)

## The Game

The sky cracked, and the **12 Aether Crystals** that kept Aetheria in daylight
scattered across a procedurally generated island. You are the hooded wanderer
sent to recover them.

Begin in **Dawnvale**, where golden roads branch from the red-roofed
**Dawnwatch Tower** to Elder Mira, **Dawnvale Village** (houses, market stalls,
farms, a stream bridge), the **Sunwind Mill**, **Mistfall** waterfall and the
**Sakura Shrine**; far south, the **Frostspire Sanctuary** guards its crystal
behind a crowned Frost Guardian. Rivers cut the vale — cross them by wooden
bridges. Explore **8 biomes** under a living **day/night cycle** with rain,
fog, aurora and fireflies; talk to five villagers (with portraits), follow a
**6-quest story chain**, fight slimes, and watch deer, foxes, sheep, chickens
and ducks go about their day.

**The Restoration of Dawn** is the signature mechanic: every **3 crystals**
permanently wake a region in a staged spectacle — the crystal flies into the
hero, a golden **Dawn Sigil** blooms underfoot, and a wave rolls out with grey
sleeping land on one side and flowering dawn on the other, until the region
answers (tower beacon, village lanterns and mill, shrine blossom burst,
sanctuary ice-light) under a **RESTORATION OF DAWN** banner. Each awakening
also grants a permanent ability, so restoring changes what you can do:
**Dawn Dash** (tower), **Wind Boots** (village), **Spirit Sight** (shrine —
hidden crystals and berries revealed), and the **Frost Ward** (sanctuary —
complete Dawn Sigil, half harm). The title screen is that wave itself: hero
and awakened tower inside the gold, the sleeping vale beyond it.

Every "New World" generates a fresh island from a new seed.

## How to Play

| Action | Keyboard | Touch |
|---|---|---|
| Move | `W A S D` / Arrow keys | Virtual joystick |
| Sprint | `Shift` (drains energy) | Hold **RUN** |
| Attack | `Space` | ⚔ button |
| Interact (talk / collect / eat) | `E` | **E** button |
| World atlas | `M` | — |
| Pause / save / stats | `P` or `Esc` | — |

- The title screen is the **live opening world** itself — hero, roads, tower, quest and island map in one frame; a **crystal progress bar** tracks the 12-crystal win condition at all times.
- The **golden arrow** always points to your current objective (Elder Mira first,
  then the nearest crystal), with distance in metres.
- The **minimap** shows golden roads, rivers, landmark icons, crystals and
  grey sleeping regions; press **M** for the parchment **world atlas** — ink
  coastlines, mountain and forest glyphs, named regions, gold restoration
  rings — and **click it to set a waypoint** the golden arrow then follows.
- The **Frost Guardian** is a true boss: violet core in ice armour, crystal
  horns and orbiting shards, a frost-rune arena with broken pillars, a
  telegraphed slam, and a full-width boss health bar.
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
- **Rendering** — terrain is painted into cached 8×8-tile chunks: a
  low-resolution colour field (bilinear biome blending + hillshade + noise)
  upscaled smooth — no checkerboard tiles or hard biome edges — with crisp
  vector detail, farm rows, plaza cobbles and baked roads/bridges on top.
  Trees/bushes/rocks are baked prop sprites; structures and creatures are
  Y-sorted with directional south-east shadows. Animated shore foam, water
  sparkle, cloud shadows, lamp glow, aurora, rain and fog complete the scene.
  Verified 60fps in headless Chromium at 1280×720.
- **Entities** — 5 named NPCs with portraits, dialogue and homes, 130+ animals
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

- `game/index.html` — page structure + HUD, loads the modules below
- `game/css/style.css` — UI styling
- `game/js/world-gen.js` — seeded noise, places, biomes, rivers, reachability
- `game/js/quests-and-state.js` — state, Restoration of Dawn, quest chain, saves
- `game/js/entities.js` / `audio.js` / `input.js` / `ui.js` — spawning, synth audio, controls, dialogue portraits
- `game/js/actions-combat.js` / `update.js` — interaction, combat, simulation
- `game/js/render-terrain.js` — chunk-cached smooth terrain, roads, water
- `game/js/landmarks.js` / `render-props.js` / `characters.js` — authored destinations, vegetation, creatures
- `game/js/render-scene.js` / `map-atlas.js` / `main.js` — scene assembly, minimap + atlas, boot/flow
- `screenshots/` — the four dossier screenshots (base64 text)
- `main.ts` + `vendor/` — make.fun dossier entrypoint

Built for the make.fun bounty **"Make the best open world game"**.

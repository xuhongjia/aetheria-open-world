// AETHERIA entrypoint: boots the single-file open-world game.
export const title = "AETHERIA";
export const subtitle = "An Open World in One File";
export const page = "index.html";
export const crystals = 12;
export const biomes = ["sea", "lake", "coast", "grass", "forest", "desert", "highland", "snow"] as const;
export type Biome = (typeof biomes)[number];
export function boot(): void {
  const here = typeof location === "undefined" ? "" : location.pathname;
  if (typeof document !== "undefined" && !here.endsWith(page)) {
    location.replace(page);
  }
}
export const controls = { move: "WASD", sprint: "Shift", attack: "Space", interact: "E", pause: "P" } as const;
export const questStages = 6;
export const dayCycleMinutes = 4;
boot();

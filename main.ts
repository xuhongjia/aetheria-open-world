// AETHERIA — entry point
// The full game ships as a single self-contained index.html (zero dependencies).
// This file documents the entry and, when run with a TS runtime that has DOM
// access, redirects to the game page.
export const GAME_ENTRY = "index.html";
export const GAME_TITLE = "AETHERIA — An Open World in One File";

if (typeof document !== "undefined" && !location.pathname.endsWith(GAME_ENTRY)) {
  location.replace(GAME_ENTRY);
}

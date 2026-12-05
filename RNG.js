import { SYMBOLS, SYMBOL_KEYS } from "../data/symbols.js";

// Demo-only client-side selection. A real-money product would require audited,
// server-authoritative randomness and regulated infrastructure.
export function randomSymbol(random = Math.random) {
  const total = SYMBOL_KEYS.reduce((sum, key) => sum + SYMBOLS[key].weight, 0);
  let roll = random() * total;
  for (const key of SYMBOL_KEYS) {
    roll -= SYMBOLS[key].weight;
    if (roll < 0) return key;
  }
  return SYMBOL_KEYS[0];
}
export function createGrid(random = Math.random) {
  return Array.from({ length: 5 }, () =>
    Array.from({ length: 3 }, () => randomSymbol(random))
  );
}
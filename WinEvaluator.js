import { PAYLINES } from "../data/paylines.js";
import { SYMBOLS } from "../data/symbols.js";

export function evaluateGrid(grid, bet) {
  const wins = [];
  let total = 0;
  for (let lineIndex = 0; lineIndex < PAYLINES.length; lineIndex++) {
    const rows = PAYLINES[lineIndex];
    const line = rows.map((row, reel) => grid[reel][row]);
    const firstRegular = line.find(key => key !== "wild" && key !== "scatter");
    if (!firstRegular) continue;
    let count = 0;
    for (const key of line) {
      if (key === firstRegular || key === "wild") count++;
      else break;
    }
    if (count >= 3) {
      const amount = Math.round(bet * SYMBOLS[firstRegular].payout * (count - 2));
      total += amount;
      wins.push({ lineIndex, symbol: firstRegular, count, amount, rows });
    }
  }
  const scatterCount = grid.flat().filter(key => key === "scatter").length;
  const scatterBonus = scatterCount >= 3 ? bet * 5 : 0;
  total += scatterBonus;
  return { wins, total, scatterCount, scatterBonus };
}
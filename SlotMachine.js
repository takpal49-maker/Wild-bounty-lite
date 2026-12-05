import { createGrid } from "./RNG.js";
import { evaluateGrid } from "./WinEvaluator.js";

export class SlotMachine {
  constructor({ credits, bet }) {
    this.credits = credits;
    this.bet = bet;
  }
  spin() {
    if (this.credits < this.bet) throw new Error("Not enough virtual credits.");
    this.credits -= this.bet;
    const grid = createGrid();
    const result = evaluateGrid(grid, this.bet);
    this.credits += result.total;
    return { grid, ...result, credits: this.credits };
  }
}
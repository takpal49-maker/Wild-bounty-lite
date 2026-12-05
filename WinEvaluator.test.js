import { describe, it, expect } from "vitest";
import { evaluateGrid } from "../src/game/WinEvaluator.js";

describe("evaluateGrid", () => {
  it("pays a five-symbol horizontal line", () => {
    const grid = Array.from({ length: 5 }, () => ["sheriff","hat","boot"]);
    const result = evaluateGrid(grid, 10);
    expect(result.total).toBeGreaterThan(0);
    expect(result.wins.length).toBeGreaterThan(0);
  });
  it("awards a scatter bonus for three scatters", () => {
    const grid = [
      ["scatter","hat","boot"], ["sheriff","scatter","boot"],
      ["hat","sheriff","scatter"], ["gold","horse","hat"],
      ["whiskey","boot","sheriff"]
    ];
    expect(evaluateGrid(grid, 10).scatterBonus).toBe(50);
  });
});
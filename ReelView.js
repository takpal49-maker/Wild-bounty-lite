import { SYMBOLS } from "../data/symbols.js";
import { gsap } from "gsap";

export class ReelView {
  constructor(root) {
    this.root = root;
    this.cells = [];
    this.root.innerHTML = "";
    for (let reel = 0; reel < 5; reel++) {
      const column = document.createElement("div");
      column.className = "reel";
      for (let row = 0; row < 3; row++) {
        const cell = document.createElement("div");
        cell.className = "symbol";
        cell.textContent = "★";
        column.appendChild(cell);
        this.cells.push(cell);
      }
      this.root.appendChild(column);
    }
    this.render([
      ["sheriff","hat","boot"],["horse","gold","whiskey"],
      ["hat","sheriff","boot"],["gold","horse","hat"],["whiskey","boot","sheriff"]
    ]);
  }
  render(grid) {
    this.cells.forEach((cell, index) => {
      const reel = Math.floor(index / 3);
      const row = index % 3;
      const key = grid[reel][row];
      cell.textContent = SYMBOLS[key].icon;
      cell.title = SYMBOLS[key].label;
      cell.className = `symbol ${key === "wild" ? "wild" : ""} ${key === "scatter" ? "scatter" : ""}`;
    });
  }
  async spinTo(grid, duration = 1.15) {
    this.cells.forEach((cell, index) => {
      const reel = Math.floor(index / 3);
      const row = index % 3;
      cell.classList.remove("win");
      gsap.to(cell, { y: -12, opacity: .55, duration: .12, repeat: 2, yoyo: true,
        delay: reel * .09, ease: "power1.inOut" });
      cell.dataset.final = grid[reel][row];
    });
    await new Promise(resolve => setTimeout(resolve, duration * 1000));
    this.render(grid);
    gsap.fromTo(this.cells, { y: -18, opacity: .5 }, {
      y: 0, opacity: 1, duration: .28, stagger: .025, ease: "back.out(1.8)"
    });
  }
  highlightWins(wins) {
    wins.forEach(win => {
      win.rows.forEach((row, reel) => {
        this.cells[reel * 3 + row]?.classList.add("win");
      });
    });
  }
}
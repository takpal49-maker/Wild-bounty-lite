import { GAME_CONFIG } from "../data/gameConfig.js";
import { SlotMachine } from "../game/SlotMachine.js";
import { ReelView } from "../ui/ReelView.js";
import { AudioManager } from "../audio/AudioManager.js";

export class Game {
  constructor() {
    this.machine = new SlotMachine({
      credits: GAME_CONFIG.startingCredits,
      bet: GAME_CONFIG.defaultBet
    });
    this.reels = new ReelView(document.querySelector("#reels"));
    this.audio = new AudioManager();
    this.busy = false;
    this.lastWin = 0;
    this.bindUI();
    this.updateHUD();
  }
  bindUI() {
    document.querySelector("#spin").addEventListener("click", () => this.spin());
    document.querySelector("#bet-up").addEventListener("click", () => this.changeBet(GAME_CONFIG.betStep));
    document.querySelector("#bet-down").addEventListener("click", () => this.changeBet(-GAME_CONFIG.betStep));
    document.querySelector("#sound-toggle").addEventListener("click", event => {
      const enabled = this.audio.toggle();
      event.currentTarget.textContent = enabled ? "♫ ON" : "♫";
    });
  }
  changeBet(delta) {
    if (this.busy) return;
    this.machine.bet = Math.max(GAME_CONFIG.minBet,
      Math.min(GAME_CONFIG.maxBet, this.machine.bet + delta));
    this.updateHUD();
  }
  async spin() {
    if (this.busy) return;
    const button = document.querySelector("#spin");
    try {
      const result = this.machine.spin();
      this.busy = true;
      button.disabled = true;
      this.lastWin = 0;
      document.querySelector("#message").textContent = "THE REELS ARE TURNING…";
      this.audio.playSpin();
      await this.reels.spinTo(result.grid, GAME_CONFIG.spinDurationMs / 1000);
      this.lastWin = result.total;
      if (result.total > 0) {
        this.reels.highlightWins(result.wins);
        const scatterText = result.scatterBonus ? " • SCATTER BONUS!" : "";
        document.querySelector("#message").textContent = `BOUNTY WON: ${result.total.toLocaleString()}${scatterText}`;
      } else {
        document.querySelector("#message").textContent = "NO BOUNTY THIS TIME — TRY AGAIN";
      }
      this.updateHUD();
    } catch (error) {
      document.querySelector("#message").textContent = error.message;
    } finally {
      this.busy = false;
      button.disabled = false;
    }
  }
  updateHUD() {
    document.querySelector("#balance").textContent = this.machine.credits.toLocaleString();
    document.querySelector("#bet").textContent = this.machine.bet.toLocaleString();
    document.querySelector("#last-win").textContent = this.lastWin.toLocaleString();
  }
}
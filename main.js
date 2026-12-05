import "./style.css";
import { Game } from "./core/Game.js";
import { SceneManager } from "./three/SceneManager.js";

try {
  new SceneManager(document.querySelector("#scene"));
} catch (error) {
  console.warn("3D background unavailable; continuing with 2D interface.", error);
}
new Game();

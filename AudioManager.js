import { Howl } from "howler";

export class AudioManager {
  constructor() {
    this.enabled = false;
    this.spinSound = new Howl({ src: [], volume: .25 });
  }
  toggle() {
    this.enabled = !this.enabled;
    return this.enabled;
  }
  playSpin() {
    // Add licensed audio files to public/assets/audio and configure Howl src.
    if (this.enabled && this.spinSound._src) this.spinSound.play();
  }
}
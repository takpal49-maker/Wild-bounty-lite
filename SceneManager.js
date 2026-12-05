import * as THREE from "three";

export class SceneManager {
  constructor(container) {
    this.container = container;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, .1, 100);
    this.camera.position.set(0, 1.8, 7);
    this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 1.7));
    this.renderer.setSize(innerWidth, innerHeight);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(this.renderer.domElement);
    this.scene.add(new THREE.HemisphereLight(0xffdca3, 0x28170c, 1.8));
    const key = new THREE.PointLight(0xffb84d, 18, 30);
    key.position.set(0, 4, 3);
    this.scene.add(key);
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(30, 30),
      new THREE.MeshStandardMaterial({ color: 0x5a351b, roughness: 1 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -2;
    this.scene.add(floor);
    this.addDust();
    window.addEventListener("resize", () => this.resize());
    this.animate();
  }
  addDust() {
    const geometry = new THREE.BufferGeometry();
    const points = Array.from({ length: 180 }, () => [
      (Math.random() - .5) * 15, Math.random() * 7 - 2, (Math.random() - .5) * 8
    ]).flat();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(points, 3));
    const material = new THREE.PointsMaterial({ color: 0xf3bd65, size: .025, transparent: true, opacity: .55 });
    this.scene.add(new THREE.Points(geometry, material));
  }
  resize() {
    this.camera.aspect = innerWidth / innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(innerWidth, innerHeight);
  }
  animate() {
    this.renderer.render(this.scene, this.camera);
    requestAnimationFrame(() => this.animate());
  }
}
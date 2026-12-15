import { AmbientLight, DirectionalLight, PerspectiveCamera, Scene, WebGLRenderer } from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

export async function mountMarket(container, modelUrl) {
  const surface = container.querySelector("canvas");
  const renderer = new WebGLRenderer({ canvas: surface, antialias: true, alpha: true });
  const scene = new Scene();
  const camera = new PerspectiveCamera(36, 1, 0.1, 90);
  const sun = new DirectionalLight(0xffedcf, 2.2);
  sun.position.set(7, 9, 4);
  scene.add(new AmbientLight(0xffffff, 1.5), sun);
  let model;
  try {
    ({ scene: model } = await new GLTFLoader().loadAsync(modelUrl));
  } catch (error) {
    renderer.dispose();
    throw error;
  }
  scene.add(model);
  const draft = model.getObjectByName("Market");
  const original = model.getObjectByName("Existing");
  if (!draft || !original) {
    renderer.dispose();
    throw new Error("Missing scene layouts");
  }
  original.visible = false;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
  let angle = .24;

  function render() {
    const width = surface.clientWidth;
    const height = surface.clientHeight;
    if (!width || !height) return;
    camera.aspect = width / height;
    const distance = camera.aspect < 1.5 ? 23 : 19;
    camera.position.set(Math.sin(angle) * distance, 10.6, Math.cos(angle) * distance);
    camera.lookAt(0, .1, .25);
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    renderer.render(scene, camera);
  }

  const controls = container.querySelector(".model-controls");
  const status = container.querySelector("[role=status]");
  container.querySelector("[data-rotate='left']").addEventListener("click", () => {
    angle = Math.max(-.78, angle - .25);
    render();
  });
  container.querySelector("[data-rotate='right']").addEventListener("click", () => {
    angle = Math.min(.78, angle + .25);
    render();
  });
  const toggle = container.querySelector("[data-model-toggle]");
  toggle.addEventListener("click", () => {
    original.visible = !original.visible;
    draft.visible = !original.visible;
    toggle.textContent = original.visible ? "Show Saturday Market" : "Show existing street";
    status.textContent = original.visible ? "Existing street: parked cars and a longer crosswalk." : "Saturday Market: stalls, benches and a shorter crosswalk.";
    render();
  });
  const observer = new ResizeObserver(render);
  observer.observe(surface);
  container.closest("details").addEventListener("toggle", render);
  controls.hidden = false;
  status.textContent = "Saturday Market: stalls, benches and a shorter crosswalk.";
  render();
}

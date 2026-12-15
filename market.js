const details = document.querySelector("#market-model");
const viewport = details.querySelector(".model-viewport");
const status = viewport.querySelector("[role=status]");
const canvas = viewport.querySelector("canvas");

details.addEventListener("toggle", async () => {
  if (!details.open || viewport.dataset.loaded) return;
  viewport.dataset.loaded = "pending";
  status.textContent = "Loading the 3D street study…";
  try {
    const { mountMarket } = await import("./assets/market-view.js");
    canvas.hidden = false;
    await mountMarket(viewport, new URL("./assets/market.glb", import.meta.url).href);
    viewport.dataset.loaded = "true";
  } catch {
    viewport.dataset.loaded = "unavailable";
    status.textContent = "The 3D view didn’t load. Use the street lab above to compare both layouts.";
    canvas.hidden = true;
  }
});

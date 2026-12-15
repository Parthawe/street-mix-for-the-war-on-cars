import { makeStreetDrawing } from "./drawing.js";

const designs = {
  parking: {
    detail: "Four parking spaces line the north curb.",
    caption: "Four parking spaces line the north curb.",
    link: "Hear Donald Shoup on parking",
    href: "https://thewaroncars.org/2023/01/17/the-high-cost-of-free-parking-with-donald-shoup/",
  },
  bike: {
    detail: "A protected bike lane replaces four parking spaces.",
    caption: "A bike lane runs along the north curb, with a buffer next to traffic.",
    link: "Explore street design with Streetfilms",
    href: "https://thewaroncars.org/episode-183-streetfilms-with-clarence-eckerson-final-web-transcript/",
  },
  seating: {
    detail: "Market stalls and tables replace four parking spaces.",
    caption: "The north curb holds market stalls and tables. Both travel lanes remain open.",
    link: "Explore public space with Tim Gill",
    href: "https://thewaroncars.org/episode-158-cities-for-children-with-tim-gill-final-web-transcript/",
  },
};

const briefs = [
  { title: "Saturday Market", text: "Make a place to sit and shorten the crosswalk.", mode: "seating", wide: true, action: "Try the market setup" },
  { title: "School Morning", text: "Give bikes a protected lane and shorten the crosswalk.", mode: "bike", wide: true, action: "Try the school setup" },
  { title: "Evening Errands", text: "Keep curbside parking and the original crosswalk.", mode: "parking", wide: false, action: "Try the errands setup" },
];

const lab = document.querySelector(".lab");
const canvas = document.querySelector("#map");
const render = makeStreetDrawing(canvas);
const modeButtons = Array.from(document.querySelectorAll("[data-mode]"));
const viewButtons = Array.from(document.querySelectorAll("[data-view]"));
const crossing = document.querySelector("#crossing");
const nextBrief = document.querySelector("#next-brief");
const applyBrief = document.querySelector("#apply-brief");
const motion = document.querySelector("#motion");
const motionLabel = document.querySelector("#motion-label");
const briefTitle = document.querySelector("#brief-title");
const briefText = document.querySelector("#brief-text");
const briefResult = document.querySelector("#brief-result");
const curbNote = document.querySelector("#curb-note");
const crossingNote = document.querySelector("#crossing-note");
const mapCaption = document.querySelector("#map-caption");
const captionLink = document.querySelector("#caption-link");
const curbMarker = document.querySelector(".curb-marker");
const crossingMarker = document.querySelector(".crossing-marker");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const params = new URLSearchParams(location.search);
const preset = params.get("curb");
const showMarket = params.get("layout") === "market";
let mode = showMarket ? "seating" : Object.hasOwn(designs,preset) ? preset : "parking";
let wide = showMarket;
let view = "proposal";
let briefIndex = 0;
let paused = reducedMotion.matches;
let onScreen = false;
let frame = 0;
let previous = 0;
let seconds = 0;

function paint() {
  const existing = view === "existing";
  render(existing ? "parking" : mode, !existing && wide, seconds);
}

function tick(time) {
  if (!previous) previous = time;
  if (time - previous >= 32) {
    seconds += Math.min(time - previous, 65) / 1000;
    previous = time;
    paint();
  }
  frame = requestAnimationFrame(tick);
}

function syncMotion() {
  motion.dataset.paused = String(paused);
  motion.setAttribute("aria-label", paused ? "Play street motion" : "Pause street motion");
  motionLabel.textContent = paused ? "Play motion" : "Pause motion";
  if (!paused && onScreen && !document.hidden) {
    if (!frame) frame = requestAnimationFrame(tick);
  } else {
    cancelAnimationFrame(frame);
    frame = 0;
    previous = 0;
  }
}

function update() {
  const brief = briefs[briefIndex];
  const existing = view === "existing";
  const curbMatches = mode === brief.mode;
  const crossingMatches = wide === brief.wide;
  const complete = curbMatches && crossingMatches;

  for (const button of modeButtons) button.setAttribute("aria-pressed", String(button.dataset.mode === mode));
  for (const button of viewButtons) button.setAttribute("aria-pressed", String(button.dataset.view === view));
  crossing.setAttribute("aria-pressed", String(wide));
  briefTitle.textContent = brief.title;
  briefText.textContent = brief.text;
  applyBrief.textContent = brief.action;
  curbNote.textContent = designs[mode].detail;
  crossingNote.textContent = wide ? "The sidewalk extends into the road, shortening the crosswalk." : "The crosswalk spans the full width of the road.";
  curbMarker.classList.toggle("is-visible", !existing && mode !== "parking");
  crossingMarker.classList.toggle("is-visible", !existing && wide);

  briefResult.dataset.complete = String(!existing && complete);
  if (existing) {
    briefResult.textContent = "Viewing the existing street. Your edits are saved in Your layout.";
  } else if (complete) {
    briefResult.textContent = "Brief met. Compare your layout with the existing street.";
  } else {
    briefResult.textContent = (Number(curbMatches) + Number(crossingMatches)) + " of 2 brief goals met.";
  }

  const shownMode = existing ? "parking" : mode;
  mapCaption.textContent = existing
    ? "Existing street: four parking spaces and a full-width crosswalk."
    : designs[mode].caption + (wide ? " The crosswalk is shorter." : " The crosswalk is unchanged.");
  captionLink.textContent = designs[shownMode].link;
  captionLink.href = designs[shownMode].href;
  paint();
}

if (render) {
  lab.classList.add("is-interactive");
  update();
  syncMotion();

  for (const button of modeButtons) button.addEventListener("click", () => {
    mode = button.dataset.mode;
    view = "proposal";
    update();
  });
  for (const button of viewButtons) button.addEventListener("click", () => {
    view = button.dataset.view;
    update();
  });
  crossing.addEventListener("click", () => {
    wide = !wide;
    view = "proposal";
    update();
  });
  applyBrief.addEventListener("click", () => {
    mode = briefs[briefIndex].mode;
    wide = briefs[briefIndex].wide;
    view = "proposal";
    update();
  });
  nextBrief.addEventListener("click", () => {
    briefIndex = (briefIndex + 1) % briefs.length;
    view = "proposal";
    update();
  });
  motion.addEventListener("click", () => {
    paused = !paused;
    syncMotion();
  });
  reducedMotion.addEventListener("change", event => {
    paused = event.matches;
    syncMotion();
  });
  document.addEventListener("visibilitychange", syncMotion);
  const observer = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    syncMotion();
  });
  observer.observe(canvas);
}

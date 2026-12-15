const canvas = document.querySelector("#map");
const ctx = canvas.getContext("2d");
const buttons = Array.from(document.querySelectorAll("[data-mode]"));
const captionTitle = document.querySelector("#caption-title");
const captionText = document.querySelector("#caption-text");
const captionLink = document.querySelector("#caption-link");
const crossing = document.querySelector("#crossing");
const briefTitle = document.querySelector("#brief-title");
const briefText = document.querySelector("#brief-text");
const briefResult = document.querySelector("#brief-result");

const designs = {
  parking: {
    title: "Curbside parking",
    text: "The curb lane holds parked cars. People biking and driving share the travel lane.",
    label: "ON-STREET PARKING",
    link: "Hear Donald Shoup on parking",
    href: "https://thewaroncars.org/2023/01/17/the-high-cost-of-free-parking-with-donald-shoup/",
  },
  bike: {
    title: "Protected bike lane",
    text: "The curb lane becomes a bikeway with a buffer. Curbside parking moves off this block.",
    label: "PROTECTED BIKE LANE",
    link: "Explore this idea with Streetfilms",
    href: "https://thewaroncars.org/episode-183-streetfilms-with-clarence-eckerson-final-web-transcript/",
  },
  seating: {
    title: "Public seating",
    text: "Part of the curb becomes a place to sit. The travel lanes stay open and curbside parking moves off this block.",
    label: "PUBLIC SEATING",
    link: "Explore cities for children",
    href: "https://thewaroncars.org/episode-158-cities-for-children-with-tim-gill-final-web-transcript/",
  },
};

const briefs = [
  { title: "Saturday market", text: "Make a place to sit and shorten the crosswalk.", mode: "seating", wide: true },
  { title: "School morning", text: "Give bikes a protected lane and shorten the crosswalk.", mode: "bike", wide: true },
  { title: "Evening errands", text: "Keep curbside parking and leave the crossing as it was.", mode: "parking", wide: false },
];
let briefIndex = 0;
let mode = "bike";
let wide = false;

function rect(x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

function line(x1, y1, x2, y2, color, width = 2) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function circle(x, y, radius, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

function tree(x, y, size) {
  circle(x + 5, y + 6, size, "#23473342");
  circle(x, y, size, "#427d57");
  circle(x - size / 4, y - size / 4, size * .66, "#7aab63");
  circle(x + size / 4, y + size / 4, size * .5, "#5b985d");
  circle(x - size / 5, y - size / 4, size * .13, "#bfd28c");
}

function building(x, y, w, h, roof, edge) {
  rect(x + 7, y + 9, w, h, "#203a3540");
  rect(x, y, w, h, "#353d36");
  rect(x + 3, y + 3, w - 6, h - 6, edge);
  rect(x + 8, y + 8, w - 16, h - 16, roof);
  for (let i = 18; i < w - 6; i += 17) {
    line(x + i, y + 8, x + i, y + h - 8, "#1b332628", 1);
  }
  rect(x + w * .62, y + h * .35, Math.min(w * .22, 34), 15, edge);
  rect(x + w * .62 + 3, y + h * .35 + 3, Math.min(w * .22, 34) - 6, 9, "#efe1b8");
}

function car(x, y, body, direction = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(direction, 1);
  rect(-31, -11, 66, 24, "#19282063");
  rect(-32, -12, 64, 23, body);
  rect(-17, -9, 30, 17, "#2d4244");
  rect(-12, -8, 20, 15, body);
  rect(25, -10, 5, 3, "#f8e4aa");
  rect(25, 6, 5, 3, "#f8e4aa");
  rect(-31, -10, 3, 4, "#9d3d33");
  rect(-31, 5, 3, 4, "#9d3d33");
  ctx.restore();
}

function bike(x, y) {
  circle(x - 12, y, 7, "#183d30");
  circle(x + 12, y, 7, "#183d30");
  circle(x - 12, y, 4, "#a8d29f");
  circle(x + 12, y, 4, "#a8d29f");
  line(x - 12, y, x, y - 6, "#f5f2d3", 3);
  line(x, y - 6, x + 12, y, "#f5f2d3", 3);
  circle(x, y - 5, 4, "#d58048");
}

function person(x, y, color) {
  circle(x + 2, y + 3, 5, "#33393350");
  circle(x, y, 4, color);
  circle(x - 1, y - 4, 2.4, "#382d2a");
}

function label(text, x, y, color) {
  ctx.font = "bold 14px ui-monospace, monospace";
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
}

function blocks() {
  rect(0, 0, 960, 560, "#dce4c7");
  rect(0, 0, 122, 560, "#53605c");
  rect(860, 0, 100, 560, "#53605c");
  rect(122, 0, 738, 560, "#cbcbb5");
  rect(145, 0, 692, 128, "#b9cea0");
  rect(145, 444, 692, 116, "#d3c3a4");
  rect(153, 21, 272, 88, "#a8c692");
  rect(153, 63, 272, 8, "#e8d9af");
  rect(270, 20, 8, 91, "#e8d9af");
  rect(163, 87, 76, 7, "#e8d9af");
  for (const [x, y, r] of [[173,40,15],[208,43,12],[238,37,17],[300,44,15],[334,45,11],[375,39,16],[397,94,13],[347,91,11],[308,89,16],[200,96,12],[165,110,13],[444,34,15],[443,100,14],[812,102,15],[798,44,15],[153,476,15],[242,536,15],[408,460,13],[435,532,14],[639,460,13],[816,493,16],[811,540,13]]) {
    tree(x, y, r);
  }
  building(465, 21, 128, 92, "#e4a56b", "#ae704c");
  building(609, 6, 162, 108, "#c9583c", "#9b483a");
  building(168, 474, 59, 80, "#df9b70", "#a46448");
  building(265, 467, 128, 91, "#e3bd76", "#a67c4f");
  building(451, 471, 157, 77, "#d7ae77", "#a88056");
  building(665, 470, 125, 90, "#d58b65", "#a4654c");
  for (const [x, y, c] of [[221,72,"#a94531"],[291,76,"#284a3d"],[402,131,"#a94531"],[520,132,"#3f626c"],[669,139,"#255641"],[752,421,"#a94531"],[707,424,"#3c5e69"],[335,419,"#255641"],[220,426,"#9d5239"]]) {
    person(x, y, c);
  }
}

function road(hasExtensions) {
  rect(0, 151, 960, 251, "#394844");
  line(0, 152, 960, 152, "#f4eed5", 4);
  line(0, 401, 960, 401, "#f4eed5", 4);
  for (let x = 165; x < 829; x += 53) line(x, 297, x + 30, 297, "#e7ce83", 4);
  for (const x of [89, 850]) {
    const start = hasExtensions ? 204 : 166;
    const end = hasExtensions ? 346 : 384;
    for (let y = start; y <= end; y += 19) rect(x, y, 25, 8, "#eee9d0");
  }
  for (const x of [29, 907]) {
    line(x, 16, x, 128, "#e9d698", 2);
    line(x, 423, x, 548, "#e9d698", 2);
  }
  car(282, 265, "#d6ad70", -1);
  car(675, 265, "#d69d76", -1);
  car(438, 326, "#91aca7");
  car(776, 325, "#d9c98e");
  car(558, 374, "#a8a794");
  car(236, 373, "#b5a6a4");
}

function corners() {
  for (const x of [74, 838]) {
    rect(x, 151, 55, 44, "#cbcbb5");
    rect(x, 358, 55, 44, "#cbcbb5");
    line(x, 195, x + 55, 195, "#ede3b9", 3);
    line(x, 358, x + 55, 358, "#ede3b9", 3);
    for (const y of [179, 366]) {
      rect(x + 14, y, 28, 9, "#ab794e");
      for (let offset = 17; offset < 40; offset += 5) circle(x + offset, y + 4, 1, "#f1d49b");
    }
  }
}

function curb(mode) {
  if (mode === "parking") {
    rect(132, 155, 696, 70, "#576761");
    for (let x = 147; x < 829; x += 103) line(x, 158, x, 222, "#e9e5cb", 2);
    for (const [x, color] of [[196,"#ddd1b8"],[299,"#d3a177"],[403,"#abb6a5"],[506,"#d48a6f"],[712,"#ead19b"]]) {
      car(x, 190, color);
    }
  } else if (mode === "bike") {
    rect(132, 155, 696, 70, "#609d76");
    rect(132, 211, 696, 15, "#acc595");
    for (let x = 152; x < 824; x += 23) line(x, 222, x + 10, 212, "#497b5e", 2);
    for (const x of [185, 360, 559, 755]) bike(x, 183);
    for (const x of [259, 456, 656]) {
      line(x, 185, x + 40, 185, "#edf1cf", 3);
      line(x + 40, 185, x + 30, 178, "#edf1cf", 3);
      line(x + 40, 185, x + 30, 192, "#edf1cf", 3);
    }
  } else {
    rect(132, 155, 696, 70, "#d8a579");
    for (let x = 149; x < 828; x += 16) line(x, 157, x, 224, "#bd875f", 1);
    for (const x of [203, 359, 518, 678]) {
      line(x - 19, 171, x + 19, 171, "#735646", 5);
      line(x - 19, 205, x + 19, 205, "#735646", 5);
      circle(x + 2, 191, 13, "#674734");
      circle(x, 188, 12, "#f2d09b");
      person(x - 12, 180, "#2e624f");
      person(x + 11, 201, "#9d473e");
      tree(x + 66, 191, 16);
    }
  }
  line(132, 227, 828, 227, "#f4eed5", 3);
}

function draw() {
  if (!ctx) return;
  blocks();
  road(wide);
  curb(mode);
  if (wide) corners();
  rect(143, 235, 207, 24, "#203c2e");
  label(designs[mode].label, 150, 252, "#fff3cf");
}

function showLayout() {
  buttons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.mode === mode));
  });
  crossing.setAttribute("aria-pressed", String(wide));
  captionTitle.textContent = designs[mode].title;
  captionText.textContent = designs[mode].text;
  captionLink.textContent = designs[mode].link + " ↗";
  captionLink.href = designs[mode].href;
  draw();
}

function showBrief(announce = false) {
  const brief = briefs[briefIndex];
  const curbMatches = brief.mode === mode;
  const crossingMatches = brief.wide === wide;
  const complete = curbMatches && crossingMatches;
  let result = "Change the curb use and the crossing to match.";
  if (complete) result = "Brief met. Try the next one.";
  else if (curbMatches) result = brief.wide ? "Curb choice fits. Shorten the crosswalk next." : "Curb choice fits. Restore the original crossing.";
  else if (crossingMatches) result = "Crossing choice fits. Change the curb use next.";
  briefTitle.textContent = brief.title;
  briefText.textContent = brief.text;
  briefResult.dataset.complete = String(complete);
  briefResult.textContent = announce ? brief.title + ". " + brief.text + " " + result : result;
}

if (ctx) {
  const shareMode = new URLSearchParams(location.search).get("curb");
  if (Object.hasOwn(designs, shareMode)) mode = shareMode;
  buttons.forEach((button) => button.addEventListener("click", () => {
    mode = button.dataset.mode;
    showLayout();
    showBrief();
  }));
  crossing.addEventListener("click", () => {
    wide = !wide;
    showLayout();
    showBrief();
  });
  document.querySelector("#next-brief").addEventListener("click", () => {
    briefIndex = (briefIndex + 1) % briefs.length;
    showBrief(true);
  });
  showLayout();
  showBrief();
  canvas.closest(".lab").classList.add("is-interactive");
}

const FEED = "https://waroncars.libsyn.com/rss";
const SITE = "https://thewaroncars.org/";
const NOTES = SITE + "wp-json/wp/v2/posts?per_page=20&_fields=link,slug";
const PLAYERS = "https://play.libsyn.com/embed/episode/id/";
const spotlight = document.querySelector(".hero-episode");
const featuredLabel = document.querySelector("#featured-label");
const featuredTitle = document.querySelector("#featured-title");
const featuredGuest = document.querySelector("#featured-guest");
const featuredDate = document.querySelector("#featured-date");
const featuredLink = document.querySelector("#featured-play");
const featuredNotes = document.querySelector("#featured-notes");
const player = document.querySelector("#featured-player");
const recent = document.querySelector("#recent-episodes");
let playableTitle = featuredTitle.textContent + " " + featuredGuest.textContent;
const dates = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

function officialSlug(url) {
  try {
    const source = new URL(url);
    if (source.origin !== new URL(SITE).origin) return "";
    return source.pathname.split("/").filter(Boolean).at(-1)?.replace(/^episode-\d+-/, "") ?? "";
  } catch {
    return "";
  }
}

function parseEpisodes(xml) {
  const feed = new DOMParser().parseFromString(xml, "text/xml");
  return [...feed.querySelectorAll("channel > item")].slice(0, 16).map(item => {
    const id = item.getElementsByTagNameNS("https://rss.libsyn.com/ns.xml", "item-id")[0]?.textContent.trim();
    const date = new Date(item.querySelector("pubDate")?.textContent);
    const title = item.querySelector("title")?.textContent.trim();
    if (!/^\d+$/.test(id ?? "") || !Number.isFinite(date.getTime()) || !title) return null;
    const audio = PLAYERS + id + "/height/128/theme/modern/size/standard/";
    return { title, date, audio, slug: officialSlug(item.querySelector("link")?.textContent) };
  }).filter(Boolean).sort((a, b) => b.date - a.date);
}

function makeItem(episode, notes) {
  const row = document.createElement("li");
  const date = document.createElement("time");
  const link = document.createElement("a");
  date.dateTime = episode.date.toISOString().slice(0, 10);
  date.textContent = dates.format(episode.date);
  link.href = notes.get(episode.slug) ?? episode.audio;
  link.textContent = episode.title;
  row.append(date, link);
  return row;
}

async function loadLatest() {
  const signal = AbortSignal.timeout(5500);
  const source = fetch(FEED, { signal }).then(response => {
    if (!response.ok) throw new Error("Episode feed unavailable");
    return response.text();
  });
  const page = fetch(NOTES, { signal }).then(response => response.ok ? response.json() : []).catch(() => []);
  try {
    const [xml, posts] = await Promise.all([source, page]);
    const [latest, ...others] = parseEpisodes(xml);
    if (!latest || latest.date.toISOString().slice(0, 10) < featuredDate.dateTime) return;
    const notes = new Map();
    for (const post of Array.isArray(posts) ? posts : []) {
      const slug = officialSlug(post.link);
      if (slug) notes.set(slug, post.link);
    }
    const previousSlug = officialSlug(featuredNotes.href);
    if (previousSlug && featuredNotes.href !== SITE) notes.set(previousSlug, featuredNotes.href);
    if (player.hidden && !spotlight.contains(document.activeElement)) {
      featuredLabel.textContent = "Latest episode";
      playableTitle = latest.title;
      const titledGuest = latest.title.replace(/,(["”])\s+with\s+/i, "$1, with ");
      const [headline, guest] = titledGuest.split(/, with (.+)$/i);
      featuredTitle.textContent = headline.replace(/"([^"]+?),?"/g, "“$1”");
      featuredGuest.textContent = guest ? "With " + guest : "";
      featuredGuest.hidden = !guest;
      featuredDate.dateTime = latest.date.toISOString().slice(0, 10);
      featuredDate.textContent = dates.format(latest.date);
      featuredLink.href = latest.audio;
      featuredNotes.href = notes.get(latest.slug) ?? SITE;
      featuredNotes.textContent = notes.has(latest.slug) ? "Show notes" : "Official archive";
    }
    if (others.length && !recent.contains(document.activeElement)) {
      recent.replaceChildren(...others.slice(0, 4).map(episode => makeItem(episode, notes)));
    }
  } catch {
    // The verified episode snapshot and official archive remain available.
  }
}

featuredLink.addEventListener("click", event => {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !player.hidden) return;
  event.preventDefault();
  const frame = document.createElement("iframe");
  frame.title = "Audio player for " + playableTitle;
  frame.src = featuredLink.href;
  frame.allow = "autoplay";
  player.append(frame);
  player.hidden = false;
  featuredLink.textContent = "Open player directly";
  frame.focus();
});

loadLatest();

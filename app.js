import { live, code } from "./projects.js";

const GITHUB = "https://github.com/DenysPiven/";
const PAGES = "https://denyspiven.github.io/";
const OUTRO = { bg: "#14120e", glow: "#2b261c", ink: "#f0e8d8" };

const root = document.documentElement;
const stage = document.querySelector(".stage");
const menu = document.querySelector(".menu");
const codeSection = document.querySelector(".code");
const themeColor = document.querySelector('meta[name="theme-color"]');

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

const rows = live.map(({ repo, name, text }) => {
  const url = `${PAGES}${repo}/`;
  return el("li", {},
    el("a", { className: "name", href: url, textContent: name }),
    el("div", { className: "about" },
      el("p", { textContent: text }),
      el("a", { className: "repo", href: GITHUB + repo, textContent: "Code", ariaLabel: `${name} source code` })));
});
menu.append(...rows);

const images = live.map(({ repo }, i) =>
  el("img", { alt: "", width: 1600, height: 1000, decoding: "async", fetchPriority: i ? "low" : "high", src: `shots/${repo}.webp` }));
stage.append(...images);

document.querySelector(".topics").append(...code.map(({ topic, items }) =>
  el("div", { className: items.length < 9 ? "topic short" : "topic" },
    el("h3", { textContent: topic }),
    el("ul", {}, ...items.map(([repo, name, text]) =>
      el("li", {}, el("a", { href: GITHUB + repo }, el("b", { textContent: name }), el("span", { textContent: text }))))))));

let active = -1;
let palette;

function paint(next) {
  if (next === palette) return;
  palette = next;
  for (const key of ["bg", "glow", "ink"]) root.style.setProperty(`--${key}`, next[key]);
  themeColor.content = next.bg;
}

function activate(index) {
  if (index !== active) {
    images.forEach((image, i) => {
      image.classList.toggle("was", i === active);
      image.classList.toggle("on", i === index);
    });
    rows[active]?.classList.remove("on");
    rows[index].classList.add("on");
    stage.href = `${PAGES}${live[index].repo}/`;
    active = index;
  }
  paint(live[index]);
}

// Widest setting at which each name still fits its column.
function fitNames() {
  const room = menu.clientWidth;
  const probe = el("span", { className: "name" });
  probe.style.cssText = "position:absolute;visibility:hidden;max-width:none;transition:none";
  menu.append(probe);
  rows.forEach((row, i) => {
    probe.textContent = live[i].name;
    let wide = 130;
    do probe.style.fontStretch = `${wide}%`;
    while (probe.offsetWidth > room && (wide -= 4) > 62);
    row.style.setProperty("--wide", `${wide}%`);
  });
  probe.remove();
}

// The reading line slides down the viewport as the menu scrolls, so the first and last rows are both reachable.
function followScroll() {
  if (codeSection.getBoundingClientRect().top < innerHeight * 0.55) return paint(OUTRO);
  const box = menu.getBoundingClientRect();
  const stacked = getComputedStyle(stage.parentElement).display === "block";
  const top = stacked ? stage.offsetHeight + 40 : innerHeight * 0.15;
  const bottom = innerHeight * 0.85;
  const progress = Math.min(1, Math.max(0, (top - box.top) / Math.max(1, box.height - (bottom - top))));
  const line = top + (bottom - top) * progress;
  const index = rows.findIndex((row) => row.getBoundingClientRect().bottom > line);
  activate(index < 0 ? rows.length - 1 : index);
}

let queued = false;
addEventListener("scroll", () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => { queued = false; followScroll(); });
}, { passive: true });

addEventListener("resize", () => { fitNames(); followScroll(); });

rows.forEach((row, i) => {
  row.addEventListener("pointermove", (event) => {
    // Browsers also fire this while scrolling under a still cursor.
    if (event.pointerType === "mouse" && (event.movementX || event.movementY)) activate(i);
  });
  row.addEventListener("focusin", () => activate(i));
});

fitNames();
followScroll();
document.fonts.ready.then(fitNames);

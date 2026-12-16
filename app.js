import { live, code } from "./projects.js?v=2";

const GITHUB = "https://github.com/DenysPiven/";
const PAGES = "https://denyspiven.github.io/";

const header = document.querySelector("header");
const stage = document.querySelector(".stage");
const menu = document.querySelector(".menu");

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

const rows = live.map(({ repo, name, text }) =>
  el("li", {},
    el("a", { className: "name", href: `${PAGES}${repo}/`, textContent: name }),
    el("div", { className: "about" },
      el("p", { textContent: text }),
      el("a", { className: "repo", href: GITHUB + repo, textContent: "Code", ariaLabel: `${name} source code` }))));

for (const year of new Set(live.map((project) => project.year))) {
  menu.append(el("section", { className: "year" },
    el("h2", { textContent: year }),
    el("ul", {}, ...rows.filter((_, i) => live[i].year === year))));
}

const images = live.map(({ repo }, i) =>
  el("img", { alt: "", width: 1600, height: 1000, decoding: "async", fetchPriority: i ? "low" : "high", src: `shots/${repo}.webp` }));
stage.append(...images);

document.querySelector(".topics").append(...code.map(({ topic, items }) =>
  el("div", { className: items.length < 9 ? "topic short" : "topic" },
    el("h3", { textContent: topic }),
    el("ul", {}, ...items.map(([year, repo, name, text]) =>
      el("li", {}, el("a", { href: GITHUB + repo },
        el("b", { textContent: name }), el("time", { textContent: year }), el("span", { textContent: text }))))))));

let active = -1;

function activate(index) {
  if (index === active) return;
  for (const list of [rows, images]) {
    list[active]?.classList.remove("on");
    list[index].classList.add("on");
  }
  stage.href = `${PAGES}${live[index].repo}/`;
  active = index;
}

// The reading line slides down the viewport as the menu scrolls, so the first and last rows are both reachable.
function followScroll() {
  const box = menu.getBoundingClientRect();
  const stacked = getComputedStyle(stage.parentElement).display === "block";
  const top = header.offsetHeight + (stacked ? stage.offsetHeight + 60 : 60);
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
addEventListener("resize", followScroll);

rows.forEach((row, i) => {
  row.addEventListener("pointermove", (event) => {
    // Browsers also fire this while scrolling under a still cursor.
    if (event.pointerType === "mouse" && (event.movementX || event.movementY)) activate(i);
  });
  row.addEventListener("focusin", () => activate(i));
});

followScroll();

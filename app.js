import { live, code } from "./projects.js?v=11";

const GITHUB = "https://github.com/DenysPiven/";
const PAGES = "https://denyspiven.github.io/";
const LANG_KEY = "side-projects.lang";
const UI = {
  en: { code: "Code", codeOnly: "Code only", source: "source code", language: "Language" },
  uk: { code: "Код", codeOnly: "Лише код", source: "код", language: "Мова" },
};

const header = document.querySelector("header");
const stage = document.querySelector(".stage");
const menu = document.querySelector(".menu");
const topics = document.querySelector(".topics");
const langs = document.querySelector(".langs");

let lang = "en";
let active = -1;
let rows = [];
let images = [];

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

function initialLang() {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (UI[saved]) return saved;
  } catch { /* storage can be unavailable */ }
  return navigator.languages.some((tag) => /^uk\b/i.test(tag)) ? "uk" : "en";
}

function renderMenu() {
  const t = UI[lang];
  rows = live.map((project, i) => {
    const { repo, name } = project;
    const row = el("li", {},
      el("a", { className: "name", href: `${PAGES}${repo}/`, textContent: name }),
      el("div", { className: "about" },
        el("p", { textContent: project[lang] }),
        el("a", { className: "repo", href: GITHUB + repo, textContent: t.code, ariaLabel: `${name}: ${t.source}` })));
    row.addEventListener("pointermove", (event) => {
      // Browsers also fire this while scrolling under a still cursor.
      if (event.pointerType === "mouse" && (event.movementX || event.movementY)) activate(i);
    });
    row.addEventListener("focusin", () => activate(i));
    return row;
  });
  const years = [...new Set(live.map((project) => project.year))];
  menu.replaceChildren(...years.map((year) =>
    el("section", { className: "year" },
      el("h2", { textContent: year }),
      el("ul", {}, ...rows.filter((_, i) => live[i].year === year)))));
}

function renderPreviews() {
  images = live.map(({ repo, localized }, i) =>
    el("img", { alt: "", width: 1600, height: 1000, decoding: "async", fetchPriority: i ? "low" : "high",
      src: `shots/${repo}${localized ? `.${lang}` : ""}.webp?v=5` }));
  stage.replaceChildren(...images);
}

function renderTopics() {
  document.querySelector("#code-title").textContent = UI[lang].codeOnly;
  topics.replaceChildren(...code.map((topic) =>
    el("div", { className: topic.items.length < 9 ? "topic short" : "topic" },
      el("h3", { textContent: topic[lang] }),
      el("ul", {}, ...topic.items.map(([year, repo, name, en, uk]) =>
        el("li", {}, el("a", { href: GITHUB + repo },
          el("b", { textContent: name }), el("time", { textContent: year }), el("span", { textContent: lang === "uk" ? uk : en }))))))));
}

function setLang(next) {
  const current = Math.max(active, 0);
  lang = next;
  document.documentElement.lang = lang;
  langs.ariaLabel = UI[lang].language;
  for (const button of langs.children) button.ariaPressed = String(button.dataset.lang === lang);
  renderMenu();
  renderPreviews();
  renderTopics();
  active = -1;
  activate(current);
}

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

langs.addEventListener("click", ({ target }) => {
  const next = target.dataset.lang;
  if (!next || next === lang) return;
  setLang(next);
  try { localStorage.setItem(LANG_KEY, next); } catch { /* storage can be unavailable */ }
});

setLang(initialLang());
followScroll();

"use strict";

const weight = document.getElementById("weight");
const weightValue = document.getElementById("weight-value");
const result = document.getElementById("mix-formula");
const groundFill = document.getElementById("ground-fill");
const excitedFill = document.getElementById("excited-fill");

function updateMixture() {
  const percent = Number(weight.value);
  const upper = percent / 100;
  weightValue.value = percent + "%";
  weight.setAttribute("aria-valuetext", percent + " percent in the upper level");
  groundFill.style.width = (100 - percent) + "%";
  excitedFill.style.width = percent + "%";
  const mean = document.createElement("strong");
  mean.textContent = (10 * upper).toFixed(2) + " µEh";
  result.replaceChildren((1 - upper).toFixed(2) + " × 0 + " + upper.toFixed(2) + " × 10 = ", mean);
}

weight.addEventListener("input", updateMixture);
updateMixture();

const initial = ["S", "L", "L", "S"];
let bonds = initial.slice();
const sites = document.getElementById("sites");
const sortedSites = document.getElementById("sorted-sites");
const description = document.getElementById("sorting-output");
const multiplicities = [1, 4, 6, 4, 1];

function fillTile(tile, site, kind) {
  const word = kind === "L" ? "Stretched" : "Short";
  const drawing = document.createElement("span");
  drawing.className = "bond-icon";
  drawing.setAttribute("aria-hidden", "true");
  drawing.append(document.createElement("i"));
  const label = document.createElement("b");
  label.textContent = word;
  const identity = document.createElement("small");
  identity.textContent = "Site " + (site + 1);
  tile.className = "bond-tile";
  tile.dataset.kind = kind;
  tile.replaceChildren(drawing, label, identity);
  if (tile.tagName === "BUTTON") {
    tile.type = "button";
    tile.setAttribute("aria-label", "Stretch bond at site " + (site + 1));
    tile.setAttribute("aria-pressed", String(kind === "L"));
  }
}

// Keep the original button elements alive so keyboard focus stays on the changed bond.
const buttons = initial.map((_, i) => {
  const button = document.createElement("button");
  button.addEventListener("click", () => {
    bonds[i] = bonds[i] === "S" ? "L" : "S";
    updateBonds();
  });
  sites.append(button);
  return button;
});

function updateBonds() {
  const short = [];
  const long = [];
  bonds.forEach((kind, i) => {
    fillTile(buttons[i], i, kind);
    (kind === "S" ? short : long).push(i);
  });
  const sorted = short.concat(long).map(i => {
    const tile = document.createElement("div");
    fillTile(tile, i, bonds[i]);
    return tile;
  });
  sortedSites.replaceChildren(...sorted);
  const verb = multiplicities[long.length] === 1 ? " has " : " have ";
  description.textContent = bonds.join(" ") + " becomes " + short.map(() => "S").concat(long.map(() => "L")).join(" ")
    + ". " + multiplicities[long.length] + " of the 16 ordered inputs" + verb
    + "this count (" + long.length + " stretched).";
}

document.getElementById("shuffle").addEventListener("click", () => {
  bonds = [bonds[bonds.length - 1], ...bonds.slice(0, -1)];
  updateBonds();
});
document.getElementById("reset").addEventListener("click", () => {
  bonds = initial.slice();
  updateBonds();
});
updateBonds();

async function addVideoChapters() {
  const nav = document.getElementById("chapter-nav");
  const list = document.getElementById("chapter-list");
  const video = document.getElementById("lecture");
  const status = document.getElementById("seek-status");
  const response = await fetch("media/chapters.json?v=rank-proof");
  if (!response.ok) return;
  const chapters = await response.json();
  const links = [];
  let requestedTime = null;
  function seek() {
    if (requestedTime === null || video.readyState < 1) return;
    video.currentTime = requestedTime;
    requestedTime = null;
    video.play().catch(() => { status.textContent = "Chapter selected. Press Play to begin."; });
  }
  video.addEventListener("loadedmetadata", seek);
  for (const chapter of chapters) {
    const button = document.createElement("button");
    button.type = "button";
    const seconds = Math.floor(chapter.start);
    const time = document.createElement("span");
    time.textContent = Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
    button.append(time, " " + chapter.title);
    button.addEventListener("click", () => {
      requestedTime = chapter.start;
      status.textContent = chapter.title + " · " + time.textContent;
      if (video.readyState < 1) video.load();
      else seek();
    });
    const item = document.createElement("li");
    item.append(button);
    list.append(item);
    links.push(button);
  }
  function markCurrent() {
    chapters.forEach((chapter, index) => {
      if (video.currentTime >= chapter.start && (index === chapters.length - 1 || video.currentTime < chapters[index + 1].start)) {
        links[index].setAttribute("aria-current", "true");
      } else {
        links[index].removeAttribute("aria-current");
      }
    });
  }
  video.addEventListener("timeupdate", markCurrent);
  markCurrent();
  nav.hidden = false;
}

// The native controls and transcript remain usable even if the chapter file cannot load.
addVideoChapters().catch(() => {});

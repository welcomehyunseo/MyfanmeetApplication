const peopleIcon = `
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" stroke-width="2" stroke-linecap="round"
    stroke-linejoin="round" aria-hidden="true"
    style="vertical-align:-3px; margin-right:4px">
    <circle cx="9" cy="8" r="4"/>
    <path d="M2 21a7 7 0 0 1 14 0"/>
    <path d="M16 4a4 4 0 0 1 0 8M18 14.5a7 7 0 0 1 4 6.5"/>
  </svg>`;
const lockIcon = `
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" stroke-width="1.8" stroke-linecap="round"
    stroke-linejoin="round" aria-hidden="true">
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/>
    <circle cx="12" cy="12" r="3"/>
    <path d="M3 3l18 18"/>
  </svg>`;

const formatCheers = (n) =>
  new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 1,
    roundingMode: "trunc", // 실제보다 많아 보이지 않게 버림
  }).format(n);

// ===== 1. Data =====
const card = (
  title,
  category,
  name,
  ratio,
  viewers,
  capacity,
  total,
  isPrivate = false,
) => ({
  title,
  category,
  name,
  ratio,
  viewers,
  capacity,
  total,
  isPrivate,
});

const cards = [
  card("Christmas Fan Meeting", "Fan Meeting", "Mina", 1.45, 6, 10, 1250),
  card("Seoul Street Shoot", "Photoshoot", "Yuki", 1.15, 4, 8, 640),
  card("Short Hair Collection", "Singing", "Emma", 1.45, 1, 5, 315),
  card("Birthday Cafe", "Just Chatting", "Linh", 1.4, 5, 6, 425, true),
  card("Outdoor Busking", "Concert", "Isabela", 1.35, 0, 10, 0, true),
  card("Year-End Concert", "Concert", "Sofia", 0.95, 9, 10, 3480),
  card("Fan Signing", "Fan Meeting", "Chloe", 1.3, 0, 3, 0),
  card("Birthday Cafe", "Just Chatting", "Linh", 1.4, 5, 6, 425),
  card("Short Hair Collection", "Singing", "Emma", 1.45, 1, 5, 315, true),
  card("New Year Greetings", "Fan Meeting", "Putri", 1.1, 2, 2, 900),
  card("Outdoor Busking", "Concert", "Isabela", 1.35, 0, 10, 0),
  card("Encore Stage", "Concert", "Angel", 1.05, 0, 1, 0),
];

const categories = ["All", "Just Chatting", "Concert", "Singing"];

const $ = (id) => document.getElementById(id);
let selectedCategory = "All";

const gifs = [
  "/assets/20261227_195317.gif",
  "/assets/20261227_195554.gif",
  "/assets/20261227_200456.gif",
  "/assets/20261227_200504.gif",
  "/assets/20261227_201725.gif",
  "/assets/AI 찡스 - 아이스크림의 노래_3(1).gif",
  "/assets/AI 찡스 - 아이스크림의 노래_4(1).gif",
  "/assets/Hgvscsvt818292.gif",
  "/assets/Hwajung(1).gif",
].sort(() => Math.random() - 0.5);
let gifIndex = 0;

// ===== 2. Photo cards =====
function createCard({
  title,
  category,
  name,
  ratio,
  viewers,
  capacity,
  total,
  isPrivate,
}) {
  const element = document.createElement("article");
  element.className = "card";
  element.dataset.category = category;
  element.dataset.searchText = `${title} ${category} ${name}`.toLowerCase();

  const background = isPrivate
    ? "#555"
    : `#555 url('${gifs[gifIndex++ % gifs.length]}') center/cover`;

  element.innerHTML = `
    <button class="photo" style="position:relative; aspect-ratio:1/${ratio}; background:${background}">
      ${isPrivate ? `
        <span style="position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:6px">
          ${lockIcon}
        </span>` : ""}
      ${title}
    </button>
    <div class="meta">
      <strong>${name}</strong>
      <div class="row">
        <span>${peopleIcon}${viewers}/${capacity}</span>
        <span>${formatCheers(total)} Cheers</span>
      </div>
    </div>`;

  return element;
}

// ===== 3. Search and filter =====
function applyFilter() {
  const query = $("q").value.trim().toLowerCase();
  let visibleCount = 0;

  document.querySelectorAll(".card").forEach((element) => {
    const isVisible =
      (selectedCategory === "All" ||
        element.dataset.category === selectedCategory) &&
      element.dataset.searchText.includes(query);
    element.hidden = !isVisible;
    if (isVisible) visibleCount++;
  });

  $("empty").hidden = visibleCount > 0;
}

function createChip(category) {
  const chip = document.createElement("button");
  chip.textContent = category;
  chip.setAttribute("aria-pressed", category === selectedCategory);
  chip.onclick = () => {
    selectedCategory = category;
    [...$("chips").children].forEach((x) =>
      x.setAttribute("aria-pressed", x === chip),
    );
    applyFilter();
  };
  return chip;
}

// ===== 4. Theme =====
function setTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = theme;
  $("theme").textContent = isDark ? "☀️" : "🌙";
  $("theme").setAttribute(
    "aria-label",
    isDark ? "Switch to light mode" : "Switch to dark mode",
  );
}

function loadTheme() {
  try {
    const saved = localStorage.getItem("theme");
    if (saved) return saved;
  } catch (e) {}
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

// ===== 5. Start =====
$("grid").append(...cards.map(createCard));
$("chips").append(...categories.map(createChip));
setTheme(loadTheme());

$("q").oninput = applyFilter;
$("filter").onclick = () =>
  $("filter").setAttribute(
    "aria-expanded",
    $("chips").classList.toggle("open"),
  );
$("theme").onclick = () => {
  const theme =
    document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(theme);
  try {
    localStorage.setItem("theme", theme);
  } catch (e) {}
};

// ===== 1. Data =====
const card = (title, category, name, ratio, viewers, capacity, price) => ({
  title, category, name, ratio, viewers, capacity, price,
});

const cards = [
  card("Christmas Fan Meeting", "Fan Meeting", "Mina", 1.45, 6, 10, 10),
  card("Seoul Street Shoot", "Photoshoot", "Yuki", 1.15, 4, 8, 8),
  card("Short Hair Collection", "Singing", "Emma", 1.45, 1, 5, 15),
  card("Year-End Concert", "Concert", "Sofia", 0.95, 9, 10, 20),
  card("Fan Signing", "Fan Meeting", "Chloe", 1.3, 0, 3, 30),
  card("Birthday Cafe", "Just Chatting", "Linh", 1.4, 5, 6, 5),
  card("New Year Greetings", "Fan Meeting", "Putri", 1.1, 2, 2, 25),
  card("Outdoor Busking", "Concert", "Isabela", 1.35, 0, 10, 2),
  card("Encore Stage", "Concert", "Angel", 1.05, 0, 1, 50),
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
function createCard({ title, category, name, ratio, viewers, capacity, price }) {
  const element = document.createElement("article");
  element.className = "card";
  element.dataset.category = category;
  element.dataset.searchText = `${title} ${category} ${name}`.toLowerCase();

  const gif = gifs[gifIndex++ % gifs.length];
  
  element.innerHTML = `
    <button class="photo" style="aspect-ratio:1/${ratio}; background:#555 url('${gif}') center/cover">
      ${title}
    </button>
    <div class="meta">
      <strong>${name}</strong>
      <div class="row">
        <span>${viewers}/${capacity}</span>
        <span>${price} Cheers/min</span>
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

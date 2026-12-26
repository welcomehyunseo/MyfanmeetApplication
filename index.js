// ===== 1. Data =====
const card = (title, category, name, region, flag, status, ratio, colors) =>
  ({ title, category, name, region, flag, status, ratio, colors, image: "" });

const cards = [
  card("Christmas Fan Meeting", "Fan Meeting", "Mina", "Seoul, Korea", "🇰🇷", "online", 1.45, ["#b3202e", "#e8a23a"]),
  card("Seoul Street Shoot", "Photoshoot", "Yuki", "Tokyo, Japan", "🇯🇵", "busy", 1.15, ["#4d6274", "#b9a58f"]),
  card("Stage Fancam", "Concert", "Lina", "Bangkok, Thailand", "🇹🇭", "offline", 1.25, ["#3b1c8c", "#e0489b"]),
  card("Short Hair Collection", "Singing", "Emma", "Los Angeles, United States", "🇺🇸", "online", 1.45, ["#222", "#8d8d99"]),
  card("Year-End Concert", "Concert", "Sofia", "Madrid, Spain", "🇪🇸", "busy", 0.95, ["#0d3b66", "#3fb6c6"]),
  card("Fan Signing", "Fan Meeting", "Chloe", "Paris, France", "🇫🇷", "online", 1.3, ["#e2587a", "#f7b267"]),
  card("Behind the Scenes", "Singing", "Mei", "Taipei, Taiwan", "🇹🇼", "offline", 1, ["#2f5d46", "#a9c47f"]),
  card("Birthday Cafe", "Just Chatting", "Linh", "Ho Chi Minh City, Vietnam", "🇻🇳", "online", 1.4, ["#7a4b32", "#e3b98a"]),
  card("New Year Greetings", "Fan Meeting", "Putri", "Jakarta, Indonesia", "🇮🇩", "busy", 1.1, ["#8e2de2", "#ff7e5f"]),
  card("Outdoor Busking", "Concert", "Isabela", "São Paulo, Brazil", "🇧🇷", "online", 1.35, ["#1f4037", "#59c2a0"]),
  card("Season's Greetings", "Singing", "Olivia", "London, United Kingdom", "🇬🇧", "offline", 1.2, ["#355c9a", "#d7a9e3"]),
  card("Encore Stage", "Concert", "Angel", "Manila, Philippines", "🇵🇭", "online", 1.05, ["#8a1538", "#ff6a3d"]),
];

const categories = ["All", "Just Chatting", "Concert", "Singing"];
const statusText = { online: "Online", busy: "On a call", offline: "Offline" };

const $ = (id) => document.getElementById(id);
let selectedCategory = "All";

// ===== 2. Photo cards =====
function createCard({ title, category, name, region, flag, status, ratio, colors, image }) {
  const element = document.createElement("article");
  element.className = "card";
  element.dataset.category = category;
  element.dataset.searchText = `${title} ${category} ${name} ${region}`.toLowerCase();

  const background = image ? `url('${image}') center/cover` : `linear-gradient(160deg, ${colors})`;

  element.innerHTML = `
    <button class="photo" style="aspect-ratio:1/${ratio}; background:${background}">${title}</button>
    <div class="meta">
      <div class="profile ${status}" role="img" aria-label="${statusText[status]}">${name[0]}</div>
      <div class="info">
        <strong>${name}</strong>
        <span class="region" title="${region}">${flag} ${region}</span>
      </div>
      <button class="save" aria-label="Save ${title}" aria-pressed="false">★</button>
    </div>`;

  element.querySelector(".photo").onclick = () => {
    if (status === "online") location.href = `call.html?name=${encodeURIComponent(name)}`;
    else alert(`${name}: ${statusText[status]}`);
  };

  const saveButton = element.querySelector(".save");
  saveButton.onclick = () => {
    const isSaved = saveButton.getAttribute("aria-pressed") === "true";
    saveButton.setAttribute("aria-pressed", !isSaved);
  };

  return element;
}

// ===== 3. Search and filter =====
function applyFilter() {
  const query = $("q").value.trim().toLowerCase();
  let visibleCount = 0;

  document.querySelectorAll(".card").forEach((element) => {
    const isVisible =
      (selectedCategory === "All" || element.dataset.category === selectedCategory) &&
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
    [...$("chips").children].forEach((x) => x.setAttribute("aria-pressed", x === chip));
    applyFilter();
  };
  return chip;
}

// ===== 4. Theme =====
function setTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = theme;
  $("theme").textContent = isDark ? "☀️" : "🌙";
  $("theme").setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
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
  $("filter").setAttribute("aria-expanded", $("chips").classList.toggle("open"));
$("theme").onclick = () => {
  const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(theme);
  try {
    localStorage.setItem("theme", theme);
  } catch (e) {}
};

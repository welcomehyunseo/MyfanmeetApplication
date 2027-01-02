const $ = (id) => document.getElementById(id);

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

setTheme(loadTheme());
$("theme").onclick = () => {
  const theme =
    document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(theme);
  try {
    localStorage.setItem("theme", theme);
  } catch (e) {}
};

document.querySelector(".back").addEventListener("click", (e) => {
  if (history.length > 1) {
    e.preventDefault(); 
    history.back();     
  }
});
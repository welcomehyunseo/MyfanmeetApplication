// ===== 1. Sample data =====
const users = {
  Mina: { region: "🇰🇷 Seoul, Korea", status: "online", stars: 12800 },
  Yuki: { region: "🇯🇵 Tokyo, Japan", status: "busy", stars: 9400 },
  Lina: { region: "🇹🇭 Bangkok, Thailand", status: "offline", stars: 7100 },
};
const posts = [
  { date: "Dec 25", text: "Merry Christmas! Thank you for spending the holiday with me 🎄" },
  { date: "Dec 20", text: "Rehearsal for the year-end stage is going well." },
  { date: "Dec 14", text: "What song should I sing at our next fan meeting?" },
];
const mediaColors = ["#b3202e", "#4d6274", "#3b1c8c", "#0d3b66", "#e2587a", "#2f5d46"];

const $ = (id) => document.getElementById(id);
const requested = new URLSearchParams(location.search).get("name");
const name = Object.hasOwn(users, requested) ? requested : "Mina";
const user = users[name];

// ===== 2. Fill the page =====
document.title = `${name} | myfanmeet.com`;
$("userName").textContent = name;
$("userRegion").textContent = user.region;
$("userPhoto").textContent = name[0];
$("bio").textContent = `Hi, I'm ${name}! Welcome to my page. I love singing, chatting with fans and sharing my daily life. I usually go live on weekend evenings, so come and say hello. Leave me a message about what you'd like to talk about at our next fan meeting. See you soon!`;
$("postCount").textContent = posts.length;
$("mediaCount").textContent = mediaColors.length;
$("postTab").textContent = `${posts.length} Posts`;
$("mediaTab").textContent = `${mediaColors.length} Media`;
$("posts").innerHTML = posts
  .map((p) => `<article class="post"><small>${p.date}</small><p>${p.text}</p></article>`)
  .join("");
$("media").innerHTML = mediaColors
  .map((color, i) => `<div style="background:${color}">${i + 1}</div>`)
  .join("");

// ===== 3. Buttons =====
$("more").onclick = () => {
  const isClamped = $("bio").classList.toggle("clamped");
  $("more").textContent = isClamped ? "More" : "Less";
  $("more").setAttribute("aria-expanded", !isClamped);
};

let isStarred = false;
function showStars() {
  $("starCount").textContent = (user.stars + Number(isStarred)).toLocaleString("en-US");
  $("star").setAttribute("aria-pressed", isStarred);
}
$("star").onclick = () => {
  isStarred = !isStarred;
  showStars();
};
showStars();

document.querySelectorAll("[data-action]").forEach((button) => {
  button.onclick = () => alert(`${button.dataset.action}: coming soon`);
});

$("meet").onclick = () => {
  if (user.status === "online") location.href = `../call.html?name=${encodeURIComponent(name)}`;
  else alert(`${name} is not available right now.`);
};

$("share").onclick = async () => {
  try {
    if (navigator.share) await navigator.share({ title: name, url: location.href });
    else {
      await navigator.clipboard.writeText(location.href);
      alert("Link copied");
    }
  } catch (e) {} // the user closed the share window
};

function showTab(tab) {
  ["post", "media"].forEach((t) => $(`${t}Tab`).setAttribute("aria-pressed", t === tab));
  $("posts").hidden = tab !== "post";
  $("media").hidden = tab !== "media";
}
$("postTab").onclick = () => showTab("post");
$("mediaTab").onclick = () => showTab("media");

// ===== 4. Theme (shared with the home page) =====
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  $("theme").textContent = theme === "dark" ? "☀️" : "🌙";
  $("theme").setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
}
let saved;
try {
  saved = localStorage.getItem("theme");
} catch (e) {}
setTheme(saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
$("theme").onclick = () => {
  const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(theme);
  try {
    localStorage.setItem("theme", theme);
  } catch (e) {}
};

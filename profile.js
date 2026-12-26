// ===== 1. Sample data =====
const userList = [
  ["Mina", "🇰🇷 Seoul, Korea", "online"],
  ["Yuki", "🇯🇵 Tokyo, Japan", "busy"],
  ["Lina", "🇹🇭 Bangkok, Thailand", "offline"],
  ["Emma", "🇺🇸 Los Angeles, United States", "online"],
  ["Sofia", "🇪🇸 Madrid, Spain", "busy"],
  ["Chloe", "🇫🇷 Paris, France", "online"],
  ["Mei", "🇹🇼 Taipei, Taiwan", "offline"],
  ["Linh", "🇻🇳 Ho Chi Minh City, Vietnam", "online"],
  ["Putri", "🇮🇩 Jakarta, Indonesia", "busy"],
  ["Isabela", "🇧🇷 São Paulo, Brazil", "online"],
  ["Olivia", "🇬🇧 London, United Kingdom", "offline"],
  ["Angel", "🇵🇭 Manila, Philippines", "online"],
];
const bios = [
  "I love singing and chatting with fans. I usually go live on weekend evenings, so come and say hello!",
  "Dancer by day, night owl by night. Tell me about your day when we meet. I love hearing your stories.",
  "Coffee, music and travel make me happy. Recommend me your favorite song at our next fan meeting!",
  "I'm practicing hard for my next stage. Your messages give me so much energy. Thank you for being here!",
];
const postTexts = [
  "Thank you for spending the holiday with me 🎄",
  "Rehearsal is going really well today.",
  "What song should I sing next?",
  "I found the cutest cafe ☕",
  "Going live tonight. See you there!",
  "New photos are coming soon 📸",
  "I miss you all. How was your week?",
  "Trying a new hairstyle. Do you like it?",
];

const $ = (id) => document.getElementById(id);
const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const pick = (list) => list[randomInt(0, list.length - 1)];
const shuffle = (list) => [...list].sort(() => Math.random() - 0.5);

// use the name from the address, or pick a random user
const requested = new URLSearchParams(location.search).get("name");
const [name, region, status] = userList.find((u) => u[0] === requested) || pick(userList);
const user = { region, status, stars: randomInt(500, 50000) };

const days = shuffle([...Array(26).keys()]).slice(0, randomInt(2, 6)).sort((a, b) => b - a);
const texts = shuffle(postTexts);
const posts = days.map((day, i) => ({ date: `Dec ${day + 1}`, text: texts[i] }));
const mediaColors = Array.from({ length: randomInt(3, 15) }, () => `hsl(${randomInt(0, 359)} 55% 45%)`);

// ===== 2. Fill the page =====
document.title = `${name} | myfanmeet.com`;
$("userName").textContent = name;
$("userRegion").textContent = user.region;
$("userPhoto").textContent = name[0];
$("userPhoto").style.background = `linear-gradient(135deg, hsl(${randomInt(0, 359)} 75% 70%), hsl(${randomInt(0, 359)} 70% 55%))`;
$("bio").textContent = `Hi, I'm ${name}! ${pick(bios)}`;
$("postCount").textContent = posts.length;
$("mediaCount").textContent = mediaColors.length;
$("postTab").textContent = `${posts.length} Posts`;
$("mediaTab").textContent = `${mediaColors.length} Media`;
$("posts").innerHTML = posts
  .map((p) => {
    const likes = randomInt(20, 5000);
    const comments = randomInt(0, 300);
    const photo = `https://picsum.photos/seed/${randomInt(1, 100000)}/600/600`;
    return `
    <article class="post">
      <img class="post-photo" src="${photo}" alt="Sample photo" loading="lazy" />
      <p>${p.text}</p>
      <div class="post-actions">
        <button class="like" aria-pressed="false" data-likes="${likes}">🤍 ${likes.toLocaleString("en-US")}</button>
        <button class="comment" aria-label="Comment">💬 ${comments}</button>
        <button class="post-share" aria-label="Share">🔗</button>
        <small>${p.date}</small>
      </div>
    </article>`;
  })
  .join("");
$("media").innerHTML = mediaColors
  .map((color, i) => {
    const photo = `https://picsum.photos/seed/media-${i}-${randomInt(1, 100000)}/600/600`;
    return `
    <div class="media-item" style="background:${color}">
      <img src="${photo}" alt="Media photo ${i + 1}" loading="lazy" />
    </div>`;
  })
  .join("");

// ===== 3. Buttons =====
$("posts").onclick = (e) => {
  const button = e.target.closest("button");
  if (!button) return;

  if (button.classList.contains("like")) {
    const liked = button.getAttribute("aria-pressed") !== "true";
    const count = Number(button.dataset.likes) + Number(liked);
    button.setAttribute("aria-pressed", liked);
    button.textContent = `${liked ? "❤️" : "🤍"} ${count.toLocaleString("en-US")}`;
  } else if (button.classList.contains("comment")) {
    alert("Comments: coming soon");
  } else {
    $("share").click(); // same as the profile share button
  }
};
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

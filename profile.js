// ===== 1. Sample data =====
const userList = [
  ["Mina", "online"],
  ["Yuki", "busy"],
  ["Lina", "offline"],
  ["Emma", "online"],
  ["Sofia", "busy"],
  ["Chloe", "online"],
  ["Mei", "offline"],
  ["Linh", "online"],
  ["Putri", "busy"],
  ["Isabela", "online"],
  ["Olivia", "offline"],
  ["Angel", "online"],
];

const bios = [
  "I love singing and chatting with fans. I usually go live on weekend evenings, so come and say hello!",
  "Dancer by day, night owl by night. Tell me about your day when we meet. I love hearing your stories.",
  "Coffee, music and travel make me happy. Recommend me your favorite song at our next fan meeting!",
  "I'm practicing hard for my next stage. Your messages give me so much energy. Thank you for being here!",
  "I started sharing short acoustic covers a few years ago, and somehow that turned into the best community I've ever been part of. On quiet nights I love reading your long notes, trying new harmonies, and planning setlists for our next online fan meet.",
  "Between late-night choreography rehearsals, iced oat lattes, and packing way too many outfits for short trips, my schedule is always a little chaotic. Whenever we get on a call, bring me your weirdest food opinions, book recommendations, or whatever made you smile this week.",
  "Music has always been how I process big changes, and performing live feels like opening a window in a stuffy room. If you're catching up on past streams or saving up questions for the next session, don't hold back—I genuinely love hearing how everyone is doing.",
  "Backstage stories, voice memos I probably shouldn't save, film photos from cities I barely knew how to pronounce—that's usually what lives in my camera roll. Thanks for sticking around through every era and cheering even when rehearsals get messy.",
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

// ===== 2. Helpers =====
const $ = (id) => document.getElementById(id);
const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const pick = (list) => list[randomInt(0, list.length - 1)];
const shuffle = (list) => [...list].sort(() => Math.random() - 0.5);
const formatNumber = (number) => number.toLocaleString("en-US");
const randomPhoto = (prefix = "") =>
  `https://picsum.photos/seed/${prefix}${randomInt(1, 100000)}/600/600`;

// ===== 3. Page data =====
// Use the name from the URL, or pick a random user
const requested = new URLSearchParams(location.search).get("name");
const [name, status] = userList.find(([userName]) => userName === requested) || pick(userList);
const user = { status, stars: randomInt(500, 50000) };

// 2 to 6 posts, newest first
const days = shuffle([...Array(26).keys()])
  .slice(0, randomInt(2, 6))
  .sort((a, b) => b - a);
const texts = shuffle(postTexts);
const posts = days.map((day, i) => ({ date: `Dec ${day + 1}`, text: texts[i] }));

// Background colors shown while media photos load
const mediaColors = Array.from(
  { length: randomInt(3, 15) },
  () => `hsl(${randomInt(0, 359)} 55% 45%)`
);

// ===== 4. Rendering =====
const postTemplate = ({ date, text }) => {
  const likes = randomInt(20, 5000);
  const comments = randomInt(0, 300);

  return `
    <article class="post">
      <img class="post-photo" src="${randomPhoto()}" alt="Sample photo" loading="lazy" />
      <p>${text}</p>
      <div class="post-actions">
        <button class="like" aria-pressed="false" data-likes="${likes}">🤍 ${formatNumber(likes)}</button>
        <button class="comment" aria-label="Comment">💬 ${comments}</button>
        <button class="post-share" aria-label="Share">🔗</button>
        <small>${date}</small>
      </div>
    </article>`;
};

const mediaTemplate = (color, i) => `
  <div class="media-item" style="background:${color}">
    <img src="${randomPhoto(`media-${i}-`)}" alt="Media photo ${i + 1}" loading="lazy" />
  </div>`;

function renderPage() {
  const avatarStart = `hsl(${randomInt(0, 359)} 75% 70%)`;
  const avatarEnd = `hsl(${randomInt(0, 359)} 70% 55%)`;

  document.title = `${name} | myfanmeet.com`;
  $("userName").textContent = name;
  $("userPhoto").textContent = name[0];
  $("userPhoto").style.background = `linear-gradient(135deg, ${avatarStart}, ${avatarEnd})`;
  $("bio").textContent = `Hi, I'm ${name}! ${pick(bios)}`;

  $("postCount").textContent = posts.length;
  $("mediaCount").textContent = mediaColors.length;
  $("postTab").textContent = `${posts.length} Posts`;
  $("mediaTab").textContent = `${mediaColors.length} Media`;

  $("posts").innerHTML = posts.map(postTemplate).join("");
  $("media").innerHTML = mediaColors.map(mediaTemplate).join("");
}

renderPage();

// ===== Live stream (sample data) =====
// Shuffled on every page load, so the first item is a random clip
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

function startStream() {
  const capacity = 10;
  const startedAt = Date.now() - randomInt(600, 7200) * 1000; // 10 min to 2 hours ago
  let viewers = randomInt(1, 9);
  let totalDonations = randomInt(50, 3000);

  const formatMoney = (amount) => `${formatNumber(Math.round(amount))} Cheers`;
  const pad = (number) => String(number).padStart(2, "0");

  function update() {
    const seconds = Math.floor((Date.now() - startedAt) / 1000);
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor(seconds / 60) % 60;

    $("streamViewers").textContent = `${formatNumber(viewers)} / ${formatNumber(capacity)}`;
    $("streamTime").textContent = `${pad(hours)}:${pad(minutes)}:${pad(seconds % 60)}`;
    $("streamTotal").textContent = formatMoney(totalDonations)
    $("streamMin").textContent = "100 Cheers"
  }

  $("streamVideo").src = gifs[0];

  $("stream").hidden = false;
  update();

  setInterval(() => {
    // Simulate viewers and donations changing every 5 seconds
    if (Math.floor(Date.now() / 1000) % 5 === 0) {
      viewers = Math.min(capacity, Math.max(0, viewers + randomInt(-10, 15)));
      totalDonations += randomInt(0, 20);
    }
    update();
  }, 1000);
}

if (status !== "offline") startStream();

// ===== 5. Post actions =====
function toggleLike(button) {
  const liked = button.getAttribute("aria-pressed") !== "true";
  const count = Number(button.dataset.likes) + Number(liked);

  button.setAttribute("aria-pressed", liked);
  button.textContent = `${liked ? "❤️" : "🤍"} ${formatNumber(count)}`;
}

$("posts").onclick = (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  if (button.classList.contains("like")) toggleLike(button);
  else if (button.classList.contains("comment")) alert("Comments: coming soon");
  else $("share").click(); // Same as the profile share button
};

// ===== 6. Bio "More / Less" =====
const bio = $("bio");
const moreButton = $("more");

function setBioExpanded(expanded) {
  bio.classList.toggle("clamped", !expanded);
  moreButton.textContent = expanded ? "Less" : "More";
  moreButton.setAttribute("aria-expanded", expanded);
}

// Collapse the bio and show the button only if the text is cut off
function syncBioClamp() {
  bio.classList.remove("clamped");
  const fullHeight = bio.scrollHeight;

  setBioExpanded(false);
  moreButton.hidden = fullHeight <= bio.clientHeight + 1;
}

moreButton.onclick = () => setBioExpanded(bio.classList.contains("clamped"));
window.addEventListener("load", syncBioClamp);
window.addEventListener("resize", syncBioClamp);
requestAnimationFrame(syncBioClamp);

// ===== 7. Profile actions =====
let isStarred = false;

function showStars() {
  $("starCount").textContent = formatNumber(user.stars + Number(isStarred));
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

$("share").onclick = async () => {
  try {
    if (navigator.share) {
      await navigator.share({ title: name, url: location.href });
    } else {
      await navigator.clipboard.writeText(location.href);
      alert("Link copied");
    }
  } catch (error) {
    // Ignore errors, such as the user closing the share window
  }
};

// ===== 8. Tabs =====
function showTab(tab) {
  ["post", "media"].forEach((t) => $(`${t}Tab`).setAttribute("aria-pressed", t === tab));
  $("posts").hidden = tab !== "post";
  $("media").hidden = tab !== "media";
}

$("postTab").onclick = () => showTab("post");
$("mediaTab").onclick = () => showTab("media");

// ===== 9. Theme (shared with the home page) =====
function setTheme(theme) {
  const isDark = theme === "dark";

  document.documentElement.dataset.theme = theme;
  $("theme").textContent = isDark ? "☀️" : "🌙";
  $("theme").setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
}

let savedTheme;
try {
  savedTheme = localStorage.getItem("theme");
} catch (error) {
  // Storage is unavailable
}

const prefersDark = matchMedia("(prefers-color-scheme: dark)").matches;
setTheme(savedTheme || (prefersDark ? "dark" : "light"));

$("theme").onclick = () => {
  const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(theme);
  try {
    localStorage.setItem("theme", theme);
  } catch (error) {
    // Storage is unavailable
  }
};

document.querySelector(".back").addEventListener("click", (e) => {
  if (history.length > 1) {
    e.preventDefault(); // index.html로 이동하지 않음
    history.back();     // 이전 페이지로
  }
});
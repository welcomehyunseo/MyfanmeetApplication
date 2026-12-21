(function () {
  const homePage = document.createElement("div");
  homePage.className = "homePage";
  homePage.innerHTML = `
<div class="page-wrap">
  <header class="top">
    <div class="bar">
      <div class="brand">
        Myfanmeet
      </div>
      <div class="btn-group">
        <button class="icon-btn" id="settings" aria-label="Settings">
          ${ICON_SETTINGS}
        </button>
        <button class="my-av" id="myProfile" aria-label="My profile">
          ${initials("Oliver Smith")}
        </button> 
      </div>
    </div>
  </header>
  <main>
    <div class="main-row">
      <div class="msg-row">
        <div id="msgs">
          <div class="av" style="background:#26c6da">
          EW
          <span class="unread-badge">3</span>
          </div>
          <div class="av" style="background:#26c61a">
          HS
          <span class="unread-badge">99</span>
         </div>
        </div>
        <button id="msgExpand" class="msg-arrow" aria-label="">›</button>
      </>
    </div>
    <div class="main-row">
      <div class="search">
        <label class="field">
          ${ICON_SEARCH}
          <input id="querySearching" type="search" placeholder="Search..." autocomplete="off" />
        </label>
        <button class="icon-btn" id="searchFilter" aria-label="">
        ${ICON_FILTER_SLIDERS}
      </button>
      </div>
      <div id="listPeople"></div>
    </div>
  </main>
</div>
<button class="fab fab-play" id="fabPlay" aria-label="Play">
  ${ICON_PLAY_OUTLINE}
</button>
`;

  homePage.style.setProperty("--z-fab", MAX_Z_INDEX - 1);

  const ME = { name: "Jiwoo Kim", country: "South Korea", region: "Seoul" };
  const PEOPLE = [
    {
      name: "Minseo Park",
      country: "South Korea",
      region: "Busan",
      on: 1,
      unread: 2,
      stars: "1.3K",
      live: true,
      callWith: "Anan Chaiyasit",
      category: "Singing",
      star: true,
      price: 300,
      waiting: 0,
    },
    {
      name: "Anan Chaiyasit",
      country: "Thailand",
      region: "Bangkok",
      on: 1,
      callWith: "Minseo Park",
      star: true,
      price: 300,
      waiting: 0,
    },
    {
      name: "Emma Johnson",
      country: "United States",
      region: "California",
      on: 0,
      category: "JustChatting",
      price: 300,
      waiting: 0,
    },
    { name: "Sakura Tanaka", country: "Japan", region: "Osaka", on: 1 },
    { name: "Lucas Martin", country: "France", region: "Lyon", on: 0 },
    {
      name: "Mei Lin",
      country: "Taiwan",
      region: "Taipei",
      on: 1,
      unread: 3,
      star: true,
    },
    { name: "Arjun Patel", country: "India", region: "Mumbai", on: 0 },
    { name: "Sofia Rossi", country: "Italy", region: "Florence", on: 1 },
    { name: "Noah Schmidt", country: "Germany", region: "Hamburg", on: 0 },
    {
      name: "Linh Nguyen",
      country: "Vietnam",
      region: "Da Nang",
      on: 1,
      unread: 1,
    },
  ];
  const COLORS = [
    "#d761df",
    "#26c6da",
    "#00acc1",
    "#5e3ebc",
    "#0097a7",
    "#8bbd60",
  ];
  const ACTION_STAR = "ACTION_STAR";
  const ACTION_GIFT = "ACTION_GIFT";
  const ACTION_PLAY = "ACTION_PLAY";
  const ACTION_MSG = "ACTION_MSG";
  const ACTION_USER = "ACTION_USER";

  let openName = null;

  function callColor(name) {
    const idx = PEOPLE.findIndex(function (p) {
      return p.name === name;
    });
    return COLORS[(idx < 0 ? 0 : idx) % COLORS.length];
  }

  function rowPerson(p, i, me) {
    let c = COLORS[i % COLORS.length];

    return `
<div class="row ${me ? "me" : ""}${!me && p.name === openName ? " open" : ""}" data-name="${esc(p.name)}">
  <div class="profile">
    <div class="av-group">
      <div class="av" style="background:${c}">
        ${initials(p.name)}${p.on || me ? (p.callWith ? "" : "<i></i>") : ""}      
      </div>
      ${
        p.callWith
          ? `<div class="call-av" style="background:${callColor(p.callWith)}" title="${esc(p.callWith)}">
        ${initials(p.callWith)}
      </div>`
          : ``
      }   
    </div>
    <div class="info">
      <div class="name">
        ${esc(p.name)}${me ? `<span class="tag">Me</span>` : ""}
        ${p.star ? `<span class="star-badge">${ICON_STAR}</span>` : ""}
        ${p.category ? `<span class="cat" data-cat="${esc(p.category)}">${esc(p.category)}</span>` : ""}
      </div>
      <div class="sub">
        ${ICON_PIN}${esc(p.country)} · ${esc(p.region)}
      </div>
    </div>
    ${me ? `<button class="icon-btn" type="button" aria-label="알림">${ICON_BELL}</button>` : ""}
  </div>
</div>
  
`;
  }

  function homeRender() {
    let q = homePage
      .querySelector("#querySearching")
      .value.trim()
      .toLowerCase();
    let res = PEOPLE.filter(function (p) {
      return (
        (p.name + " " + p.country + " " + p.region).toLowerCase().indexOf(q) >
        -1
      );
    });
    homePage.querySelector("#listPeople").innerHTML = res.length
      ? res
          .map(function (p, i) {
            return rowPerson(p, i + 1);
          })
          .join("")
      : '<div class="empty">No contacts found</div>';
  }

  homePage.querySelector("#settings").addEventListener("click", function () {
    toast("Settings");
  });

  homePage
    .querySelector("#querySearching")
    .addEventListener("input", homeRender);
  homePage.querySelector("#listPeople").addEventListener("click", function (e) {
    const row = e.target.closest(".row");
    if (!row) return;

    const person = PEOPLE.find(function (p) {
      return p.name === row.dataset.name;
    });
    //if (person) pushPage("profile", person);
  });
  homePage.querySelector("#listPeople").addEventListener("click", function (e) {
    const row = e.target.closest(".row");
    if (!row || row.classList.contains("me")) return;
    const name = row.dataset.name;

    toast(name + "'s stream")
  });
  homePage
    .querySelector(".homePage #fabPlay")
    .addEventListener("click", function () {
      toast("Play");
      // pushPage("play"); // 이동할 페이지가 정해지면 활성화
    });
  homePage.querySelector("#listPeople").addEventListener("click", function (e) {
    const av = e.target.closest(".av-group");
    if (!av) return;
    const row = av.closest(".row");
    if (!row || row.classList.contains("me")) return;

    const name = row.dataset.name;
    
    toast(name + "'s profile");
    pushPage("profile", name);
  });

  addPage("home", homePage, homeRender);
})();

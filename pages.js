const pages = new Map(); // name -> { el, render }
const pageStack = [];    // 열린 페이지 이름들

function addPage(name, el, render) {
  pages.set(name, { el, render });
}

const SLIDE_MS = 100;

function pushPage(name, params) {
  const p = pages.get(name);
  if (!p) return console.warn("Unregistered Page:", name);
  if (pageStack.includes(name)) return;

  pageStack.push(name);
  p.el.classList.add("page-slide");
  p.el.style.zIndex = 100 + pageStack.length;

  setTimeout(function () {
    if (!pageStack.includes(name)) return;
    document.querySelector("#app").appendChild(p.el);
    if (p.render) p.render(params);

    // 강제 리플로우: 시작 위치(translateX(100%))를 먼저 확정
    void p.el.offsetWidth;
    p.el.classList.add("in");
  }, SLIDE_MS);
}

function removePage(p) {
  p.el.classList.remove("in");
  // transitionend 대신 타이머 사용 (이벤트 누락 방지)
  setTimeout(function () {
    // 슬라이드 도중 다시 열렸다면 제거하지 않음
    if (p.el.classList.contains("in")) return;
    p.el.remove();
  }, SLIDE_MS);
}

function popPage() {
  const name = pageStack.pop();
  if (name) removePage(pages.get(name));
}

function closePage(name) {
  const i = pageStack.indexOf(name);
  if (i === -1) return;
  pageStack.splice(i, 1);
  removePage(pages.get(name));
}
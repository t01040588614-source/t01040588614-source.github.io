/*
  모든 페이지 공통 동작
  - 헤더, 모바일 메뉴(바깥 클릭·ESC·화면 크기 변경·포커스), 현재 섹션 표시(aria-current)
  - 언어 전환, 등장 효과(IntersectionObserver가 없으면 바로 보이게), 복사, 메일 주소
  - 스크린샷 확대 갤러리, 이미지 실패 대비
  - 홈·상세 화면을 data.js로 다시 그리기 (빌드된 HTML은 자바스크립트가 없을 때를 위한 것)
*/
(function () {
  var H = window.HON, R = H.R;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var t = H.t, esc = H.esc;
  var hasIO = "IntersectionObserver" in window;
  H.ROOT = document.body.getAttribute("data-root") || ""; /* 404처럼 깊은 주소에서도 링크가 맞게 */
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 헤더 ---------- */
  var bar = $(".top");
  function onScroll() { if (bar) bar.classList.toggle("scrolled", window.scrollY > 8); }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------- 모바일 메뉴 ---------- */
  var nav = $("#site-nav"), btn = $(".menu-btn"), mq = window.matchMedia ? matchMedia("(max-width: 820px)") : null;
  function isOpen() { return !!nav && nav.classList.contains("open"); }
  function setMenu(open, focusBack) {
    if (!nav || !btn) return;
    nav.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", t(open ? "menu.close" : "menu.open"));
    document.body.classList.toggle("menu-open", open);
    if (open) { var f = $("a, button", nav); if (f) f.focus(); }
    else if (focusBack) btn.focus();
  }
  if (btn) btn.addEventListener("click", function () { setMenu(!isOpen()); });
  if (nav) $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { if (isOpen()) setMenu(false); }); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && isOpen()) { setMenu(false, true); return; }
    /* 메뉴가 열려 있을 때 Tab이 메뉴 밖으로 나가지 않게 */
    if (e.key === "Tab" && isOpen()) {
      var items = $$("a, button", nav).concat([btn]);
      var first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  document.addEventListener("click", function (e) { if (isOpen() && !nav.contains(e.target) && !btn.contains(e.target)) setMenu(false); });
  if (mq) { var onMq = function () { if (!mq.matches && isOpen()) setMenu(false); }; if (mq.addEventListener) mq.addEventListener("change", onMq); else if (mq.addListener) mq.addListener(onMq); }

  $$(".lang button").forEach(function (b) { b.addEventListener("click", function () { H.setLang(b.dataset.lang); }); });

  /* ---------- 알림·복사 ---------- */
  var toastEl;
  H.toast = function (msg) {
    if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "toast"; toastEl.setAttribute("role", "status"); toastEl.setAttribute("aria-live", "polite"); document.body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.classList.add("show");
    clearTimeout(H._tt); H._tt = setTimeout(function () { toastEl.classList.remove("show"); }, 2400);
  };
  function copyText(v) {
    var done = function () { H.toast(t("contact.copied")); }, fail = function () { H.toast(t("contact.copyfail")); };
    if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext !== false) { navigator.clipboard.writeText(v).then(done, function () { legacy(v) ? done() : fail(); }); return; }
    legacy(v) ? done() : fail();
  }
  function legacy(v) {
    try {
      var ta = document.createElement("textarea"); ta.value = v; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select(); var ok = document.execCommand("copy"); document.body.removeChild(ta); return ok;
    } catch (e) { return false; }
  }
  document.addEventListener("click", function (e) { var c = e.target.closest("[data-copy]"); if (c) copyText(c.getAttribute("data-copy")); });

  /* ---------- 등장 효과 ---------- */
  var io = hasIO && !reduce ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -6% 0px" }) : null;
  /* 화면 안에 이미 있는 것은 바로 보이게, 나머지만 스크롤할 때 나타나게. CSS는 html.ready일 때만 숨겨요. */
  H.reveal = function (root) {
    var vh = window.innerHeight || 800;
    $$(".rv:not(.in)", root).forEach(function (el) {
      if (!io || el.getBoundingClientRect().top < vh) el.classList.add("in"); else io.observe(el);
    });
  };

  /* ---------- 이미지 실패 대비 ---------- */
  function markFail(img) {
    if (img.dataset.failed) return; img.dataset.failed = "1";
    var box = img.parentNode; if (!box) return;
    box.classList.add("img-fail");
    box.setAttribute("data-fail", img.getAttribute("alt") || t("img.fail"));
  }
  document.addEventListener("error", function (e) { if (e.target && e.target.tagName === "IMG") markFail(e.target); }, true);
  function scanImgs() { $$("img").forEach(function (i) { if (i.complete && i.naturalWidth === 0 && i.getAttribute("src")) markFail(i); }); }

  /* ---------- 메일 ---------- */
  function fillMail() {
    $$("[data-mail]").forEach(function (a) { a.href = "mailto:" + H.EMAIL; });
    $$("[data-mail-text]").forEach(function (s) { s.textContent = H.EMAIL; });
    $$("[data-copy-mail]").forEach(function (b) { b.setAttribute("data-copy", H.EMAIL); });
    var q = R.inquiry("tester");
    if (q) {
      $$("[data-tester]").forEach(function (a) { a.href = R.mailto(q); });
      $$("[data-tester-copy]").forEach(function (b) { b.setAttribute("data-copy", R.formText(q)); });
    }
    $$("[data-inhref]").forEach(function (a) { a.href = R.inHref(a.getAttribute("data-inhref")); });
    $$("[data-page]").forEach(function (a) { a.href = R.pageUrl(a.getAttribute("data-page")); });
  }

  /* ---------- 갤러리 ---------- */
  var gl, glImg, glCap, glCount, glList = [], glIdx = 0, glFrom = null;
  function buildGallery() {
    gl = document.createElement("div");
    gl.className = "lb"; gl.hidden = true;
    gl.setAttribute("role", "dialog"); gl.setAttribute("aria-modal", "true"); gl.setAttribute("aria-label", t("detail.shots"));
    gl.innerHTML = '<div class="lb-stage"><img alt=""><p class="lb-cap"></p></div>' +
      '<div class="lb-bar"><span class="lb-count mono"></span><div class="lb-btns">' +
      '<button type="button" class="btn ghost lb-prev"></button><button type="button" class="btn ghost lb-next"></button><button type="button" class="btn lb-close"></button></div></div>';
    document.body.appendChild(gl);
    glImg = $(".lb-stage img", gl); glCap = $(".lb-cap", gl); glCount = $(".lb-count", gl);
    $(".lb-prev", gl).addEventListener("click", function () { show(glIdx - 1); });
    $(".lb-next", gl).addEventListener("click", function () { show(glIdx + 1); });
    $(".lb-close", gl).addEventListener("click", closeG);
    gl.addEventListener("click", function (e) { if (e.target === gl || e.target.classList.contains("lb-stage")) closeG(); });
    gl.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { e.preventDefault(); closeG(); }
      else if (e.key === "ArrowLeft") show(glIdx - 1);
      else if (e.key === "ArrowRight") show(glIdx + 1);
      else if (e.key === "Tab") {
        var f = $$("button", gl).filter(function (b) { return !b.hidden; }), first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }
  function labelG() {
    $(".lb-prev", gl).textContent = "← " + t("g.prev"); $(".lb-next", gl).textContent = t("g.next") + " →"; $(".lb-close", gl).textContent = t("g.close");
    gl.setAttribute("aria-label", t("detail.shots"));
  }
  function show(i) {
    var n = glList.length; glIdx = (i + n) % n;
    var a = glList[glIdx], im = $("img", a);
    var alt = a.getAttribute("aria-label") || a.getAttribute("data-alt") || (im && im.getAttribute("alt")) || "";
    glImg.src = a.getAttribute("href"); glImg.alt = alt; glCap.textContent = alt;
    glCount.textContent = (glIdx + 1) + " " + t("g.of") + " " + n;
    $(".lb-prev", gl).hidden = $(".lb-next", gl).hidden = n < 2;
  }
  function openG(a) {
    if (!gl) buildGallery();
    labelG();
    var g = a.getAttribute("data-gallery");
    glList = $$('[data-gallery="' + g + '"]');
    glFrom = a;
    gl.hidden = false; document.body.classList.add("lb-open");
    show(Math.max(0, glList.indexOf(a)));
    $(".lb-close", gl).focus();
  }
  function closeG() {
    if (!gl || gl.hidden) return;
    gl.hidden = true; document.body.classList.remove("lb-open"); glImg.removeAttribute("src");
    if (glFrom && glFrom.offsetParent !== null) glFrom.focus(); else if (glFrom) { var v = $$('[data-gallery="' + glFrom.getAttribute("data-gallery") + '"]').filter(function (x) { return x.offsetParent !== null; })[0]; if (v) v.focus(); }
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest("a[data-gallery]");
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault(); openG(a);
  });

  /* ---------- 현재 섹션 표시 ---------- */
  var spy = null;
  function setupSpy() {
    if (spy) spy.disconnect();
    var links = $$('a[href^="#"]', nav || document.createElement("div")).concat($$(".d-toc a"));
    var map = {};
    links.forEach(function (a) { var id = a.getAttribute("href").slice(1); if (id && document.getElementById(id)) (map[id] = map[id] || []).push(a); });
    var ids = Object.keys(map);
    if (!ids.length || !hasIO) return;
    function mark(id) { links.forEach(function (a) { if (a.getAttribute("href") === "#" + id) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current"); }); }
    spy = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) mark(e.target.id); }); }, { rootMargin: "-40% 0px -55% 0px" });
    ids.forEach(function (id) { spy.observe(document.getElementById(id)); });
  }

  /* ---------- 홈·상세 그리기 ---------- */
  function renderPage() {
    var el;
    if ((el = $("#now-list"))) el.innerHTML = R.now();
    if ((el = $("#game-list"))) el.innerHTML = R.list("game");
    if ((el = $("#software-list"))) el.innerHTML = R.list("software");
    if ((el = $("#devlog-list"))) el.innerHTML = R.devlog();
    if ((el = $("#channels"))) el.innerHTML = R.channels();
    if ((el = $("#inquiries"))) el.innerHTML = R.inquiries();
    var more = $("#devlog-more");
    if (more) { more.hidden = R.devlogCount() <= 6; setLog(more.getAttribute("aria-expanded") === "true"); }
    var d = $("#detail[data-project]") || $("#detail");
    if (d && $("body.detail")) {
      var id = d.getAttribute("data-project") || new URLSearchParams(location.search).get("id");
      var p = R.find(id);
      if (p) {
        d.innerHTML = R.detail(p);
        document.title = H.L(p.title) + " — H:ON";
        var md = $('meta[name="description"]'); if (md) md.setAttribute("content", H.L(p.summary));
      } else {
        document.title = t("detail.notfound") + " — H:ON";
        d.innerHTML = '<section class="nf"><div class="wrap"><span class="mono">404</span><h1>' + esc(t("detail.notfound")) + '</h1><a class="btn" href="' + R.inHref("index.html") + '">' + esc(t("nf.home")) + "</a></div></section>";
      }
    }
  }
  function setLog(open) {
    var list = $("#devlog-list"), more = $("#devlog-more"); if (!list || !more) return;
    list.classList.toggle("open", open); more.setAttribute("aria-expanded", String(open));
    more.textContent = t(open ? "devlog.less" : "devlog.more");
  }
  var moreBtn = $("#devlog-more");
  if (moreBtn) moreBtn.addEventListener("click", function () { setLog(moreBtn.getAttribute("aria-expanded") !== "true"); });

  function all() {
    H.applyI18n(); renderPage(); fillMail(); setMenu(false);
    if (gl && !gl.hidden) labelG();
    H.reveal(document); setupSpy(); scanImgs();
    document.documentElement.classList.add("ready");
  }
  document.addEventListener("hon:lang", all);
  all();
  /* 주소의 #위치가 다시 그린 뒤에 생기면 그쪽으로 이동 */
  if (location.hash && location.hash.length > 1) { var tgt = document.getElementById(location.hash.slice(1)); if (tgt) tgt.scrollIntoView(); }
})();

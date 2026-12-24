/*
  화면 조각을 만드는 함수 모음 — 브라우저와 빌드(tools/build.js)가 같이 써요.
  여기서는 문서(document)를 건드리지 않고 HTML 문자열만 돌려줘요.
*/
var HON = window.HON = window.HON || {};

(function (H) {
  var R = H.R = {};
  function t(k) { return H.t(k); }
  function L(v) { return H.L(v); }
  function esc(s) { return H.esc(s); }

  R.visible = function () { return H.PROJECTS.filter(function (p) { return p.visible !== false; }); };
  R.find = function (id) { return R.visible().filter(function (p) { return p.id === id; })[0] || null; };
  R.lq = function (sep) { return H.lang === "en" ? (sep || "?") + "lang=en" : ""; };
  /* 상세 페이지 주소 — 빌드된 페이지가 있으면 아이디.html, 없으면 project.html?id= */
  R.pageUrl = function (id) {
    var built = (H.BUILT || []).indexOf(id) >= 0;
    var root = H.ROOT || "";
    return built ? root + id + ".html" + R.lq("?") : root + "project.html?id=" + encodeURIComponent(id) + R.lq("&");
  };
  R.inHref = function (path) {
    if (H.lang !== "en") return path;
    var hash = "", i = path.indexOf("#");
    if (i >= 0) { hash = path.slice(i); path = path.slice(0, i); }
    return path + (path.indexOf("?") < 0 ? "?" : "&") + "lang=en" + hash;
  };

  function img(src, alt, w, h, opt) {
    opt = opt || {};
    return '<img src="' + esc(src) + '" alt="' + esc(alt) + '" width="' + (w || 960) + '" height="' + (h || 540) + '"' +
      (opt.eager ? (opt.high ? ' fetchpriority="high"' : "") : ' loading="lazy"') + ' decoding="async">';
  }
  R.img = img;
  function chip(text, on) { return '<span class="chip' + (on ? " on" : "") + '">' + esc(text) + "</span>"; }
  function statusChip(p) { return chip(L(H.STATUS[p.status]), p.status === "prep" || p.status === "live"); }
  function facts(p, cls) {
    if (!p.facts || !p.facts.length) return "";
    return '<dl class="' + (cls || "facts") + '">' + p.facts.map(function (f) { return "<div><dt>" + esc(L(f.l)) + "</dt><dd>" + esc(L(f.v)) + "</dd></div>"; }).join("") + "</dl>";
  }
  R.statusChip = statusChip;

  /* ---------- 홈 ---------- */
  R.now = function () {
    return R.visible().map(function (p) {
      return '<li><a href="' + R.pageUrl(p.id) + '"><b>' + esc(L(p.title)) + "</b><span>" + esc(L(p.genre)) + "</span><em>" + esc(L(H.STATUS[p.status])) + "</em></a></li>";
    }).join("");
  };

  function showcase(p, i) {
    var url = R.pageUrl(p.id);
    var shots = (p.shots || []).slice(0, 3).map(function (s, k) {
      return '<a class="mini" href="' + esc(s.src) + '" data-gallery="home-' + p.id + '" data-index="' + k + '" aria-label="' + esc(L(s.alt)) + '">' + img(s.src, "", s.w, s.h) + "</a>";
    }).join("");
    var hidden = (p.shots || []).slice(3).map(function (s, k) {
      return '<a hidden href="' + esc(s.src) + '" data-gallery="home-' + p.id + '" data-index="' + (k + 3) + '" data-alt="' + esc(L(s.alt)) + '" data-w="' + s.w + '" data-h="' + s.h + '"></a>';
    }).join("");
    var acts = '<a class="btn" href="' + url + '">' + esc(t("show.detail")) + ' <span aria-hidden="true">→</span></a>' +
      (p.tester ? '<a class="btn ghost" href="#tester">' + esc(t("show.tester")) + "</a>" : "") +
      (p.links && p.links.code ? '<a class="btn ghost" href="' + esc(p.links.code) + '" target="_blank" rel="noopener noreferrer">' + esc(t("detail.code")) + ' <span aria-hidden="true">↗</span></a>' : "");
    return '<article class="show rv' + (p.type === "software" ? " soft" : "") + '" aria-labelledby="show-' + p.id + '">' +
      '<a class="show-media" href="' + url + '" tabindex="-1" aria-hidden="true"' + (p.coverPos ? ' style="--pos:' + esc(p.coverPos) + '"' : "") + ">" + img(p.cover, "", p.coverW, p.coverH, { eager: i === 0 }) + "</a>" +
      '<div class="show-body">' +
        '<div class="show-main">' +
          '<div class="show-tags">' + statusChip(p) + p.platforms.map(function (x) { return chip(L(x)); }).join("") + "</div>" +
          '<span class="mono">' + esc(L(p.genre)) + "</span>" +
          '<h3 id="show-' + p.id + '"><a href="' + url + '">' + esc(L(p.title)) + "</a></h3>" +
          '<p class="sub">' + esc(L(p.subtitle)) + "</p>" +
          "<p>" + esc(L(p.summary)) + "</p>" +
          '<div class="acts">' + acts + "</div>" +
        "</div>" +
        '<div class="show-side">' + facts(p) +
          (shots ? '<div class="minis" role="group" aria-label="' + esc(t("card.shots")) + '">' + shots + hidden + "</div>" : "") +
        "</div>" +
      "</div></article>";
  }
  function card(p) {
    var thumb = p.cover ? '<div class="thumb">' + img(p.cover, L(p.coverAlt), p.coverW, p.coverH) + "</div>"
      : '<div class="thumb type" aria-hidden="true"><span>' + esc(p.coverText || L(p.title)) + "</span></div>";
    return '<a class="card rv" href="' + R.pageUrl(p.id) + '">' + thumb +
      '<div class="body"><div class="row"><span class="mono">' + esc(L(p.genre)) + "</span>" + statusChip(p) + "</div>" +
      "<h3>" + esc(L(p.title)) + "</h3><p>" + esc(L(p.summary)) + "</p>" +
      '<div class="meta"><span>' + p.platforms.map(function (x) { return esc(L(x)); }).join(" · ") + '</span><b aria-hidden="true">→</b></div></div></a>';
  }
  R.list = function (type) {
    var list = R.visible().filter(function (p) { return p.type === type; });
    var big = list.filter(function (p) { return p.featured && p.cover; });
    var small = list.filter(function (p) { return !(p.featured && p.cover); });
    return big.map(showcase).join("") + (small.length ? '<div class="grid">' + small.map(card).join("") + "</div>" : "");
  };

  R.devlog = function () {
    var items = [];
    R.visible().forEach(function (p) { (p.updates || []).forEach(function (u) { items.push({ d: u.date, tag: L(p.title), href: R.pageUrl(p.id) + "#d-updates", text: L(u) }); }); });
    (H.STUDIO_LOG || []).forEach(function (u) { items.push({ d: u.date, tag: t("devlog.studio"), href: null, text: L(u) }); });
    items.sort(function (a, b) { return (b.d.length > 7 ? b.d : b.d + "-00").localeCompare(a.d.length > 7 ? a.d : a.d + "-00"); });
    return items.map(function (x, i) {
      var d = x.d.split("-"), label = d.length === 3 ? x.d.replace(/-/g, ".") : d[0] + "." + d[1];
      return '<li' + (i >= 6 ? ' class="more"' : "") + '><time datetime="' + x.d + '">' + label + '</time><span class="tag">' +
        (x.href ? '<a href="' + x.href + '">' + esc(x.tag) + "</a>" : esc(x.tag)) + "</span><p>" + esc(x.text) + "</p></li>";
    }).join("");
  };
  R.devlogCount = function () {
    var n = (H.STUDIO_LOG || []).length;
    R.visible().forEach(function (p) { n += (p.updates || []).length; });
    return n;
  };

  R.channels = function () {
    return H.CHANNELS.map(function (c) {
      return c.url ? '<a class="channel" href="' + esc(c.url) + '" target="_blank" rel="noopener noreferrer"><b>' + esc(c.name) + "</b><span>" + esc(t("channel.open")) + ' <span aria-hidden="true">↗</span></span></a>'
                   : '<div class="channel soon"><b>' + esc(c.name) + "</b><span>" + esc(t("channel.soon")) + "</span></div>";
    }).join("");
  };

  R.mailto = function (q) { return "mailto:" + H.EMAIL + "?subject=" + encodeURIComponent(L(q.subject)) + "&body=" + encodeURIComponent(L(q.body)); };
  R.formText = function (q) { return (H.lang === "en" ? "To: " : "받는 사람: ") + H.EMAIL + "\n" + (H.lang === "en" ? "Subject: " : "제목: ") + L(q.subject) + "\n\n" + L(q.body); };
  R.inquiries = function () {
    return H.INQUIRIES.filter(function (q) { return q.id !== "tester"; }).map(function (q) {
      return '<li><b>' + esc(L(q.title)) + '</b><span class="mono">' + esc(L(q.subject)) + '</span><div class="acts">' +
        '<a class="btn" href="' + esc(R.mailto(q)) + '">' + esc(t("contact.write")) + "</a>" +
        '<button class="btn ghost" type="button" data-copy="' + esc(R.formText(q)) + '">' + esc(t("contact.copyform")) + "</button></div></li>";
    }).join("");
  };
  R.inquiry = function (id) { return H.INQUIRIES.filter(function (q) { return q.id === id; })[0]; };

  /* ---------- 상세 ---------- */
  function sec(id, label, title, inner, cls) {
    return '<section class="d-sec rv' + (cls ? " " + cls : "") + '" id="d-' + id + '" aria-labelledby="d-' + id + '-h">' +
      '<header class="d-sec-h"><span class="mono">' + esc(label) + '</span><h2 id="d-' + id + '-h">' + esc(title) + "</h2></header>" + inner + "</section>";
  }
  function gallery(p, group) {
    if (!p.shots || !p.shots.length) return '<p class="muted">' + esc(t("detail.noshots")) + "</p>";
    return '<div class="gal">' + p.shots.map(function (s, k) {
      var tall = s.h > s.w;
      return '<a class="g-item' + (tall ? " tall" : "") + '" href="' + esc(s.src) + '" data-gallery="' + group + '" data-index="' + k + '">' +
        img(s.src, L(s.alt), s.w, s.h) + '<span class="g-cap">' + esc(L(s.alt)) + "</span></a>";
    }).join("") + "</div>" + (p.shotNote ? '<p class="muted">' + esc(L(p.shotNote)) + "</p>" : "");
  }
  function storeBtn(url, label) {
    if (url) return '<a class="btn" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(label) + ' <span aria-hidden="true">↗</span></a>';
    return '<span class="btn" aria-disabled="true">' + esc(label) + " · " + esc(t("detail.soon")) + "</span>";
  }

  R.detail = function (p) {
    var title = L(p.title), parts = [], toc = [];
    function add(id, labelKey, html) { toc.push([id, t(labelKey)]); parts.push(html); }

    /* 소개 */
    var ov = L(p.body).map(function (x) { return '<p class="lead">' + esc(x) + "</p>"; }).join("") + facts(p, "facts d-facts");
    if (p.audience) ov += '<div class="kv"><span class="mono">' + esc(t("detail.audience")) + "</span><p>" + esc(L(p.audience)) + "</p></div>";
    if (p.stack) ov += '<div class="kv"><span class="mono">' + esc(t("detail.stack")) + '</span><div class="stack">' + p.stack.map(function (s) { return "<span>" + esc(s) + "</span>"; }).join("") + "</div></div>";
    if (p.quality) ov += '<div class="kv"><span class="mono">' + esc(t("detail.quality")) + " · " + esc(p.quality.date.replace(/-/g, ".")) + " " + esc(t("detail.qualityAt")) + '</span><dl class="facts q">' +
      p.quality.items.map(function (q) { return "<div><dt>" + esc(L(q.l)) + "</dt><dd>" + esc(q.v) + "</dd></div>"; }).join("") + "</dl></div>";
    add("overview", "detail.overview", sec("overview", "01", t("detail.overview"), ov));

    if (p.world) add("world", "detail.world", sec("world", "", t("detail.world"),
      '<blockquote class="quote"><p>' + esc(L(p.world.quote)) + "</p></blockquote>" + L(p.world.text).map(function (x) { return "<p>" + esc(x) + "</p>"; }).join(""), "world"));

    if (p.cast) add("cast", "detail.cast", sec("cast", "", t("detail.cast"),
      '<ul class="cast">' + p.cast.map(function (c) { return '<li><b translate="no">' + esc(L(c.name)) + "</b><span>" + esc(L(c.role)) + "</span><p>" + esc(L(c.note)) + "</p></li>"; }).join("") + "</ul>"));

    if (p.classes) add("classes", "detail.classes", sec("classes", "", t("detail.classes"),
      '<ul class="classes">' + p.classes.items.map(function (c, i) { return '<li><span class="mono">' + (i < 9 ? "0" : "") + (i + 1) + "</span>" + esc(L(c)) + "</li>"; }).join("") + "</ul>" +
      '<p class="muted">' + esc(L(p.classes.note)) + "</p>"));

    if (p.systems) add("systems", p.bosses ? "detail.combat" : "detail.systems", sec("systems", "", t(p.bosses ? "detail.combat" : "detail.systems"),
      '<ul class="sys">' + p.systems.map(function (s) { return "<li><b>" + esc(L(s.t)) + "</b><p>" + esc(L(s.d)) + "</p></li>"; }).join("") + "</ul>"));

    if (p.bosses) add("bosses", "detail.bosses", sec("bosses", "", t("detail.bosses"),
      '<ul class="bosses">' + p.bosses.map(function (b) {
        return "<li>" + (b.src ? '<a class="b-img" href="' + esc(b.src) + '" data-gallery="boss-' + p.id + '">' + img(b.src, b.name, 960, 540) + "</a>" : "") +
          '<div><b translate="no">' + esc(b.name) + "</b>" + (b.pattern ? '<span class="mono">' + esc(t("detail.pattern")) + ' · <span translate="no">' + esc(b.pattern) + "</span></span>" : "") +
          "<p>" + esc(L(b.note)) + "</p></div></li>";
      }).join("") + "</ul>" + (p.bossNote ? '<p class="muted">' + esc(L(p.bossNote)) + "</p>" : "")));

    if (p.chapters) add("chapters", "detail.chapters", sec("chapters", "", t("detail.chapters"),
      '<div class="chap">' + p.chapters.map(function (part) {
        return "<div><h3>" + esc(L(part.part)) + "</h3><ol>" + part.items.map(function (name, i) {
          return '<li><span class="mono">' + esc(t("detail.ch").replace("{n}", part.from + i)) + '</span><span translate="no">' + esc(name) + "</span></li>";
        }).join("") + "</ol></div>";
      }).join("") + "</div>"));

    if (p.type === "game" || (p.shots && p.shots.length)) add("shots", "detail.shots", sec("shots", "", t("detail.shots"), gallery(p, "d-" + p.id)));

    if (p.trailer) add("trailer", "detail.trailer", sec("trailer", "", t("detail.trailer"),
      '<video controls preload="none" playsinline poster="' + esc(p.trailer.poster) + '" width="' + p.trailer.w + '" height="' + p.trailer.h + '"><source src="' + esc(p.trailer.src) + '" type="video/mp4"></video>' +
      '<p class="muted">' + esc(L(p.trailer.caption)) + "</p>"));

    if (p.progress) add("progress", "detail.progress", sec("progress", "", t("detail.progress"),
      '<div class="prog"><div><h3>' + esc(t("detail.done")) + '</h3><ul class="done">' + p.progress.done.map(function (x) { return "<li>" + esc(L(x)) + "</li>"; }).join("") +
      "</ul></div><div><h3>" + esc(t("detail.next")) + '</h3><ul class="todo">' + p.progress.next.map(function (x) { return "<li>" + esc(L(x)) + "</li>"; }).join("") + "</ul></div></div>"));

    /* 받는 곳 */
    var stores = [];
    p.platforms.forEach(function (x) { if (x.store) stores.push(storeBtn(p.links && p.links[x.store], t(x.store === "googlePlay" ? "detail.gp" : "detail.steam"))); });
    if (p.type === "software") stores.push(storeBtn(p.links && p.links.web, t("detail.service")));
    if (p.links && p.links.code) stores.push('<a class="btn ghost" href="' + esc(p.links.code) + '" target="_blank" rel="noopener noreferrer">' + esc(t("detail.code")) + ' <span aria-hidden="true">↗</span></a>');
    var side = (stores.length ? '<div class="d-box"><span class="mono">' + esc(t("detail.links")) + '</span><div class="d-stores">' + stores.join("") + "</div>" +
      (p.tester ? '<a class="btn ghost" href="' + R.inHref("index.html#tester") + '">' + esc(t("show.tester")) + ' <span aria-hidden="true">→</span></a>' : "") + "</div>" : "");

    var ups = p.updates && p.updates.length
      ? '<ol class="d-log">' + p.updates.slice().sort(function (a, b) { return (b.date.length > 7 ? b.date : b.date + "-00").localeCompare(a.date.length > 7 ? a.date : a.date + "-00"); }).map(function (u) { return '<li><time datetime="' + u.date + '">' + u.date.replace(/-/g, ".") + "</time><p>" + esc(L(u)) + "</p></li>"; }).join("") + "</ol>"
      : '<p class="muted">' + esc(t("detail.noupdates")) + "</p>";
    add("updates", "detail.updates", sec("updates", "", t("detail.updates"), ups));

    var hero = p.cover
      ? '<figure class="d-cover">' + img(p.cover, L(p.coverAlt), p.coverW, p.coverH, { eager: true, high: true }) + "</figure>"
      : '<figure class="d-cover type" aria-hidden="true"><span>' + esc(p.coverText || title) + "</span></figure>";

    var others = R.visible().filter(function (x) { return x.id !== p.id; }).map(function (x) {
      return '<a class="o-item" href="' + R.pageUrl(x.id) + '"><span class="mono">' + esc(L(x.genre)) + "</span><b>" + esc(L(x.title)) + "</b><span>" + esc(L(H.STATUS[x.status])) + "</span></a>";
    }).join("");

    return '<section class="d-hero"><div class="wrap">' +
        '<a class="link back" href="' + R.inHref("index.html#" + (p.type === "game" ? "games" : "software")) + '"><span aria-hidden="true">←</span> ' + esc(t("detail.back")) + "</a>" +
        '<div class="d-head"><div><div class="show-tags">' + statusChip(p) + p.platforms.map(function (x) { return chip(L(x)); }).join("") + "</div>" +
          '<span class="mono">' + esc(L(p.genre)) + "</span><h1>" + esc(title) + '</h1><p class="sub">' + esc(L(p.subtitle)) + "</p></div>" +
          '<dl class="d-meta"><div><dt>' + esc(t("detail.status")) + "</dt><dd>" + esc(L(H.STATUS[p.status])) + "</dd></div>" +
          "<div><dt>" + esc(t("detail.platform")) + "</dt><dd>" + p.platforms.map(function (x) { return esc(L(x)); }).join("<br>") + "</dd></div>" +
          "<div><dt>" + esc(t("detail.release")) + "</dt><dd>" + esc(t(p.released ? "detail.released" : "detail.notyet")) + "</dd></div></dl></div>" +
        hero + "</div></section>" +
      '<nav class="d-toc" aria-label="' + esc(t("detail.onthis")) + '"><div class="wrap"><ul>' + toc.map(function (x) { return '<li><a href="#d-' + x[0] + '">' + esc(x[1]) + "</a></li>"; }).join("") + "</ul></div></nav>" +
      '<div class="wrap d-grid"><div class="d-main">' + parts.join("") + "</div>" +
        '<aside class="d-side">' + side + "</aside></div>" +
      '<section class="d-others"><div class="wrap"><h2 class="mono">' + esc(t("detail.other")) + '</h2><div class="o-grid">' + others + "</div></div></section>";
  };
})(HON);

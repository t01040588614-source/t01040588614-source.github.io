/*
  H:ON 페이지 빌드 — node tools/build.js
  _src/ 의 틀과 assets/js/data.js 의 내용을 합쳐서 index.html, 아이디.html, privacy.html, 404.html, sitemap.xml 을 만들어요.
  만들어진 HTML에는 한국어 내용이 미리 들어가 있어서, 자바스크립트가 꺼져 있어도 보이고 검색에도 잡혀요.
  외부 패키지는 쓰지 않아요 (Node.js만 있으면 돼요).
*/
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.resolve(__dirname, "..");
const SRC = path.join(ROOT, "_src");
const rd = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");
const wr = (p, s) => { fs.writeFileSync(path.join(ROOT, p), s); console.log("  만듦  " + p); };

/* 브라우저 대신 쓸 최소한의 환경 */
const ctx = {
  location: { search: "", href: "https://example.invalid/" },
  localStorage: { getItem: () => null, setItem: () => {} },
  URLSearchParams, URL, console, encodeURIComponent
};
ctx.window = ctx;
vm.createContext(ctx);
["assets/js/data.js", "assets/js/i18n.js", "assets/js/render.js"].forEach((f) => vm.runInContext(rd(f), ctx, { filename: f }));
const H = ctx.HON;
H.lang = "ko";
const R = H.R;
const esc = H.esc;
const SITE = H.SITE;
const today = new Date().toISOString().slice(0, 10);

/* 상세 페이지를 만들 프로젝트 */
const visible = R.visible();
H.BUILT = visible.map((p) => p.id);
wr("assets/js/pages.js", "/* tools/build.js 가 만든 파일 — 직접 고치지 마세요. 빌드된 상세 페이지 목록이에요. */\nvar HON = window.HON = window.HON || {};\nHON.BUILT = " + JSON.stringify(H.BUILT) + ";\n");

const partials = {};
fs.readdirSync(path.join(SRC, "partials")).forEach((f) => { partials[f.replace(/\.html$/, "")] = fs.readFileSync(path.join(SRC, "partials", f), "utf8").trim(); });

function fill(tpl, vars) {
  let s = tpl;
  for (let i = 0; i < 3; i++) s = s.replace(/\{\{>\s*([\w-]+)\s*\}\}/g, (_, n) => { if (!(n in partials)) throw new Error("틀 조각 없음: " + n); return partials[n]; });
  s = s.replace(/\{\{t:([\w.]+)\}\}/g, (_, k) => H.t(k));
  s = s.replace(/\{\{(\w+)\}\}/g, (m, k) => { if (!(k in vars)) throw new Error("값 없음: " + k); return vars[k]; });
  return s;
}

const footProjects = visible.map((p) => '<a href="' + p.id + '.html" data-page="' + p.id + '">' + esc(H.L(p.title)) + "</a>").join("");
const common = (o) => Object.assign({
  site: SITE, root: "", base: "index.html", home: "index.html", main: "main", robots: "",
  email: H.EMAIL, footProjects: footProjects, jsonld: ""
}, o);

/* 홈 */
const tester = R.inquiry("tester");
const orgLd = { "@context": "https://schema.org", "@type": "Organization", name: "H:ON", url: SITE, email: H.EMAIL, slogan: "Always On.",
  founder: { "@type": "Person", name: "김환석" }, sameAs: H.CHANNELS.filter((c) => c.url).map((c) => c.url) };
wr("index.html", fill(rd("_src/index.html"), common({
  title: "H:ON — 게임과 AI 도구를 만드는 독립 스튜디오",
  desc: "H:ON은 김환석의 독립 스튜디오예요. 픽셀 RPG 「별의 조각」, 다크판타지 3D 액션 RPG 「재의 서약」, 3D 공포게임 「외뿔」, AI 숏폼 편집 웹앱 Oni를 만들어요.",
  canonical: SITE, ogtitle: "H:ON — Always On.", base: "", home: "#top",
  jsonld: JSON.stringify(orgLd),
  now: R.now(), games: R.list("game"), software: R.list("software"), devlog: R.devlog(), channels: R.channels(), inquiries: R.inquiries(),
  testerMail: esc(R.mailto(tester)), testerForm: esc(R.formText(tester))
})));

/* 상세 페이지 */
visible.forEach((p) => {
  const url = SITE + p.id + ".html";
  const ld = p.type === "game"
    ? { "@context": "https://schema.org", "@type": "VideoGame", name: H.L(p.title), url, description: H.L(p.summary), genre: H.L(p.genre),
        gamePlatform: p.platforms.map((x) => H.L(x)), image: p.cover ? SITE + p.cover : undefined, author: { "@type": "Organization", name: "H:ON", url: SITE } }
    : { "@context": "https://schema.org", "@type": "SoftwareApplication", name: H.L(p.title), url, description: H.L(p.summary), applicationCategory: "MultimediaApplication",
        operatingSystem: "Web", image: p.cover ? SITE + p.cover : undefined, author: { "@type": "Organization", name: "H:ON", url: SITE } };
  wr(p.id + ".html", fill(rd("_src/detail.html"), common({
    title: esc(H.L(p.title)) + " — H:ON", desc: esc(H.L(p.summary)), canonical: url, ogtitle: esc(H.L(p.title)) + " — H:ON",
    id: p.id, main: "detail", detail: R.detail(p), jsonld: JSON.stringify(ld)
  })));
});

/* 예전 주소용 */
wr("project.html", fill(rd("_src/project.html"), common({
  title: "프로젝트 — H:ON", desc: "H:ON이 만드는 게임과 제품.", canonical: SITE, ogtitle: "H:ON — Projects", main: "detail",
  robots: '<meta name="robots" content="noindex">\n', builtJson: JSON.stringify(H.BUILT),
  projectLinks: visible.map((p) => '<a class="btn ghost" href="' + p.id + '.html">' + esc(H.L(p.title)) + "</a>").join("")
})));

/* 개인정보처리방침 · 404 */
wr("privacy.html", fill(rd("_src/privacy.html"), common({
  title: "개인정보처리방침 — H:ON", desc: "H:ON이 만든 앱·게임과 웹사이트의 개인정보처리방침이에요.", canonical: SITE + "privacy.html", ogtitle: "개인정보처리방침 — H:ON"
})));
wr("404.html", fill(rd("_src/404.html"), common({
  title: "페이지를 찾지 못했어요 — H:ON", desc: "주소가 바뀌었거나 없는 페이지예요.", canonical: SITE, ogtitle: "H:ON",
  root: "/", base: "/", home: "/", robots: '<meta name="robots" content="noindex">\n',
  footProjects: visible.map((p) => '<a href="/' + p.id + '.html" data-page="' + p.id + '">' + esc(H.L(p.title)) + "</a>").join("")
})));

/* 사이트맵 */
const urls = [SITE].concat(visible.map((p) => SITE + p.id + ".html"), [SITE + "privacy.html"]);
wr("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map((u) => "  <url><loc>" + u + "</loc><lastmod>" + today + "</lastmod></url>").join("\n") + "\n</urlset>\n");
wr("robots.txt", "User-agent: *\nAllow: /\n\nSitemap: " + SITE + "sitemap.xml\n");
console.log("끝 — 페이지 " + (visible.length + 4) + "개");

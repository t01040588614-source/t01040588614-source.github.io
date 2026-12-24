/*
  H:ON 사이트 데이터 — 여기만 고치면 홈과 상세 페이지에 함께 반영돼요.

  새 프로젝트 추가
  1) PROJECTS 배열에 항목을 하나 넣어요. (아래 항목을 복사해서 고치면 쉬워요)
  2) 상세 페이지 파일을 만들려면 폴더에서 `빌드하기.bat`을 실행해요. (아이디.html 이 생겨요)
     빌드를 안 해도 홈과 project.html?id=아이디 는 바로 보여요.

  필드
  - id: 주소에 쓰여요 (아이디.html). 영어 소문자와 하이픈만.
  - type: "game" 또는 "software" — 홈의 Games / AI & Software 칸이 나뉘어요.
  - status: STATUS 목록의 키 하나 — 실제 상태로만.
  - visible: false면 사이트 어디에도 나오지 않아요. (데이터는 남겨 둠)
  - links: 주소가 생기면 null 대신 "https://..."를 넣으세요. null이면 "준비 중"으로 보여요.
  - 확정되지 않은 출시일·다운로드 수·사용자 수·진행률은 넣지 마세요.
  - 화면에 보이는 문구는 { ko: "...", en: "..." } 형태로 넣어요.
*/
var HON = window.HON = window.HON || {};

HON.SITE = "https://t01040588614-source.github.io/"; // 지금 실제 주소 (도메인이 생기면 바꾸세요)

HON.STATUS = {
  live:     { ko: "출시",         en: "Released" },
  prep:     { ko: "출시 준비 중", en: "Preparing release" },
  dev:      { ko: "개발 중",      en: "In development" },
  early:    { ko: "개발 초기",    en: "Early development" },
  internal: { ko: "비공개 운영",  en: "Private use" }
};

HON.PROJECTS = [
  /* ───────────── 별의 조각 ───────────── */
  {
    id: "starshard",
    type: "game",
    visible: true,
    featured: true,
    title:    { ko: "별의 조각", en: "Star Shard" },
    subtitle: { ko: "1부 「일식의 전설」 · 2부 「여명의 왕관」", en: "Part 1 “Legend of the Eclipse” · Part 2 “Crown of Dawn”" },
    genre:    { ko: "2D 픽셀 RPG", en: "2D pixel RPG" },
    summary:  {
      ko: "천 년에 한 번 검은 태양이 뜨는 세계. 흩어진 별의 조각을 모아 빛을 되찾는 이야기예요.",
      en: "A world where a black sun rises once every thousand years. Gather the scattered star shards and bring back the light."
    },
    body: {
      ko: [
        "1부 「일식의 전설」과 2부 「여명의 왕관」을 하나로 이어 15챕터로 만들었어요.",
        "도트 픽셀 그래픽, 턴제 전투, 전직과 장비 강화를 중심으로 한 스토리 RPG예요. 브라우저 하나로 돌아가는 HTML 게임이고, 휴대폰과 PC 버전으로 포장해 출시할 계획이에요."
      ],
      en: [
        "Part 1 “Legend of the Eclipse” and Part 2 “Crown of Dawn” are joined into one story of 15 chapters.",
        "A story RPG built around pixel art, turn-based battles, class changes and gear upgrades. It runs as a single HTML game in the browser, and will be packaged for phones and PC."
      ]
    },
    platforms: [
      { ko: "Android (Google Play)", en: "Android (Google Play)", store: "googlePlay" },
      { ko: "PC (Steam)", en: "PC (Steam)", store: "steam" }
    ],
    status: "prep",
    released: false,
    facts: [
      { v: "15", l: { ko: "챕터", en: "Chapters" } },
      { v: { ko: "2부작", en: "2 parts" }, l: { ko: "스토리", en: "Story" } },
      { v: { ko: "폰 · PC", en: "Phone · PC" }, l: { ko: "플랫폼", en: "Platforms" } }
    ],
    cover: "assets/img/ss-key.webp", coverW: 1280, coverH: 832, coverPos: "center 30%",
    coverAlt: { ko: "별똥별이 쏟아지는 밤, 절벽 위의 세 주인공이 바다 위 검은 태양을 바라보는 픽셀 아트", en: "Pixel art: three heroes on a cliff watch a black sun over the sea under falling stars" },
    world: {
      quote: { ko: "천 년에 한 번, 검은 태양이 하늘을 삼키는 「일식의 날」이 찾아온다.", en: "Once every thousand years, the Day of Eclipse comes and a black sun swallows the sky." },
      text: {
        ko: ["전설에 따르면 다섯 개의 「별의 조각」만이 일식의 군주 녹스를 다시 잠재울 수 있어요. 그러나 조각은 세상 곳곳으로 흩어졌고, 그 빛에 이끌린 마물들이 깨어나기 시작했어요.", "평화로운 에르바 마을의 소년 리안이 첫 조각을 손에 넣으면서 여정이 시작돼요."],
        en: ["Legend says only five Star Shards can put Nox, Lord of the Eclipse, back to sleep. But the shards are scattered across the world, and monsters drawn to their light have begun to wake.", "The journey begins when Lian, a boy from the quiet village of Erba, finds the first shard."]
      }
    },
    cast: [
      { name: { ko: "리안", en: "Lian" }, role: { ko: "검사", en: "Swordsman" }, note: { ko: "에르바 마을에서 첫 조각을 찾은 주인공", en: "The hero who finds the first shard in Erba" } },
      { name: { ko: "세라", en: "Sera" }, role: { ko: "마법사", en: "Mage" }, note: { ko: "별의 조각을 연구하는 마법 학원 연구원", en: "A magic academy researcher studying the shards" } },
      { name: { ko: "브론", en: "Bron" }, role: { ko: "성직자", en: "Cleric" }, note: { ko: "신탁을 받고 일행을 기다린 사제", en: "A priest who received an oracle and waited for the party" } },
      { name: { ko: "카엘", en: "Kael" }, role: { ko: "흑기사", en: "Dark knight" }, note: { ko: "가면 쓴 검객을 쫓는 기사", en: "A knight chasing a masked swordsman" } }
    ],
    systems: [
      { t: { ko: "턴제 전투", en: "Turn-based battles" }, d: { ko: "행동 순서가 화면 위에 보이고, 공격·기술·아이템·방어·도망 중에서 골라요.", en: "Turn order is shown on screen; choose attack, skill, item, guard or flee." } },
      { t: { ko: "연계 게이지 · 자동 전투", en: "Chain gauge · auto battle" }, d: { ko: "동료와 이어 치는 연계 게이지가 있고, 자동 전투로 빠르게 넘길 수 있어요.", en: "A chain gauge for linked attacks, plus auto battle to move quickly." } },
      { t: { ko: "3단계 전직", en: "Three class changes" }, d: { ko: "Lv5 · Lv10 · Lv20에 전직해요. 한 번 전직하면 되돌릴 수 없어요.", en: "Change class at Lv5, Lv10 and Lv20. A class change cannot be undone." } },
      { t: { ko: "장비 강화 · 미니게임", en: "Gear upgrades · mini-games" }, d: { ko: "강화석으로 장비를 올리고, 미니게임 랭크에 따라 골드와 강화석을 받아요.", en: "Upgrade gear with enhancement stones, earned along with gold from mini-game ranks." } },
      { t: { ko: "빠른 이동 · 난이도 선택", en: "Fast travel · difficulty" }, d: { ko: "다녀온 마을과 지역은 빠르게 이동하고, 난이도는 설정에서 언제든 바꿔요.", en: "Jump to visited towns and areas, and change difficulty any time in settings." } }
    ],
    chapters: [
      { part: { ko: "1부 「일식의 전설」", en: "Part 1 “Legend of the Eclipse”" }, items: ["초원의 시작", "모래 속의 노래", "얼어붙은 맹세", "달 없는 늪", "일식의 성", "갈라진 하늘", "별바다의 끝"], from: 1 },
      { part: { ko: "2부 「여명의 왕관」", en: "Part 2 “Crown of Dawn”" }, items: ["그림자 없는 아침", "녹슨 기계 왕국", "불타는 화산섬", "거꾸로 선 숲", "별의 문, 다시", "공허의 해안", "잊힌 자들의 도시", "여명의 왕관"], from: 8 }
    ],
    shots: [
      { src: "assets/img/ss-battle.webp", w: 960, h: 624, alt: { ko: "설원 전투에서 리안이 행동을 고르는 장면", en: "Lian chooses an action in a snowfield battle" } },
      { src: "assets/img/ss-boss.webp",   w: 960, h: 624, alt: { ko: "얼음 드래곤과 설인 예티를 상대하는 파티", en: "The party faces an ice dragon and a yeti" } },
      { src: "assets/img/ss-castle.webp", w: 960, h: 624, alt: { ko: "어두운 성 앞에서 흑염 골렘과 싸우는 파티", en: "The party fights a black-flame golem before a dark castle" } },
      { src: "assets/img/ss-desert.webp", w: 960, h: 625, alt: { ko: "2장 지역 ‘붉은 사막’", en: "Chapter 2 area, the Red Desert" } },
      { src: "assets/img/ss-cloud.webp",  w: 960, h: 625, alt: { ko: "‘구름 위 회랑’ 필드", en: "The Corridor above the Clouds" } },
      { src: "assets/img/ss-coast.webp",  w: 960, h: 625, alt: { ko: "‘별바다 해안’ 필드", en: "The Starsea Coast" } },
      { src: "assets/img/ss-lava.webp",   w: 960, h: 625, alt: { ko: "2부 ‘용암 해안’ 필드", en: "Part 2, the Lava Coast" } },
      { src: "assets/img/ss-sky.webp",    w: 960, h: 624, alt: { ko: "2부 지역 ‘바다 위 하늘’", en: "Part 2 area, Sky above the Sea" } }
    ],
    trailer: null,
    progress: {
      done: [
        { ko: "1부와 2부를 이어 15챕터 한 편으로 완성", en: "Parts 1 and 2 joined into one 15-chapter game" },
        { ko: "구글 플레이 개발자 계정 등록", en: "Google Play developer account registered" },
        { ko: "스토어용 아이콘·대표 이미지·스크린샷 제작", en: "Store icon, feature graphic and screenshots made" }
      ],
      next: [
        { ko: "앱 등록과 안드로이드 빌드", en: "App listing and Android build" },
        { ko: "비공개 테스트 (테스터 모집 중)", en: "Closed test (recruiting testers)" },
        { ko: "구글 플레이 · 스팀 출시", en: "Google Play and Steam release" }
      ]
    },
    links: { googlePlay: null, steam: null, web: null, code: null },
    tester: true,
    updates: [
      { date: "2026-12-21", ko: "구글 플레이 개발자 계정을 등록했어요. 다음은 앱 등록과 비공개 테스트예요.", en: "Registered a Google Play developer account. Next: app setup and a closed test." },
      { date: "2026-12",    ko: "1부와 2부를 이어 15챕터 한 편으로 묶었어요.", en: "Parts 1 and 2 were joined into one 15-chapter game." },
      { date: "2026-12-10", ko: "스팀 출시를 계획에 넣고, 비공개 테스트 테스터 모집을 시작했어요.", en: "Added a Steam release to the plan and opened tester sign-ups for the closed test." }
    ]
  },

  /* ───────────── 재의 서약 ───────────── */
  {
    id: "ashen-oath",
    type: "game",
    visible: true,
    featured: true,
    title:    { ko: "재의 서약", en: "재의 서약" },
    subtitle: { ko: "다크판타지 3D 액션 RPG", en: "Dark fantasy 3D action RPG" },
    genre:    { ko: "3D 액션 RPG", en: "3D action RPG" },
    summary:  {
      ko: "흑월이 뜬 밤, 무겁고 어두운 세계에서 직업마다 다른 이야기를 따라가는 액션 RPG예요.",
      en: "Under a black moon, an action RPG where each class follows its own story through a heavy, dark world."
    },
    body: {
      ko: [
        "브라우저에서 돌아가는 3D 액션 RPG예요. 보스 패턴을 읽고 피하고 받아치는 전투를 중심으로, 하드 난이도를 기본으로 만들고 있어요.",
        "지금 버전에서는 직업 6개를 할 수 있어요. 나머지 직업과 3차 전직은 저장 데이터와 호환되게 남겨 두고 업데이트로 이어갈 예정이에요."
      ],
      en: [
        "A 3D action RPG that runs in the browser. Combat is about reading boss patterns, dodging and countering, with hard difficulty as the default.",
        "The current build has six playable classes. The other classes and third class changes stay save-compatible and will arrive in updates."
      ]
    },
    platforms: [
      { ko: "웹 브라우저 (PC)", en: "Web browser (PC)" },
      { ko: "스팀 · 구글 플레이 검토 중", en: "Steam · Google Play under consideration" }
    ],
    status: "dev",
    released: false,
    facts: [
      { v: "6", l: { ko: "공개 직업", en: "Playable classes" } },
      { v: "3D", l: { ko: "브라우저", en: "In browser" } },
      { v: { ko: "하드", en: "Hard" }, l: { ko: "기본 난이도", en: "Default difficulty" } }
    ],
    cover: "assets/img/ash-key.webp", coverW: 1280, coverH: 720,
    coverAlt: { ko: "흑월이 뜬 밤, 붉은 잎이 지는 길을 검사가 달려가는 장면", en: "Under a black moon, a swordsman runs down a path of falling red leaves" },
    world: {
      quote: { ko: "흑월이 뜬 밤, 어떤 목소리가 내 이름을 먼저 불렀다.", en: "On the night of the black moon, a voice called my name first." },
      text: {
        ko: ["붉은 잎이 지는 길에서 시작하는 어두운 세계예요. 보스마다 사연이 있고, 전투 중에도 짧은 문장으로 그 이야기를 들려줘요."],
        en: ["A dark world that opens on a road of falling red leaves. Every boss carries a story, told in short lines even during the fight."]
      }
    },
    classes: {
      items: [
        { ko: "검사", en: "Swordsman" }, { ko: "궁수", en: "Archer" }, { ko: "마법사", en: "Mage" },
        { ko: "암살자", en: "Assassin" }, { ko: "격투가", en: "Brawler" }, { ko: "광전사", en: "Berserker" }
      ],
      note: { ko: "지금 할 수 있는 직업은 6개예요. 추가 직업과 3차 전직은 업데이트로 예정돼 있고, 아직 나오지 않았어요.", en: "Six classes are playable now. More classes and third class changes are planned for updates and are not out yet." }
    },
    systems: [
      { t: { ko: "패턴을 읽는 전투", en: "Read the pattern" }, d: { ko: "보스의 예고 동작을 보고 피할지, 받아칠지 골라요.", en: "Watch the boss’s tell, then choose to dodge or counter." } },
      { t: { ko: "받아치기", en: "Counter" }, d: { ko: "공격이 닿기 직전에 받아치면 가까이서 반격할 틈이 생겨요.", en: "Counter just before a hit lands to open a close-range punish." } },
      { t: { ko: "하드 난이도 기본", en: "Hard by default" }, d: { ko: "처음 구간만 부드럽게 하고, 그 뒤로는 실수가 바로 대가로 돌아와요.", en: "Only the opening is gentle; after that, mistakes are punished." } }
    ],
    bosses: [
      { name: "잿빛 기사 오르웬", pattern: "성문의 빗장", src: "assets/img/ash-orwen.webp",
        note: { ko: "방패가 낮아지면 공격이 온다는 신호예요. 검이 닿기 직전 받아치고 가까이서 반격해요.", en: "A lowered shield means an attack is coming. Counter just before the blade lands, then punish up close." } },
      { name: "썩은 왕관의 모르그", pattern: "검은 태양", src: "assets/img/ash-sun.webp",
        note: { ko: "첫 공격은 안쪽에서 피하고, 두 번째 공격은 바깥으로 굴러 피한 뒤 반격해요.", en: "Dodge the first strike from the inside, roll outward from the second, then counter." } },
      { name: "울음의 마녀 세렌", pattern: null, src: "assets/img/ash-gate.webp",
        note: { ko: "1부 보스. 곁을 도는 등불 하나마다 아이의 이름이 있어요.", en: "A Part 1 boss. Each lantern circling her bears a child’s name." } }
    ],
    bossNote: { ko: "V8.0 플레이 영상 기준이에요. 지금 버전과 다를 수 있어요.", en: "Based on the V8.0 gameplay video; the current build may differ." },
    shots: [
      { src: "assets/img/ash-orwen.webp",    w: 960, h: 540, alt: { ko: "보스 ‘잿빛 기사 오르웬’과 싸우는 검사", en: "A swordsman fights the boss Orwen, the Ashen Knight" } },
      { src: "assets/img/ash-sun.webp",      w: 960, h: 540, alt: { ko: "마법사가 ‘썩은 왕관의 모르그’의 ‘검은 태양’ 패턴을 피하는 장면", en: "A mage dodges the “Black Sun” pattern of Morg of the Rotten Crown" } },
      { src: "assets/img/ash-gate.webp",     w: 960, h: 540, alt: { ko: "1부 보스 ‘울음의 마녀 세렌’ 3D 모델", en: "3D model of the Part 1 boss Seren, the Weeping Witch" } },
      { src: "assets/img/ash-lanterns.webp", w: 960, h: 540, alt: { ko: "1부 보스 ‘썩은 왕관의 모르그’ 3D 모델", en: "3D model of the Part 1 boss Morg of the Rotten Crown" } }
    ],
    trailer: {
      src: "assets/video/ash-trailer-v8.mp4", poster: "assets/img/ash-key.webp", w: 854, h: 480,
      caption: { ko: "V8.0 플레이 영상 (1분 22초) — 지금 버전과 다를 수 있어요", en: "V8.0 gameplay video (1:22) — may differ from the current build" }
    },
    progress: {
      done: [
        { ko: "직업 6개를 먼저 공개하는 버전으로 정리", en: "Build focused on six playable classes" },
        { ko: "V8.0 플레이 영상 제작", en: "V8.0 gameplay video recorded" }
      ],
      next: [
        { ko: "캐릭터 모델·모션·타격감 다듬기", en: "Polish character models, motion and hit feel" },
        { ko: "추가 직업과 3차 전직", en: "More classes and third class changes" },
        { ko: "스팀 · 구글 플레이 출시 검토", en: "Weigh a Steam and Google Play release" }
      ]
    },
    links: { googlePlay: null, steam: null, web: null, code: null },
    tester: false,
    updates: [
      { date: "2026-12",    ko: "직업 6개를 먼저 공개하는 버전으로 정리했어요. 나머지 직업은 저장 데이터와 호환되게 남겨 뒀어요.", en: "Focused the build on six playable classes. The rest stay in the code, save-compatible, for later updates." },
      { date: "2026-12-21", ko: "V8.0 플레이 영상을 만들었어요.", en: "Recorded the V8.0 gameplay video." }
    ]
  },

  /* ───────────── 외뿔 ───────────── */
  {
    id: "oeppul",
    type: "game",
    visible: true,
    featured: false,
    title:    { ko: "외뿔", en: "외뿔" },
    subtitle: { ko: "PC 3D 공포게임", en: "PC 3D horror game" },
    genre:    { ko: "3D 공포", en: "3D horror" },
    summary:  {
      ko: "뿔 하나 달린 소복 귀신을 바탕으로 만드는 3D 공포게임이에요. 여럿이 함께 탈출하는 협동 모드를 목표로 해요.",
      en: "A 3D horror game built around a one-horned ghost in white mourning clothes, aiming for a co-op escape mode."
    },
    body: {
      ko: ["뿔 하나 달린 소복 귀신 그림에서 출발한 3D 공포게임이에요. PC 전용으로 만들고, 여럿이 함께 탈출하는 협동 모드를 목표로 하고 있어요.", "아직 개발 초기라 보여 드릴 화면이 없어요. 만들어지는 대로 이 페이지에 올릴게요."],
      en: ["A 3D horror game that began from a drawing of a one-horned ghost in white mourning clothes. It is PC-only and aims for a co-op escape mode.", "It is in early development, so there are no screens to show yet. They will appear here as it takes shape."]
    },
    platforms: [{ ko: "PC", en: "PC" }],
    status: "early",
    released: false,
    facts: [
      { v: "PC", l: { ko: "전용", en: "Only" } },
      { v: { ko: "협동", en: "Co-op" }, l: { ko: "탈출 모드 목표", en: "Escape mode goal" } }
    ],
    cover: null,
    coverText: "외뿔",
    shots: [],
    trailer: null,
    progress: { done: [{ ko: "개발 시작 · PC 전용으로 결정", en: "Development started · PC-only decided" }], next: [{ ko: "첫 플레이 화면", en: "First playable screens" }, { ko: "협동 탈출 모드", en: "Co-op escape mode" }] },
    links: { googlePlay: null, steam: null, web: null, code: null },
    tester: false,
    updates: [
      { date: "2026-12-23", ko: "PC 전용 게임으로 정했어요.", en: "Decided to make it PC-only." },
      { date: "2026-12-22", ko: "개발을 시작했어요.", en: "Development started." }
    ]
  },

  /* ───────────── Oni ───────────── */
  {
    id: "oni",
    type: "software",
    visible: true,
    featured: true,
    title:    { ko: "Oni", en: "Oni" },
    subtitle: { ko: "AI 숏폼 편집 웹앱", en: "AI short-form video editor" },
    genre:    { ko: "AI 영상 편집", en: "AI video editing" },
    summary:  {
      ko: "글이나 주제 한 줄을 넣으면 대본·장면 그림·음성·자막을 만들어 세로 쇼츠로 뽑아 주는 웹앱이에요.",
      en: "A web app that turns a pasted article or a one-line topic into a vertical short, with script, scene art, voice and captions."
    },
    body: {
      ko: [
        "글을 붙여넣거나 주제를 적으면 대본 → 장면 스타일 → 나레이션·장면 그림 → 자막·음악 → 9:16 영상까지 이어서 만들어요. 만든 영상은 타임라인에서 직접 고치거나, 채팅으로 “초반 잘라줘”처럼 말해서 고칠 수 있어요.",
        "AI 키가 없어도 모든 기능이 끝까지 돌아가도록 대체 경로를 두었어요. 사람이 편집한 수준의 결과가 나오면 유료 웹앱으로 열 계획이에요."
      ],
      en: [
        "Paste text or type a topic, and it runs script → scene style → narration and scene art → captions and music → a 9:16 video. You can then edit on the timeline, or just say things like “trim the opening” in chat.",
        "Every AI step has a fallback, so the whole app works end to end even without AI keys. It will open as a paid web app once the results reach hand-edited quality."
      ]
    },
    audience: { ko: "쇼츠·릴스를 자주 만들어야 하는 1인 크리에이터와 작은 가게", en: "Solo creators and small shops who need to post shorts often" },
    platforms: [{ ko: "웹 브라우저", en: "Web browser" }],
    status: "dev",
    released: false,
    facts: [
      { v: "9:16", l: { ko: "세로 영상", en: "Vertical video" } },
      { v: "30", l: { ko: "허용된 편집 명령", en: "Allowed edit commands" } },
      { v: { ko: "4개", en: "4" }, l: { ko: "화면 언어", en: "UI languages" } }
    ],
    systems: [
      { t: { ko: "글·주제 → 쇼츠", en: "Text or topic → short" }, d: { ko: "대본, 나레이션(TTS), 장면 그림, 자막, 음악을 만들어 세로 영상으로 합쳐요.", en: "Writes the script, narration, scene art, captions and music, then assembles a vertical video." } },
      { t: { ko: "장면 일관성", en: "Consistent scenes" }, d: { ko: "영상마다 색·인물 묘사를 담은 스타일 시트를 먼저 만들어, 장면이 바뀌어도 인물과 색감이 유지돼요.", en: "A style sheet of colors and character notes keeps people and tone consistent across scenes." } },
      { t: { ko: "채팅으로 편집", en: "Edit by chat" }, d: { ko: "말한 내용을 정해진 30가지 편집 명령으로 바꿔 실행해요. 실행 취소·다시 실행이 돼요.", en: "Turns requests into one of 30 allowed edit commands, with undo and redo." } },
      { t: { ko: "타임라인 · 내보내기", en: "Timeline · export" }, d: { ko: "클립·자막·음악을 브라우저에서 고치고, 미리보기와 같은 결과로 MP4를 뽑아요.", en: "Edit clips, captions and music in the browser and export an MP4 that matches the preview." } },
      { t: { ko: "긴 영상 → 쇼츠 여러 편", en: "Long video → many shorts" }, d: { ko: "음성 인식으로 하이라이트를 고르고, 무음을 자르고, 얼굴을 따라가며 자막을 입혀 여러 편으로 나눠요.", en: "Finds highlights with speech recognition, cuts silence, tracks faces and adds captions across several shorts." } },
      { t: { ko: "편집 프로그램 연동", en: "Works with editors" }, d: { ko: "프리미어·다빈치 리졸브용 FCPXML과 SRT·VTT 자막으로 내보낼 수 있어요.", en: "Exports FCPXML for Premiere and DaVinci Resolve, plus SRT and VTT captions." } }
    ],
    stack: ["React 19", "Vite", "FastAPI", "Node + FFmpeg", "SQLite", "Docker", "OpenAI", "edge-tts"],
    quality: {
      date: "2026-12-01",
      items: [
        { v: "2,567", l: { ko: "백엔드 시험 통과", en: "backend tests passing" } },
        { v: "684", l: { ko: "프론트 시험 통과", en: "frontend tests passing" } },
        { v: "68", l: { ko: "화면(E2E) 시험 통과", en: "E2E tests passing" } }
      ]
    },
    cover: "assets/img/fs-timeline.webp", coverW: 1280, coverH: 800,
    coverAlt: { ko: "Oni 타임라인 편집 화면 — 자막 목록, 세로 미리보기, 영상·이미지·자막 트랙", en: "Oni timeline editor with caption list, vertical preview and video, image and caption tracks" },
    shots: [
      { src: "assets/img/fs-home.webp",     w: 1280, h: 800, alt: { ko: "홈 화면 — 주제 한 줄로 숏폼 만들기, 긴 영상으로 쇼츠 여러 개 뽑기", en: "Home: make a short from one line, or cut many shorts from a long video" } },
      { src: "assets/img/fs-timeline.webp", w: 1280, h: 800, alt: { ko: "타임라인 편집 화면", en: "Timeline editor" } },
      { src: "assets/img/fs-chat.webp",     w: 1280, h: 800, alt: { ko: "AI 채팅 편집 — “이 클립 뒤 0.5초 잘라줘”", en: "AI chat editing: “trim 0.5s off the end of this clip”" } },
      { src: "assets/img/fs-longform.webp", w: 1280, h: 800, alt: { ko: "긴 영상 업로드와 쇼츠 후보 고르기", en: "Long video upload and short candidates" } },
      { src: "assets/img/fs-sample1.webp",  w: 540,  h: 960, alt: { ko: "만든 결과 예시 — 출근 전 스트레칭 쇼츠", en: "Sample output: a morning stretching short" } },
      { src: "assets/img/fs-sample2.webp",  w: 540,  h: 960, alt: { ko: "만든 결과 예시 — 간단 재료 요리 쇼츠", en: "Sample output: a simple-ingredients cooking short" } }
    ],
    shotNote: { ko: "화면은 AI 키 없이(Mock 모드) 찍었어요. 결과 예시는 AI 그림을 켠 경우예요.", en: "Screens were captured without AI keys (mock mode). The samples have AI art turned on." },
    trailer: {
      src: "assets/video/oni-demo.mp4", poster: "assets/img/fs-demo-poster.webp", w: 1280, h: 760,
      caption: { ko: "주제 한 줄로 숏폼이 완성되는 과정 (22초, 기다리는 구간은 3배 빠르게) — AI 키 없는 무료 경로 결과예요", en: "From one line to a finished short (22s, waiting sped up 3×) — the free path, without AI keys" }
    },
    progress: {
      done: [
        { ko: "글·주제 → 쇼츠 자동 생성", en: "Text or topic → short generation" },
        { ko: "타임라인 편집 · MP4 내보내기", en: "Timeline editing · MP4 export" },
        { ko: "AI 채팅 편집 · 긴 영상 → 쇼츠", en: "AI chat editing · long video → shorts" }
      ],
      next: [
        { ko: "결과물 품질을 사람이 편집한 수준으로", en: "Bring output to hand-edited quality" },
        { ko: "유료 웹앱으로 공개", en: "Open as a paid web app" }
      ]
    },
    links: { googlePlay: null, steam: null, web: null, code: "https://github.com/t01040588614-source/flow-ai-shorts-portfolio" },
    tester: false,
    updates: [
      { date: "2026-12-01", ko: "포트폴리오용 저장소를 공개하고, 시험을 전부 다시 돌려 기록했어요.", en: "Published the portfolio repository and re-ran and recorded all tests." }
    ]
  },

  /* ───────────── 사이트에서 뺀 프로젝트 (데이터만 보관) ───────────── */
  {
    id: "news-trading-bot", type: "software", visible: false, // 2026-12-24 뺌 — 미완성
    title: { ko: "뉴스 + 자동매매 봇", en: "News + Auto-trading Bot" }, subtitle: { ko: "자동화", en: "Automation" }, genre: { ko: "자동화", en: "Automation" },
    summary: { ko: "국내외 뉴스 요약과 주식·코인 자동매매.", en: "News summaries and stock/crypto auto-trading." }, body: { ko: [], en: [] },
    platforms: [{ ko: "Python", en: "Python" }], status: "dev", released: false, facts: [], cover: null, coverText: "BOT", shots: [], trailer: null, links: {}, tester: false, updates: []
  },
  {
    id: "social-commerce", type: "software", visible: false, // 2026-12-24 뺌 — 미완성
    title: { ko: "소셜 커머스 자동화", en: "Social Commerce Automation" }, subtitle: { ko: "백엔드", en: "Backend" }, genre: { ko: "백엔드", en: "Backend" },
    summary: { ko: "도매처 상품 등록과 주문·발주 자동화.", en: "Wholesale listing and order automation." }, body: { ko: [], en: [] },
    platforms: [{ ko: "Python", en: "Python" }], status: "dev", released: false, facts: [], cover: null, coverText: "SHOP", shots: [], trailer: null, links: {}, tester: false, updates: []
  }
];

/* 스튜디오 소식 (프로젝트에 속하지 않는 것) */
HON.STUDIO_LOG = [
  { date: "2026-12-24", ko: "홈페이지를 V2로 새로 만들었어요. 게임별·제품별 상세 페이지가 생겼어요.", en: "Rebuilt the website as V2, with a page for each game and product." },
  { date: "2026-12-10", ko: "홈페이지에 개인정보처리방침을 공개했어요.", en: "Published the privacy policy on the website." }
];

/* 채널 — 주소가 생기면 url에 넣으세요. null이면 "곧 열려요"로 보여요. */
HON.CHANNELS = [
  { name: "Instagram", url: null },
  { name: "YouTube", url: null },
  { name: "GitHub", url: "https://github.com/t01040588614-source" }
];

HON.EMAIL = "hwanseo0716@gmail.com";

/* 메일로 받는 문의 종류 — 서버가 없어서 메일 제목과 양식만 정해 둬요. */
HON.INQUIRIES = [
  { id: "tester",  title: { ko: "별의 조각 테스터 신청", en: "Star Shard tester sign-up" },
    subject: { ko: "[별의 조각] 비공개 테스트 신청", en: "[Star Shard] Closed test sign-up" },
    body: { ko: "안녕하세요. 별의 조각 비공개 테스트에 참여하고 싶어요.\n\n구글 계정 이메일: \n안드로이드 폰 기종: ", en: "Hello. I would like to join the Star Shard closed test.\n\nGoogle account email: \nAndroid phone model: " } },
  { id: "work",    title: { ko: "사업·협업·외주 문의", en: "Business, collaboration or freelance" },
    subject: { ko: "[H:ON] 협업 문의", en: "[H:ON] Collaboration inquiry" },
    body: { ko: "안녕하세요. 아래 내용으로 문의드려요.\n\n이름(회사): \n하고 싶은 일: \n원하는 일정: ", en: "Hello. I'd like to ask about the following.\n\nName (company): \nWhat you have in mind: \nTimeline: " } },
  { id: "bug",     title: { ko: "버그 제보", en: "Bug report" },
    subject: { ko: "[버그] 게임 또는 제품 이름", en: "[Bug] Game or product name" },
    body: { ko: "게임·제품 이름: \n기기와 브라우저: \n어떤 상황에서 생겼나요: \n(가능하면 화면 캡처를 붙여 주세요)", en: "Game or product: \nDevice and browser: \nWhat happened: \n(Please attach a screenshot if you can)" } },
  { id: "notify",  title: { ko: "출시 알림 받기", en: "Release notification" },
    subject: { ko: "[출시 알림] 게임 또는 제품 이름", en: "[Release alert] Game or product name" },
    body: { ko: "출시되면 이 메일에 답장으로 알려 주세요.\n\n알림 받을 게임·제품: ", en: "Please reply to this email when it's out.\n\nGame or product: " } }
];

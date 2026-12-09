// ================== Telegram WebApp ==================
const tg = window.Telegram?.WebApp;
if (tg) { tg.ready(); tg.expand(); }
const haptic = (type = "light") => tg?.HapticFeedback?.impactOccurred?.(type);

// Ochilish animatsiyasi 2 soniyadan keyin o'chadi
setTimeout(() => document.getElementById("splash")?.remove(), 2100);

// ================== Ma'lumotlar (keyin bot bazasidan olinadi) ==================
// img: o'z rasmingiz bo'lsa "img/pubg.jpg" kabi yo'l yozing — bo'lmasa emoji + gradient
const PRODUCTS = {
  games: [
    { id: 1, name: "PUBG Mobile", cur: "UC", from: 13000, packs: 4, emoji: "🪖", img: "img/pubg.png", bg: "linear-gradient(150deg,#ffcf7a,#e0812a 55%,#6b3210)" },
    { id: 2, name: "Free Fire", cur: "Olmos", curKey: "diamonds", from: 13000, packs: 4, emoji: "🔥", img: "img/freefire.jpg?v=2", bg: "linear-gradient(150deg,#ff9a6b,#e5374a 55%,#5b0f2a)" },
    { id: 3, name: "Mobile Legends", cur: "Olmos", curKey: "diamonds", from: 20000, packs: 4, emoji: "⚔️", img: "img/mlbb.jpg?v=2", bg: "linear-gradient(150deg,#8fd3ff,#4a6cf7 55%,#231d6b)" },
    { id: 4, name: "Clash of Clans", cur: "Gems", from: 15000, packs: 5, emoji: "🏰", img: "img/coc.jpg?v=2", bg: "linear-gradient(150deg,#b5f07a,#38b26a 55%,#11452f)" },
    { id: 5, name: "Brawl Stars", cur: "Gems", from: 15000, packs: 5, emoji: "⭐", img: "img/brawl.jpg?v=2", bg: "linear-gradient(150deg,#ffe98a,#ffaa3b 55%,#8a3a00)" },
    { id: 6, name: "Standoff 2", cur: "Gold", from: 12000, packs: 4, emoji: "🎯", img: "img/standoff.jpg?v=2", bg: "linear-gradient(150deg,#cfd8e3,#5f7488 55%,#1a2530)" },
    { id: 7, name: "Roblox", cur: "Robux", emoji: "🧱", img: "img/roblox.jpg?v=3", bg: "linear-gradient(150deg,#e9eef5,#8a96a8 55%,#1f2633)" },
    { id: 8, name: "Genshin Impact", cur: "Crystals", emoji: "✨", img: "img/genshin.jpg?v=2", bg: "linear-gradient(150deg,#ffe7b0,#c99a5b 50%,#3b2a5c)" },
    { id: 9, name: "EA SPORTS FC Mobile", cur: "FC Points", emoji: "⚽", img: "img/fcmobile.jpg?v=2", bg: "linear-gradient(150deg,#7affc4,#13b07a 55%,#06301f)" },
    { id: 10, name: "Clash Royale", cur: "Gems", emoji: "👑", img: "img/royale.jpg?v=2", bg: "linear-gradient(150deg,#9ec9ff,#3a6fe0 55%,#3a1a6b)" },
    { id: 11, name: "Call of Duty Mobile", cur: "CP", emoji: "🎖️", img: "img/codm.jpg?v=2", bg: "linear-gradient(150deg,#ffd27a,#9a6a2a 55%,#1a1408)" },
    { id: 12, name: "eFootball", cur: "Coins", emoji: "🥅", img: "img/efootball.jpg?v=1", bg: "linear-gradient(150deg,#8fb6ff,#2a49b8 55%,#0a1440)" },
    { id: 13, name: "Asphalt Legends Unite", cur: "Tokens", emoji: "🏎️", img: "img/asphalt.jpg?v=1", bg: "linear-gradient(150deg,#ffb27a,#e0482a 55%,#2a0a10)" },
  ],
  services: [
    { id: 101, name: "Telegram Premium", cur: "1–12 oy", curKey: "months", from: 55000, packs: 3, emoji: "💎", img: "img/premium.jpg?v=2", bg: "linear-gradient(150deg,#c7b2ff,#7c3aed 55%,#2a0f63)" },
    { id: 102, name: "Telegram Stars", cur: "Stars", from: 9000, packs: 6, emoji: "🌟", img: "img/stars.jpg?v=1", bg: "linear-gradient(150deg,#fff0a8,#f5a70b 55%,#7a3b0c)" },
    { id: 104, name: "Telegram Gifts", cur: "Sovg'alar", curKey: "gifts", emoji: "🧸", lottie: "img/gift-bear.json?v=1", bg: "linear-gradient(150deg,#ffc2e2,#e0457b 50%,#5b1a6b)" },
    { id: 103, name: "Steam", cur: "Hamyon", curKey: "steamw", from: 30000, packs: 4, emoji: "🎮", img: "img/steam.jpg?v=1", bg: "linear-gradient(150deg,#8ec5ff,#1e4bb8 55%,#0a1638)" },
  ],
};

const fmt = (n) => n.toLocaleString("ru-RU").replace(/,/g, " ");

// ================== Til ==================
// Tartib: botdan kelgan ?lang= → oldin tanlangan → Telegram tili → o'zbekcha
const CODES = LANGS.map((l) => l[0]);
const urlLang = new URLSearchParams(location.search).get("lang");
const tgLang = (tg?.initDataUnsafe?.user?.language_code || "").slice(0, 2);
let LANG = [urlLang, localStorage.getItem("lang"), tgLang].find((c) => CODES.includes(c)) || "uz";
const T = (key) => tr(LANG, key);
const txt = (v) => (v in I18N.uz ? T(v) : v); // kalit bo'lsa tarjima, bo'lmasa o'zi

function applyLang(code) {
  LANG = code;
  localStorage.setItem("lang", code);
  const html = document.documentElement;
  html.lang = code;
  html.dir = RTL.includes(code) ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((el) => (el.innerHTML = T(el.dataset.i18n)));
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => (el.placeholder = T(el.dataset.i18nPh)));
  const h = new Date().getHours();
  // Telegram ichida — foydalanuvchi ID raqami, brauzerda — salomlashish
  const uid = tg?.initDataUnsafe?.user?.id;
  document.querySelector(".hello").textContent = uid ? "ID: " + uid : T(h < 5 ? "gn" : h < 12 ? "gm" : h < 18 ? "gd" : "ge") + " ❄️";
  const l = LANGS.find((x) => x[0] === code);
  document.getElementById("langFlag").textContent = l[1];
  document.getElementById("langCode").textContent = code.toUpperCase();
  render(currentTab); renderLangGrid(); renderOrders(); renderPP();
}

// ================== Foydalanuvchi ==================
(function user() {
  const u = tg?.initDataUnsafe?.user;
  if (!u) return;
  const full = [u.first_name, u.last_name].filter(Boolean).join(" ");
  const first = (u.first_name || "M")[0].toUpperCase();
  // bosh sahifa va profil uchun ism + rasm
  for (const [nameId, letterId] of [["userName", "avatarLetter"], ["prName", "prLetter"]]) {
    const nameEl = document.getElementById(nameId);
    nameEl.removeAttribute("data-i18n");
    nameEl.textContent = full;
    const letter = document.getElementById(letterId);
    letter.textContent = first;
    if (u.photo_url) {
      const img = new Image();
      img.alt = "";
      img.onload = () => letter.replaceWith(img);
      img.src = u.photo_url;
    }
  }
  document.getElementById("prIdText").textContent = "ID: " + u.id;
})();

// ================== Rejim ==================
const MOON = "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z";
const SUN = "M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4M12 16.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9z";
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  document.getElementById("themeIcon").setAttribute("d", t === "dark" ? SUN : MOON);
  localStorage.setItem("theme", t);
  const bg = t === "dark" ? "#050816" : "#e6eefa";
  tg?.setHeaderColor?.(bg);
  tg?.setBackgroundColor?.(bg);
  tg?.setBottomBarColor?.(bg);
}
setTheme(localStorage.getItem("theme") || "dark");
document.getElementById("btnTheme").onclick = () => {
  haptic();
  setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
};

// ================== Yulduzlar ==================
(function stars() {
  const box = document.getElementById("stars");
  let html = "";
  for (let i = 0; i < 46; i++) {
    const s = Math.random() < 0.15 ? 3 : 2;
    html += `<i style="left:${Math.random() * 100}%;top:${Math.random() * 62}%;width:${s}px;height:${s}px;animation-delay:${-Math.random() * 3}s;animation-duration:${2 + Math.random() * 3}s"></i>`;
  }
  box.innerHTML = html;
})();

// ================== Qor (canvas) ==================
(function snow() {
  const c = document.getElementById("snow");
  const ctx = c.getContext("2d");
  let W, H, dpr, flakes = [];
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = c.width = innerWidth * dpr;
    H = c.height = innerHeight * dpr;
  }
  resize();
  addEventListener("resize", resize);
  const N = Math.min(70, Math.round(innerWidth / 6));
  for (let i = 0; i < N; i++) {
    flakes.push({ x: Math.random() * W, y: Math.random() * H, r: (0.6 + Math.random() * 2.2) * dpr,
      s: (0.3 + Math.random() * 0.9) * dpr, w: Math.random() * Math.PI * 2, o: 0.35 + Math.random() * 0.55 });
  }
  let t = 0;
  function frame() {
    t += 0.006;
    ctx.clearRect(0, 0, W, H);
    const light = document.documentElement.dataset.theme === "light";
    for (const f of flakes) {
      f.y += f.s;
      f.x += Math.sin(t + f.w) * 0.35 * dpr + 0.15 * dpr;
      if (f.y > H + 5) { f.y = -5; f.x = Math.random() * W; }
      if (f.x > W + 5) f.x = -5;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = light ? `rgba(120,160,220,${f.o * 0.7})` : `rgba(235,245,255,${f.o})`;
      ctx.fill();
    }
    requestAnimationFrame(frame);
  }
  frame();
})();

// ================== Archa o'yinchoqlari: yon tomonlarda tebranib turadi ==================
(function ornaments() {
  // oltin yaltiroq qor parchasi
  const flake = (cx, cy, L, w) => {
    let d = "";
    for (let k = 0; k < 6; k++) {
      const a = (Math.PI / 3) * k, c = Math.cos(a), s = Math.sin(a);
      const P = (t, off = 0, len = 0) => {
        const x = cx + c * L * t, y = cy + s * L * t;
        if (!len) return [x, y];
        const b = a + off;
        return [x + Math.cos(b) * len, y + Math.sin(b) * len];
      };
      const [ex, ey] = P(1);
      d += `M${cx} ${cy}L${ex.toFixed(1)} ${ey.toFixed(1)}`;
      for (const t of [0.45, 0.72]) {
        const [bx, by] = P(t), bl = L * (t < 0.6 ? 0.32 : 0.22);
        for (const off of [0.75, -0.75]) {
          const [qx, qy] = P(t, off, bl);
          d += `M${bx.toFixed(1)} ${by.toFixed(1)}L${qx.toFixed(1)} ${qy.toFixed(1)}`;
        }
      }
    }
    return `<path d="${d}" stroke="url(#og)" stroke-width="${w}" stroke-linecap="round" fill="none"/>
      <path d="${d}" stroke="#fff6c8" stroke-width="${w * 0.45}" stroke-linecap="round" stroke-dasharray="0.1 ${w * 2.2}" fill="none" opacity=".9"/>`;
  };
  const ball = (id, c1, c2, c3) => `<svg viewBox="0 0 100 120">
    <defs>
      <radialGradient id="b${id}" cx="35%" cy="38%" r="70%"><stop offset="0" stop-color="${c1}"/><stop offset=".55" stop-color="${c2}"/><stop offset="1" stop-color="${c3}"/></radialGradient>
      <clipPath id="c${id}"><circle cx="50" cy="72" r="46"/></clipPath>
    </defs>
    <circle cx="50" cy="7" r="5" fill="none" stroke="#d9b45a" stroke-width="2.2"/>
    <rect x="37" y="11" width="26" height="15" rx="3" fill="url(#oc)"/>
    <path d="M41 13v11M45.5 13v11M50 13v11M54.5 13v11M59 13v11" stroke="#8a6414" stroke-width="1.3" opacity=".7"/>
    <circle cx="50" cy="72" r="46" fill="url(#b${id})"/>
    <g clip-path="url(#c${id})">${flake(50, 74, 26, 2.6)}${flake(8, 40, 18, 2)}${flake(94, 50, 17, 2)}${flake(22, 112, 16, 2)}${flake(84, 108, 15, 2)}</g>
    <ellipse cx="34" cy="50" rx="13" ry="8" fill="#fff" opacity=".28" transform="rotate(-35 34 50)"/>
  </svg>`;
  // gradientlar bir marta
  const defs = `<svg width="0" height="0" style="position:absolute"><defs>
    <linearGradient id="og" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0a8"/><stop offset=".5" stop-color="#e2b54a"/><stop offset="1" stop-color="#a87a1c"/></linearGradient>
    <linearGradient id="oc" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a6414"/><stop offset=".35" stop-color="#ffe9a0"/><stop offset=".7" stop-color="#d9a93a"/><stop offset="1" stop-color="#7a560f"/></linearGradient>
  </defs></svg>`;
  const RED = ["#ff6b6b", "#c0182c", "#5a0612"], GREEN = ["#5fe39a", "#138a4a", "#04331b"];
  // [tomon, chetdan, ip uzunligi, o'lcham, rang, tebranish vaqti]
  const list = [
    ["left", -18, 78, 54, RED, 3.6], ["left", 0, 330, 34, GREEN, 4.4],
    ["right", 0, 340, 32, RED, 4.8], // o'ng tepada — archa shoxi bezagi
  ];
  document.getElementById("ornaments").innerHTML = defs + list.map(([side, x, len, size, col, dur], i) =>
    `<div class="orn" style="${side}:${x}px;--len:${len}px;--size:${size}px;--dur:${dur}s;--amp:${Math.min(7, 560 / (len + size)).toFixed(1)}deg;animation-delay:${-i * 1.1}s">
      <div class="orn-in" data-len="${len + size}"><i class="orn-str"></i>${ball(i, ...col)}</div></div>`).join("");
})();

// ================== Telefon silkitilsa o'yinchoqlar tebranadi ==================
// Har bir o'yinchoq — mayatnik: telefon keskin siljisa turtki oladi, keyin asta to'xtaydi.
(function shakeOrnaments() {
  const items = [...document.querySelectorAll(".orn-in")].map((el) => {
    const L = +el.dataset.len;
    return { el, a: 0, v: 0, k: 2600 / L, max: Math.min(0.55, 150 / L) }; // k — qattiqlik, max — eng katta burchak (rad)
  });
  if (!items.length || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let running = false, last = 0;
  function frame(t) {
    const dt = Math.min(0.033, (t - last) / 1000 || 0.016);
    last = t;
    let energy = 0;
    for (const o of items) {
      o.v += (-o.k * o.a - 1.6 * o.v) * dt; // qaytaruvchi kuch + so'nish
      o.a += o.v * dt;
      if (Math.abs(o.a) > o.max) { o.a = Math.sign(o.a) * o.max; o.v *= -0.4; } // ekrandan chiqib ketmasin
      o.el.style.transform = `rotate(${(o.a * 57.3).toFixed(2)}deg)`;
      energy += Math.abs(o.a) + Math.abs(o.v);
    }
    if (energy > 0.002) requestAnimationFrame(frame);
    else { running = false; items.forEach((o) => { o.a = o.v = 0; o.el.style.transform = ""; }); }
  }
  function push(ax) { // ax — yon tomonga tezlanish (m/s²)
    if (Math.abs(ax) < 1.5) return; // qo'l titrashini hisobga olmaymiz
    for (const o of items) o.v += Math.max(-4, Math.min(4, ax * 0.09 * (1 + o.k / 30)));
    if (!running) { running = true; last = performance.now(); requestAnimationFrame(frame); }
  }
  // Tezlanishdan og'irlik kuchini ajratib olish (sekin o'zgaradigan qismini ayiramiz)
  let base = null;
  function raw(x) {
    base = base === null ? x : base * 0.85 + x * 0.15;
    push(x - base);
  }
  let viaTg = false;
  const acc = tg?.Accelerometer;
  if (acc && tg.isVersionAtLeast?.("8.0")) {
    try {
      tg.onEvent("accelerometerChanged", () => raw(acc.x));
      tg.onEvent("accelerometerFailed", () => { viaTg = false; });
      acc.start({ refresh_rate: 60 });
      viaTg = true;
    } catch { viaTg = false; }
  }
  // Telegram datchigi bo'lmasa — brauzerning o'z datchigi (Android)
  window.addEventListener("devicemotion", (e) => {
    if (viaTg) return;
    if (e.acceleration && e.acceleration.x != null) push(e.acceleration.x);
    else if (e.accelerationIncludingGravity?.x != null) raw(e.accelerationIncludingGravity.x);
  });
})();

// ================== Muz karta: barmoq bilan 3D qiyshayish ==================
(function tilt() {
  const card = document.getElementById("iceCard");
  const move = (x, y) => {
    const r = card.getBoundingClientRect();
    const px = (x - r.left) / r.width - 0.5, py = (y - r.top) / r.height - 0.5;
    card.style.transform = `perspective(700px) rotateY(${px * 10}deg) rotateX(${-py * 10}deg)`;
  };
  card.addEventListener("pointermove", (e) => move(e.clientX, e.clientY));
  card.addEventListener("pointerleave", () => (card.style.transform = ""));
  card.addEventListener("touchend", () => (card.style.transform = ""));
})();

// ================== Bo'limlar va kartalar ==================
// "games" — o'yinlar, "services" — Telegram Premium, Stars, Gifts, Steam
const grid = document.getElementById("grid");
const HOT = [1, 3, 102]; // 🔥HOT belgisi
let currentTab = "games";
let viewMode = localStorage.getItem("viewMode") === "list" ? "list" : "grid";
function render(tab) {
  currentTab = tab;
  const list = PRODUCTS[tab];
  document.querySelectorAll("#catPills .cat-pill").forEach((b) => b.classList.toggle("on", b.dataset.tab === tab));
  grid.classList.toggle("list", viewMode === "list");
  const chev = `<svg class="row-chev" viewBox="0 0 24 24"><path d="${document.documentElement.dir === "rtl" ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"}"/></svg>`;
  grid.innerHTML = list.map((p, i) => `
    <button class="card" data-id="${p.id}" style="animation-delay:${Math.min(i, 12) * 40}ms">
      <div class="card-art${p.img ? " has-img" : ""}" style="background:${p.bg}">
        ${p.img ? `<img src="${p.img}" alt="" loading="lazy">` : `<span class="emoji">${p.emoji}</span>`}
        ${p.lottie ? `<div class="lottie" data-src="${p.lottie}"></div>` : ""}
      </div>
      ${HOT.includes(p.id) ? `<span class="hot">🔥HOT</span>` : ""}
      <div class="card-name">${p.name}</div>
      <div class="card-sub">${p.curKey ? T(p.curKey) : p.cur}</div>
      ${chev}
    </button>`).join("");
  playLotties();
}

// ================== Jonli (animatsiyali) rasmlar — Telegram gift ==================
// Lottie kutubxonasi faqat kerak bo'lganda yuklanadi
let lottieLib, anims = [];
function loadLottie() {
  return (lottieLib ||= new Promise((ok, fail) => {
    const sc = document.createElement("script");
    sc.src = "lib/lottie_light.min.js?v=5.12.2"; // o'z saytimizda — tashqi saytga bog'liq emas
    sc.onload = () => ok(window.lottie);
    sc.onerror = () => { lottieLib = null; sc.remove(); fail(); }; // keyingi safar qayta urinadi
    document.head.appendChild(sc);
  }));
}
function playLotties() {
  anims.forEach((a) => a.destroy());
  anims = [];
  const boxes = grid.querySelectorAll(".lottie");
  if (!boxes.length) return;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  loadLottie().then((lottie) => boxes.forEach((box) => {
    if (!box.isConnected) return;
    const a = lottie.loadAnimation({ container: box, renderer: "svg", loop: !still, autoplay: !still, path: box.dataset.src });
    a.addEventListener("DOMLoaded", () => box.parentElement.classList.add("lottie-on"));
    anims.push(a);
  })).catch(() => { /* internet bo'lmasa emoji qoladi */ });
}

// «O'yinlar» / «Xizmatlar» tugmalari — bo'limni almashtiradi
document.querySelectorAll("#catPills .cat-pill").forEach((b) => (b.onclick = () => {
  if (b.dataset.tab === currentTab) return;
  tg?.HapticFeedback?.selectionChanged?.();
  render(b.dataset.tab);
}));
// Katak / ro'yxat ko'rinishi
const vtBtns = document.querySelectorAll("#viewToggle .vt");
function setView(v) {
  viewMode = v;
  localStorage.setItem("viewMode", v);
  vtBtns.forEach((b) => b.classList.toggle("on", b.dataset.v === v));
  render(currentTab);
}
vtBtns.forEach((b) => (b.onclick = () => { tg?.HapticFeedback?.selectionChanged?.(); setView(b.dataset.v); }));
vtBtns.forEach((b) => b.classList.toggle("on", b.dataset.v === viewMode));

// Yordam (quloqchin) tugmasi — botga yozish
document.getElementById("btnSupport").onclick = () => {
  haptic();
  tg?.openTelegramLink ? tg.openTelegramLink("https://t.me/XPcoinuz_bot") : window.open("https://t.me/XPcoinuz_bot");
};

// O'yin kartasini bosganda — o'yin sahifasi (paketlar). Xizmatlar keyinroq.
grid.addEventListener("click", (e) => {
  const c = e.target.closest(".card");
  if (!c) return;
  haptic("light");
  const id = +c.dataset.id;
  if (PRODUCTS.games.some((g) => g.id === id)) openProduct(id);
});

// ================== Xabarcha ==================
const toastEl = document.getElementById("toast");
let toastTimer;
function toast(text) {
  toastEl.textContent = text;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
}

// ================== Sahifalar va pastki menyu ==================
// 0 — Asosiy, 1 — Balans, 2 — Tarix, 3 — Profil, 4 — O'yin sahifasi (pastki menyusiz)
const VIEWS = ["viewHome", "viewBal", "viewHist", "viewProf", "viewProd"].map((id) => document.getElementById(id));
const dock = document.getElementById("dock");
const glow = document.getElementById("dockGlow");
const dockItems = [...dock.querySelectorAll(".dock-item")];
let view = 0;
function goBack() { show(0); }
let homeY = 0; // bosh sahifaga qaytganda o'sha joyga tushish uchun
function show(i) {
  if (view === i) return;
  if (view === 0) homeY = scrollY;
  view = i;
  VIEWS.forEach((v, k) => (v.hidden = k !== i));
  dockItems.forEach((x, k) => x.classList.toggle("active", k === i));
  if (i < dockItems.length) glow.style.transform = `translateX(${i * 100}%)`;
  document.body.classList.toggle("pp-open", i === 4);
  scrollTo(0, i === 0 ? homeY : 0);
  if (tg?.BackButton) {
    if (i) { tg.BackButton.show(); tg.BackButton.onClick(goBack); }
    else { tg.BackButton.hide(); tg.BackButton.offClick(goBack); }
  }
}
dockItems.forEach((b, i) => {
  b.onclick = () => {
    haptic();
    if (i < VIEWS.length) show(i);
    else toast(T("soonT"));
  };
});
document.getElementById("btnTopup").onclick = () => { haptic(); show(1); };
document.getElementById("btnBack").onclick = () => { haptic(); show(0); };

// ================== Tarix: buyurtmalar ==================
// Buyurtmalar keyin botdan (server orqali) keladi. Har biri:
// { id: 1024, game: 1, title: "60 UC", price: 13000, status: "pending" | "done" | "cancelled", date: "2026-12-05T10:30" }
let ORDERS = [];
let ordFilter = "all";
const ordList = document.getElementById("ordList");
const ordSearch = document.getElementById("ordSearch");
const ST_KEY = { pending: "fPend", done: "fDone", cancelled: "fCanc" };
const BOX_SVG = `<svg viewBox="0 0 24 24"><path d="M12 2.8 20.5 7.5v9L12 21.2 3.5 16.5v-9z"/><path d="M3.5 7.5 12 12l8.5-4.5M12 12v9.2M7.8 5.1l8.4 4.7"/></svg>`;
function renderOrders() {
  document.getElementById("prDoneCnt").textContent = ORDERS.filter((o) => o.status === "done").length;
  const q = ordSearch.value.trim().toLowerCase();
  const all = PRODUCTS.games.concat(PRODUCTS.services);
  const list = ORDERS.filter((o) => {
    const g = all.find((p) => p.id === o.game);
    return (ordFilter === "all" || o.status === ordFilter) &&
      (!q || String(o.id).includes(q.replace("#", "")) || (g && g.name.toLowerCase().includes(q)));
  });
  if (!list.length) {
    const none = !ORDERS.length;
    ordList.innerHTML = `<div class="ord-empty"><div class="ord-empty-ico">${BOX_SVG}</div>
      <h4>${T(none ? "noOrd" : "nf")}</h4>${none ? `<p>${T("noOrdSub")}</p>` : ""}</div>`;
    return;
  }
  ordList.innerHTML = list.map((o, i) => {
    const g = all.find((p) => p.id === o.game) || {};
    const t = new Date(o.date), p2 = (n) => String(n).padStart(2, "0");
    const d = `${p2(t.getDate())}.${p2(t.getMonth() + 1)}.${t.getFullYear()} ${p2(t.getHours())}:${p2(t.getMinutes())}`;
    return `<div class="ord" style="animation-delay:${i * 50}ms">
      ${g.img ? `<img src="${g.img}" alt="">` : `<span class="ord-emo" style="background:${g.bg}">${g.emoji || "🎮"}</span>`}
      <div class="ord-main"><b>${g.name || ""} · ${o.title}</b><small>#${o.id} · ${d}</small></div>
      <div class="ord-side"><b>${fmt(o.price)} ${T("sum")}</b><span class="st st-${o.status}">${T(ST_KEY[o.status])}</span></div>
    </div>`;
  }).join("");
}
ordSearch.addEventListener("input", renderOrders);
document.getElementById("ordFilters").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  tg?.HapticFeedback?.selectionChanged?.();
  ordFilter = b.dataset.f;
  document.querySelectorAll("#ordFilters button").forEach((x) => x.classList.toggle("on", x === b));
  b.scrollIntoView({ inline: "nearest", block: "nearest", behavior: "smooth" });
  renderOrders();
});

// ================== Balansni to'ldirish ==================
const amtIn = document.getElementById("amtIn");
const chips = document.getElementById("amtChips");
amtIn.addEventListener("input", () => {
  const n = parseInt(amtIn.value.replace(/\D/g, "").slice(0, 9), 10);
  amtIn.value = n ? fmt(n) : "";
  chips.querySelectorAll("button").forEach((c) => c.classList.toggle("on", +c.dataset.v === n));
});
chips.addEventListener("click", (e) => {
  const c = e.target.closest("button");
  if (!c) return;
  tg?.HapticFeedback?.selectionChanged?.();
  amtIn.value = fmt(+c.dataset.v);
  chips.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === c));
});
// To'lov usullari hozircha ulanmagan — bosilganda «Tez orada» chiqadi
document.getElementById("viewBal").addEventListener("click", (e) => {
  if (!e.target.closest("[data-m]")) return;
  tg?.HapticFeedback?.notificationOccurred?.("warning");
  toast(T("soonT"));
});

// ================== Til tanlash oynasi ==================
const langGrid = document.getElementById("langGrid");
function renderLangGrid() {
  langGrid.innerHTML = LANGS.map(([code, flag, name]) =>
    `<button class="lang-opt${code === LANG ? " on" : ""}" data-code="${code}"><span>${flag}</span><span>${name}</span></button>`).join("");
}
const openSheet = () => { haptic(); renderLangGrid(); document.body.classList.add("sheet-open"); };
const closeSheet = () => document.body.classList.remove("sheet-open");
document.getElementById("btnLang").onclick = openSheet;
document.getElementById("sheetBg").onclick = closeSheet;
langGrid.addEventListener("click", (e) => {
  const b = e.target.closest(".lang-opt");
  if (!b) return;
  tg?.HapticFeedback?.selectionChanged?.();
  applyLang(b.dataset.code);
  setTimeout(closeSheet, 180);
});
// pastga surib yopish
(function swipeClose() {
  const sheet = document.getElementById("langSheet");
  let y0 = null;
  sheet.addEventListener("touchstart", (e) => { if (sheet.scrollTop <= 0) y0 = e.touches[0].clientY; }, { passive: true });
  sheet.addEventListener("touchend", (e) => { if (y0 !== null && e.changedTouches[0].clientY - y0 > 70) closeSheet(); y0 = null; });
})();

// ================== Profil ==================
// Ijtimoiy tarmoq manzillari — shu yerga yoziladi. Bo'sh bo'lsa «Tez orada» chiqadi.
const SOCIAL = {
  telegram: "https://t.me/xpcoinuz",
  instagram: "https://www.instagram.com/xpcoin.uz/",
};
document.querySelector(".socials").addEventListener("click", (e) => {
  const b = e.target.closest("[data-soc]");
  if (!b) return;
  haptic();
  const url = SOCIAL[b.dataset.soc];
  if (!url) return toast(T("soonT"));
  if (url.startsWith("https://t.me/") && tg?.openTelegramLink) tg.openTelegramLink(url);
  else if (tg?.openLink) tg.openLink(url);
  else window.open(url, "_blank");
});
document.getElementById("prId").onclick = async () => {
  const id = tg?.initDataUnsafe?.user?.id;
  if (!id) return;
  try { await navigator.clipboard.writeText(String(id)); } catch { /* eski brauzer */ }
  tg?.HapticFeedback?.notificationOccurred?.("success");
  toast(T("copied"));
};
document.getElementById("viewProf").addEventListener("click", (e) => {
  const row = e.target.closest("[data-act]");
  if (!row) return;
  haptic();
  // Qo'llab-quvvatlash — bot chatiga qaytaradi (u yerda «Yordam» bor). Qolganlari keyinroq.
  if (row.dataset.act === "support" && tg?.openTelegramLink) tg.openTelegramLink("https://t.me/XPcoinuz_bot");
  else toast(T("soonT"));
});

// ================== O'yin sahifasi: paketlar ==================
// Narxlarni shu yerda o'zgartirasiz. n — rasmdagi tangalar soni (1–4).
// Bo'sh ro'yxat — «Paketlar tez orada qo'shiladi» chiqadi.
const PACKS = {
  1: [ // PUBG Mobile
    { tab: "tabFast", items: [
      { t: "60 UC", p: 13000, n: 1 }, { t: "180 UC", p: 39000, n: 1 },
      { t: "325 UC", p: 58000, n: 1 }, { t: "355 UC", p: 65000, n: 2 },
      { t: "385 UC", p: 70000, n: 2 }, { t: "660 UC", p: 113000, n: 2 },
      { t: "720 UC", p: 125000, n: 2 }, { t: "985 UC", p: 170000, n: 3 },
      { t: "1320 UC", p: 226000, n: 3 }, { t: "1800 UC", p: 285000, n: 3 },
      { t: "1920 UC", p: 311000, n: 4 }, { t: "3850 UC", p: 560000, n: 4 },
      { t: "5170 UC", p: 786000, n: 4 }, { t: "8100 UC", p: 1120000, n: 4 },
    ] },
    { tab: "tabBundles", items: [
      { t: "Prime (1 Month)", p: 13000, n: 1 }, { t: "First Purchase Pack", p: 13000, n: 1 },
      { t: "Weekly Deal Pack 1", p: 13000, n: 1 }, { t: "Weekly Deal Pack 2", p: 34000, n: 2 },
      { t: "Weekly Mythic Emblem Pack", p: 34000, n: 2 }, { t: "Firearm Materials Pack", p: 35000, n: 2 },
      { t: "Mythic Emblem Pack", p: 58000, n: 2 }, { t: "Elite Pass LV1-50", p: 69000, n: 2 },
      { t: "Prime (6 Months)", p: 69000, n: 2 }, { t: "Prime Plus (1 Month)", p: 115000, n: 3 },
      { t: "Prime (12 Months)", p: 138000, n: 3 }, { t: "Elite Pass LV1-100", p: 139000, n: 3 },
      { t: "Elite Pass Plus LV1-100", p: 334000, n: 4 }, { t: "Prime Plus (6 Months)", p: 676000, n: 4 },
      { t: "Prime Plus (12 Months)", p: 1365000, n: 4 },
    ] },
    { tab: "tabPromo", items: [] },
  ],
};
let BALANCE = 0;
const pp = { id: 0, tab: 0, sel: null, pidOk: false };
const ppEl = (id) => document.getElementById(id);

// Oltin tangalar — paket kattaligiga qarab ko'payadi
function coins(n, cur) {
  const label = String(cur).slice(0, 3).toUpperCase();
  let g = "";
  for (let i = n - 1; i >= 0; i--) {
    const x = 4 + i * 7, y = 14 - i * 4;
    g += `<g transform="translate(${x} ${y}) rotate(-12 18 12)">
      <rect x="0" y="0" width="34" height="22" rx="6" fill="url(#cg)" stroke="#7a4a08" stroke-width="1.5"/>
      <rect x="3" y="3" width="28" height="16" rx="4" fill="none" stroke="#fff3c4" stroke-opacity=".55"/>
      <text x="17" y="15.5" text-anchor="middle" font-family="Unbounded,sans-serif" font-weight="800" font-size="9" fill="#5a3404">${label}</text></g>`;
  }
  return `<svg viewBox="0 0 64 54"><defs><linearGradient id="cg" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#fff0a8"/><stop offset=".45" stop-color="#f5c242"/><stop offset="1" stop-color="#b9780f"/></linearGradient></defs>
    ${g}<circle cx="54" cy="44" r="4" fill="#46b8ff" stroke="#fff" stroke-width="1.2"/></svg>`;
}

function openProduct(id) {
  const g = PRODUCTS.games.find((x) => x.id === id);
  if (!g) return;
  Object.assign(pp, { id, tab: 0, sel: null, pidOk: false });
  ppEl("ppName").textContent = g.name;
  ppEl("ppArt").style.background = g.bg;
  ppEl("ppArt").innerHTML = g.img ? `<img src="${g.img}" alt="">` : g.emoji;
  ppEl("ppPid").value = "";
  ppEl("ppMsg").textContent = "";
  ppEl("ppMark").className = "";
  ppEl("ppMark").textContent = "!";
  ppEl("ppCheck").disabled = true;
  renderPP();
  show(4);
}

function renderPP() {
  if (!pp.id) return;
  const g = PRODUCTS.games.find((x) => x.id === pp.id);
  const tabs = PACKS[pp.id] || [];
  ppEl("ppTabs").innerHTML = tabs.map((t, i) =>
    `<button class="${i === pp.tab ? "on" : ""}" data-i="${i}">${T(t.tab)}</button>`).join("");
  const items = tabs[pp.tab]?.items || [];
  ppEl("ppGrid").innerHTML = items.length ? items.map((it, i) => `
    <button class="pk${pp.sel === i ? " on" : ""}" data-i="${i}" style="animation-delay:${i * 40}ms">
      ${coins(it.n, g.cur)}
      <span class="pk-txt"><b${it.t.length > 9 ? ' class="long"' : ""}>${it.t}</b><small>${fmt(it.p)} <em>${T("sum")}</em></small></span>
    </button>`).join("") : `<div class="empty">${T("soonPk")}</div>`;
  updateBuy();
}

function updateBuy() {
  const it = (PACKS[pp.id] || [])[pp.tab]?.items[pp.sel];
  const btn = ppEl("ppBuy");
  btn.disabled = !(pp.pidOk && it);
  ppEl("ppBuyTxt").textContent = !pp.pidOk ? T("needId") : !it ? T("choosePk") : `${T("buy")} · ${fmt(it.p)} ${T("sum")}`;
}

ppEl("ppTabs").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  tg?.HapticFeedback?.selectionChanged?.();
  pp.tab = +b.dataset.i;
  pp.sel = null;
  renderPP();
});
ppEl("ppGrid").addEventListener("click", (e) => {
  const b = e.target.closest(".pk");
  if (!b) return;
  tg?.HapticFeedback?.selectionChanged?.();
  pp.sel = +b.dataset.i;
  ppEl("ppGrid").querySelectorAll(".pk").forEach((x) => x.classList.toggle("on", x === b));
  updateBuy();
});

// Player ID: faqat raqamlar. «Tekshirish» hozircha faqat ko'rinishini tekshiradi —
// o'yinchi nomini aniqlash keyin server orqali ulanadi.
const pidIn = ppEl("ppPid");
pidIn.addEventListener("input", () => {
  pidIn.value = pidIn.value.replace(/\D/g, "");
  pp.pidOk = false;
  ppEl("ppCheck").disabled = pidIn.value.length < 5;
  ppEl("ppMark").className = "";
  ppEl("ppMark").textContent = "!";
  ppEl("ppMsg").textContent = "";
  updateBuy();
});
function checkPid() {
  const ok = /^\d{5,12}$/.test(pidIn.value);
  pp.pidOk = ok;
  ppEl("ppMark").className = ok ? "ok" : "";
  ppEl("ppMark").textContent = ok ? "✓" : "!";
  ppEl("ppMsg").className = "pp-msg " + (ok ? "ok" : "bad");
  ppEl("ppMsg").textContent = T(ok ? "pidOk" : "pidBad");
  tg?.HapticFeedback?.notificationOccurred?.(ok ? "success" : "error");
  if (ok) pidIn.blur();
  updateBuy();
}
ppEl("ppCheck").onclick = checkPid;
pidIn.addEventListener("keydown", (e) => { if (e.key === "Enter" && !ppEl("ppCheck").disabled) checkPid(); });

ppEl("ppBack").onclick = () => { haptic(); show(0); };
ppEl("ppBal").onclick = () => { haptic(); show(1); };
ppEl("ppBuy").onclick = () => {
  const it = (PACKS[pp.id] || [])[pp.tab]?.items[pp.sel];
  if (!it || !pp.pidOk) return;
  if (BALANCE < it.p) {
    tg?.HapticFeedback?.notificationOccurred?.("warning");
    toast(T("noBal"));
    setTimeout(() => show(1), 1300);
    return;
  }
  toast(T("soonT")); // balansdan yechish server ulanganda ishlaydi
};

applyLang(LANG);

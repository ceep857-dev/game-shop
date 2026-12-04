// ================== Telegram WebApp ==================
const tg = window.Telegram?.WebApp;
if (tg) {
  tg.ready();
  tg.expand();
}

// ================== Ma'lumotlar (keyin bot API'dan olinadi) ==================
// img: o'z rasmingiz bo'lsa "img/pubg.jpg" kabi yo'l yozing, bo'lmasa emoji + gradient ko'rinadi
const PRODUCTS = {
  games: [
    { id: 1, name: "PUBG Mobile", cur: "UC", packs: 3, emoji: "🪖", bg: "linear-gradient(160deg,#f6c26b,#d9822b 55%,#7a3e12)" },
    { id: 2, name: "Free Fire", cur: "Olmos", packs: 4, emoji: "🔥", bg: "linear-gradient(160deg,#ff8a4c,#e53935 55%,#5b0f1a)" },
    { id: 3, name: "Mobile Legends", cur: "Olmos", packs: 7, emoji: "⚔️", bg: "linear-gradient(160deg,#7cc8ff,#4a6cf7 55%,#22205e)" },
    { id: 4, name: "Clash of Clans", cur: "Gems", packs: 5, emoji: "🏰", bg: "linear-gradient(160deg,#9be15d,#3fae5a 55%,#1d4f2b)" },
    { id: 5, name: "Brawl Stars", cur: "Gems", packs: 5, emoji: "⭐", bg: "linear-gradient(160deg,#ffe259,#ffa751 55%,#8a3d00)" },
    { id: 6, name: "Standoff 2", cur: "Gold", packs: 4, emoji: "🎯", bg: "linear-gradient(160deg,#b0bec5,#546e7a 55%,#1c262b)" },
  ],
  services: [
    { id: 101, name: "Telegram Premium", cur: "1–12 oy", packs: 3, emoji: "💎", bg: "linear-gradient(160deg,#a78bfa,#6d28d9 55%,#2e1065)" },
    { id: 102, name: "Telegram Stars", cur: "Stars", packs: 6, emoji: "🌟", bg: "linear-gradient(160deg,#fde68a,#f59e0b 55%,#78350f)" },
    { id: 103, name: "Steam", cur: "Hamyon", packs: 4, emoji: "🎮", bg: "linear-gradient(160deg,#60a5fa,#1e3a8a 55%,#0b1530)" },
  ],
};

const BANNERS = [
  { title: "Telegram<br>Premium", text: "Ajoyib imkoniyatlar dunyosini kashf eting", btn: "PREMIUM OLISH ⭐",
    bg: "radial-gradient(120% 90% at 80% 20%,#3b2a8a 0%,#151a3d 55%,#0b1026 100%)", art: "star" },
  { title: "PUBG<br>UC aksiya", text: "Yangi yil munosabati bilan UC paketlarga chegirma", btn: "UC OLISH 🪖",
    bg: "radial-gradient(120% 90% at 80% 20%,#a0521d 0%,#3a1d0d 60%,#140a05 100%)", art: "gem", gem: "#ffb648" },
  { title: "Free Fire<br>olmoslar", text: "Olmoslar bir necha daqiqada hisobingizda", btn: "OLMOS OLISH 💎",
    bg: "radial-gradient(120% 90% at 80% 20%,#a8203a 0%,#3d0d1b 60%,#14050a 100%)", art: "gem", gem: "#5ad1ff" },
];

// ================== Foydalanuvchi ==================
const user = tg?.initDataUnsafe?.user;
if (user) {
  const full = [user.first_name, user.last_name].filter(Boolean).join(" ");
  document.getElementById("userName").textContent = full;
  document.getElementById("avatarLetter").textContent = (user.first_name || "M")[0].toUpperCase();
  if (user.photo_url) {
    document.getElementById("avatarLetter").outerHTML = `<img src="${user.photo_url}" alt="">`;
  }
}

// ================== Tungi / kunduzgi rejim ==================
const MOON = "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z";
const SUN = "M12 4V2M12 22v-2M4 12H2M22 12h-2M5.6 5.6 4.2 4.2M19.8 19.8l-1.4-1.4M5.6 18.4l-1.4 1.4M19.8 4.2l-1.4 1.4M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10z";
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  document.getElementById("themeIcon").setAttribute("d", t === "dark" ? SUN : MOON);
  localStorage.setItem("theme", t);
  tg?.setHeaderColor?.(t === "dark" ? "#111829" : "#f7f9ff");
  tg?.setBackgroundColor?.(t === "dark" ? "#0d1220" : "#eef2fb");
}
setTheme(localStorage.getItem("theme") || tg?.colorScheme || "light");
document.getElementById("btnTheme").onclick = () => {
  tg?.HapticFeedback?.impactOccurred("light");
  setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
};

// ================== Qor yog'ishi ==================
(function snowfall() {
  const box = document.getElementById("snow");
  const flakes = ["❄", "❅", "•", "❆"];
  for (let i = 0; i < 26; i++) {
    const f = document.createElement("i");
    f.textContent = flakes[i % flakes.length];
    f.style.left = Math.random() * 100 + "vw";
    f.style.fontSize = 8 + Math.random() * 12 + "px";
    f.style.animationDuration = 7 + Math.random() * 9 + "s";
    f.style.animationDelay = -Math.random() * 15 + "s";
    f.style.setProperty("--dx", (Math.random() * 80 - 40) + "px");
    f.style.opacity = 0.3 + Math.random() * 0.5;
    box.appendChild(f);
  }
})();

// ================== Gulchambar ==================
(function garland() {
  const el = document.getElementById("garland");
  const colors = ["#ff4d6d", "#ffd23f", "#3ddc97", "#4cc9f0", "#c77dff", "#ff9f1c"];
  const n = 18;
  // simni 2 ta egri bo'lak qilib chizamiz
  el.innerHTML = `<svg class="wire" viewBox="0 0 100 40" preserveAspectRatio="none">
      <path d="M0 6 Q25 26 50 8 T100 6" fill="none" stroke="#2f4a3a" stroke-width=".6"/>
    </svg>
    <span style="position:absolute;left:8px;top:-2px;width:14px;height:14px;border-radius:50%;background:#2f6b4f;border:2px solid #1f3d2e"></span>
    <span style="position:absolute;right:8px;top:-2px;width:14px;height:14px;border-radius:50%;background:#2f6b4f;border:2px solid #1f3d2e"></span>`;
  // egri chiziq ustidagi nuqtalar: Q25 26 50 8 va T100 6 (kvadratik Bezye)
  const y = (x) => {
    if (x <= 50) { const t = x / 50; return (1 - t) ** 2 * 6 + 2 * (1 - t) * t * 26 + t * t * 8; }
    const t = (x - 50) / 50; return (1 - t) ** 2 * 8 + 2 * (1 - t) * t * -10 + t * t * 6;
  };
  for (let i = 1; i < n; i++) {
    const x = (i / n) * 100;
    const b = document.createElement("i");
    b.className = "bulb";
    const c = colors[i % colors.length];
    b.style.cssText = `left:${x}%;top:${(y(x) / 40) * 100 + 2}%;background:${c};box-shadow:0 0 8px 2px ${c}aa;animation-delay:${(i % 3) * 0.5}s`;
    el.appendChild(b);
  }
})();

// ================== Banner + Yangi yilgacha taymer ==================
function bannerArt(b) {
  if (b.art === "star") {
    return `<svg class="banner-art" viewBox="0 0 200 180">
      <defs>
        <linearGradient id="sg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c4b5fd"/><stop offset=".5" stop-color="#7c3aed"/><stop offset="1" stop-color="#4338ca"/></linearGradient>
        <linearGradient id="tail" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#60a5fa" stop-opacity="0"/><stop offset="1" stop-color="#a78bfa"/></linearGradient>
        <filter id="glow"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <path d="M40 175 C70 140 95 120 120 95" stroke="url(#tail)" stroke-width="14" stroke-linecap="round" fill="none" opacity=".6"/>
      <polygon filter="url(#glow)" fill="url(#sg)" stroke="#e9d5ff" stroke-width="2" points="125,20 143,62 188,66 154,95 165,140 125,116 85,140 96,95 62,66 107,62"/>
      <polygon fill="#a78bfa" opacity=".9" points="40,60 46,74 61,75 50,85 53,100 40,92 27,100 30,85 19,75 34,74"/>
      <polygon fill="#22d3ee" opacity=".8" points="185,110 195,118 190,132 178,132 173,118"/>
      <polygon fill="#c084fc" opacity=".8" points="70,20 78,26 74,36 66,36 62,26"/>
    </svg>`;
  }
  return `<svg class="banner-art" viewBox="0 0 200 180">
      <defs><linearGradient id="g${b.gem.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="${b.gem}"/><stop offset="1" stop-color="#1e1b4b"/></linearGradient></defs>
      <g filter="drop-shadow(0 0 12px ${b.gem})">
        <polygon fill="url(#g${b.gem.slice(1)})" points="80,40 160,40 190,75 120,160 50,75"/>
        <path fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2" d="M50 75H190M80 40 100 75 120 160 140 75 160 40"/>
      </g>
      <polygon fill="${b.gem}" opacity=".7" points="30,110 45,110 52,120 37,138 22,120"/>
    </svg>`;
}

const HILLS = `<svg class="hills" viewBox="0 0 400 70" preserveAspectRatio="none">
  <path d="M0 40 Q60 20 120 38 T240 34 T400 30 V70 H0Z" fill="#c9d6f2" opacity=".35"/>
  <path d="M0 55 Q80 35 170 52 T400 46 V70 H0Z" fill="#eaf1ff" opacity=".9"/>
</svg>`;

function stars() {
  let s = "";
  for (let i = 0; i < 14; i++) {
    s += `<i style="left:${Math.random() * 95}%;top:${Math.random() * 70}%;font-size:${6 + Math.random() * 8}px;animation-delay:${-Math.random() * 3}s">✦</i>`;
  }
  return `<div class="banner-stars">${s}</div>`;
}

const track = document.getElementById("bannerTrack");
const dots = document.getElementById("bannerDots");
track.innerHTML = BANNERS.map((b) => `
  <article class="banner" style="background:${b.bg}">
    ${stars()}
    ${bannerArt(b)}
    ${HILLS}
    <div class="banner-snowbtn">❄</div>
    <h2>${b.title}</h2>
    <p>${b.text}</p>
    <div class="banner-bottom">
      <button class="banner-btn">${b.btn}</button>
      <div class="countdown">
        <div class="cd"><b class="gold" data-cd="d">00</b><span>kun</span></div>
        <div class="cd"><b data-cd="h">00</b><span>soat</span></div>
        <div class="cd"><b data-cd="m">00</b><span>daq</span></div>
        <div class="cd"><b data-cd="s">00</b><span>son</span></div>
      </div>
    </div>
  </article>`).join("");
dots.innerHTML = BANNERS.map((_, i) => `<i class="${i === 0 ? "on" : ""}"></i>`).join("");

let slide = 0;
function goTo(i) {
  slide = (i + BANNERS.length) % BANNERS.length;
  track.style.transform = `translateX(-${slide * 100}%)`;
  [...dots.children].forEach((d, k) => d.classList.toggle("on", k === slide));
}
let auto = setInterval(() => goTo(slide + 1), 5000);
// barmoq bilan surish
let sx = null;
track.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; clearInterval(auto); }, { passive: true });
track.addEventListener("touchend", (e) => {
  if (sx === null) return;
  const dx = e.changedTouches[0].clientX - sx;
  if (Math.abs(dx) > 40) goTo(slide + (dx < 0 ? 1 : -1));
  sx = null;
  auto = setInterval(() => goTo(slide + 1), 5000);
});

function tick() {
  const now = new Date();
  const ny = new Date(now.getFullYear() + 1, 0, 1);
  let diff = Math.max(0, Math.floor((ny - now) / 1000));
  const v = { d: Math.floor(diff / 86400), h: Math.floor(diff / 3600) % 24, m: Math.floor(diff / 60) % 60, s: diff % 60 };
  document.querySelectorAll("[data-cd]").forEach((el) => { el.textContent = String(v[el.dataset.cd]).padStart(2, "0"); });
}
tick();
setInterval(tick, 1000);

// ================== Tablar va mahsulotlar ==================
const grid = document.getElementById("grid");
function renderGrid(tab) {
  const list = PRODUCTS[tab];
  if (!list.length) { grid.innerHTML = `<div class="empty">Hozircha mahsulot yo'q</div>`; return; }
  grid.innerHTML = list.map((p) => `
    <button class="game" data-id="${p.id}">
      <div class="game-img snow" style="background:${p.bg}">
        <span class="badge">${p.packs}</span>
        ${p.img ? `<img src="${p.img}" alt="${p.name}">` : `<span class="emoji">${p.emoji}</span>`}
        <span class="cur">${p.cur}</span>
      </div>
      <div class="game-name">${p.name}</div>
    </button>`).join("");
}
renderGrid("games");

const tabs = document.querySelector(".tabs");
tabs.querySelectorAll(".tab").forEach((btn) => {
  btn.onclick = () => {
    tg?.HapticFeedback?.selectionChanged();
    tabs.querySelectorAll(".tab").forEach((b) => b.classList.toggle("active", b === btn));
    tabs.classList.toggle("second", btn.dataset.tab === "services");
    renderGrid(btn.dataset.tab);
  };
});

grid.addEventListener("click", (e) => {
  const card = e.target.closest(".game");
  if (!card) return;
  tg?.HapticFeedback?.impactOccurred("medium");
  // Keyingi bosqichda: paketlar sahifasi ochiladi
  const msg = "Paketlar sahifasi keyingi bosqichda qo'shiladi";
  tg?.showAlert ? tg.showAlert(msg) : alert(msg);
});

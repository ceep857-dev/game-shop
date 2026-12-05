// ================== Telegram WebApp ==================
const tg = window.Telegram?.WebApp;
if (tg) { tg.ready(); tg.expand(); }
const haptic = (type = "light") => tg?.HapticFeedback?.impactOccurred?.(type);

// ================== Ma'lumotlar (keyin bot bazasidan olinadi) ==================
// img: o'z rasmingiz bo'lsa "img/pubg.jpg" kabi yo'l yozing — bo'lmasa emoji + gradient
const PRODUCTS = {
  games: [
    { id: 1, name: "PUBG Mobile", cur: "UC", from: 13000, packs: 4, emoji: "🪖", bg: "linear-gradient(150deg,#ffcf7a,#e0812a 55%,#6b3210)" },
    { id: 2, name: "Free Fire", cur: "Olmos", from: 13000, packs: 4, emoji: "🔥", bg: "linear-gradient(150deg,#ff9a6b,#e5374a 55%,#5b0f2a)" },
    { id: 3, name: "Mobile Legends", cur: "Olmos", from: 20000, packs: 4, emoji: "⚔️", bg: "linear-gradient(150deg,#8fd3ff,#4a6cf7 55%,#231d6b)" },
    { id: 4, name: "Clash of Clans", cur: "Gems", from: 15000, packs: 5, emoji: "🏰", bg: "linear-gradient(150deg,#b5f07a,#38b26a 55%,#11452f)" },
    { id: 5, name: "Brawl Stars", cur: "Gems", from: 15000, packs: 5, emoji: "⭐", bg: "linear-gradient(150deg,#ffe98a,#ffaa3b 55%,#8a3a00)" },
    { id: 6, name: "Standoff 2", cur: "Gold", from: 12000, packs: 4, emoji: "🎯", bg: "linear-gradient(150deg,#cfd8e3,#5f7488 55%,#1a2530)" },
  ],
  services: [
    { id: 101, name: "Telegram Premium", cur: "1–12 oy", from: 55000, packs: 3, emoji: "💎", bg: "linear-gradient(150deg,#c7b2ff,#7c3aed 55%,#2a0f63)" },
    { id: 102, name: "Telegram Stars", cur: "Stars", from: 9000, packs: 6, emoji: "🌟", bg: "linear-gradient(150deg,#fff0a8,#f5a70b 55%,#7a3b0c)" },
    { id: 103, name: "Steam", cur: "Hamyon", from: 30000, packs: 4, emoji: "🎮", bg: "linear-gradient(150deg,#8ec5ff,#1e4bb8 55%,#0a1638)" },
  ],
};

const SLIDES = [
  { tag: "❄️ Qishki aksiya", title: "Yangi yil<br>chegirmalari", text: "Barcha paketlarga −10% gacha", btn: "Ko'rish", art: "flake",
    bg: "radial-gradient(120% 120% at 85% 20%,#7a5cff 0%,#3a2a9a 40%,#101446 100%)" },
  { tag: "💎 Premium", title: "Telegram<br>Premium", text: "Do'stingizga sovg'a qiling", btn: "Sovg'a qilish", art: "gift",
    bg: "radial-gradient(120% 120% at 85% 20%,#2fd6c0 0%,#1a6f9a 45%,#0b2244 100%)" },
  { tag: "⚡ 2–3 daqiqa", title: "UC va olmos<br>tezkor", text: "To'lovdan so'ng darhol hisobingizda", btn: "Sotib olish", art: "gem",
    bg: "radial-gradient(120% 120% at 85% 20%,#ff6fb5 0%,#a0307e 45%,#2b0f3f 100%)" },
];

const fmt = (n) => n.toLocaleString("ru-RU").replace(/,/g, " ");

// ================== Foydalanuvchi ==================
(function user() {
  const h = new Date().getHours();
  const greet = h < 5 ? "Xayrli tun" : h < 12 ? "Xayrli tong" : h < 18 ? "Xayrli kun" : "Xayrli kech";
  document.querySelector(".hello").textContent = greet + " ❄️";
  const u = tg?.initDataUnsafe?.user;
  if (!u) return;
  document.getElementById("userName").textContent = [u.first_name, u.last_name].filter(Boolean).join(" ");
  const letter = document.getElementById("avatarLetter");
  letter.textContent = (u.first_name || "M")[0].toUpperCase();
  if (u.photo_url) {
    const img = new Image();
    img.alt = "";
    img.onload = () => letter.replaceWith(img);
    img.src = u.photo_url;
  }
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

// ================== Slayder ==================
const ART = {
  flake: `<svg class="slide-art" viewBox="0 0 120 120"><g class="float"><defs><linearGradient id="fg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#b9d8ff"/></linearGradient></defs>
    <g stroke="url(#fg)" stroke-width="5" stroke-linecap="round" fill="none">
      <path d="M60 10v100M17 35l86 50M17 85l86-50"/>
      <path d="M60 26l-10-10M60 26l10-10M60 94l-10 10M60 94l10 10M31 43l-14 1M31 43l-6-13M89 77l14-1M89 77l6 13M31 77l-6 13M31 77l-14-1M89 43l6-13M89 43l14 1"/>
    </g><circle cx="60" cy="60" r="9" fill="#fff"/></g></svg>`,
  gift: `<svg class="slide-art" viewBox="0 0 120 120"><g class="float">
    <rect x="22" y="50" width="76" height="56" rx="8" fill="#ffffff" opacity=".95"/>
    <rect x="16" y="38" width="88" height="20" rx="6" fill="#e9f4ff"/>
    <rect x="53" y="38" width="14" height="68" fill="#3ef2c4"/>
    <path d="M60 38c-8-18-30-18-26-4 3 8 18 6 26 4zM60 38c8-18 30-18 26-4-3 8-18 6-26 4z" fill="#46b8ff"/>
    <circle cx="96" cy="26" r="4" fill="#fff"/><circle cx="20" cy="20" r="2.5" fill="#fff"/></g></svg>`,
  gem: `<svg class="slide-art" viewBox="0 0 120 120"><g class="float"><defs><linearGradient id="gg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="#9fe8ff"/><stop offset="1" stop-color="#5a3bd6"/></linearGradient></defs>
    <polygon points="34,30 86,30 108,56 60,108 12,56" fill="url(#gg)"/>
    <path d="M12 56h96M34 30l14 26 12 52 12-52 14-26M48 56l12-26 12 26" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2"/>
    <circle cx="98" cy="20" r="3" fill="#fff"/><circle cx="18" cy="96" r="2" fill="#fff"/></g></svg>`,
};
const FROST = `<svg class="slide-frost" viewBox="0 0 400 46" preserveAspectRatio="none"><path d="M0 30 Q50 14 100 26 T200 22 T300 28 T400 20 V46 H0Z" fill="rgba(255,255,255,.18)"/><path d="M0 40 Q70 28 150 38 T300 34 T400 36 V46 H0Z" fill="rgba(255,255,255,.28)"/></svg>`;

const slidesEl = document.getElementById("slides");
const dotsEl = document.getElementById("dots");
slidesEl.innerHTML = SLIDES.map((s) => `
  <article class="slide" style="background:${s.bg}">
    ${ART[s.art]}${FROST}
    <span class="slide-tag">${s.tag}</span>
    <h2>${s.title}</h2>
    <p>${s.text}</p>
    <div class="slide-foot">
      <button class="slide-btn">${s.btn} →</button>
      <div class="timer">
        <div class="t-box"><b data-t="d">00</b><small>kun</small></div>
        <div class="t-box"><b data-t="h">00</b><small>soat</small></div>
        <div class="t-box"><b data-t="m">00</b><small>daq</small></div>
      </div>
    </div>
  </article>`).join("");
dotsEl.innerHTML = SLIDES.map((_, i) => `<i class="${i ? "" : "on"}"></i>`).join("");

let cur = 0;
slidesEl.addEventListener("scroll", () => {
  const i = Math.round(slidesEl.scrollLeft / (slidesEl.clientWidth + 12));
  if (i !== cur) { cur = i; [...dotsEl.children].forEach((d, k) => d.classList.toggle("on", k === i)); }
}, { passive: true });
let auto = setInterval(next, 5000);
function next() {
  const i = (cur + 1) % SLIDES.length;
  slidesEl.scrollTo({ left: i * (slidesEl.clientWidth + 12), behavior: "smooth" });
}
slidesEl.addEventListener("touchstart", () => clearInterval(auto), { passive: true });
slidesEl.addEventListener("touchend", () => { clearInterval(auto); auto = setInterval(next, 6000); });

function tick() {
  const now = new Date();
  const diff = Math.max(0, Math.floor((new Date(now.getFullYear() + 1, 0, 1) - now) / 1000));
  const v = { d: Math.floor(diff / 86400), h: Math.floor(diff / 3600) % 24, m: Math.floor(diff / 60) % 60 };
  document.querySelectorAll("[data-t]").forEach((el) => (el.textContent = String(v[el.dataset.t]).padStart(2, "0")));
}
tick();
setInterval(tick, 15000);

// ================== Tablar va kartalar ==================
const grid = document.getElementById("grid");
function render(tab) {
  const list = PRODUCTS[tab];
  grid.innerHTML = list.length ? list.map((p, i) => `
    <button class="card" data-id="${p.id}" style="animation-delay:${i * 60}ms">
      <div class="card-art" style="background:${p.bg}">
        <span class="badge">${p.cur}</span>
        ${p.img ? `<img src="${p.img}" alt="">` : `<span class="emoji">${p.emoji}</span>`}
      </div>
      <div class="card-body">
        <div class="card-name">${p.name}</div>
        <div class="card-meta">
          <span class="card-price"><b>${fmt(p.from)}</b> so'mdan</span>
          <span class="fast">⚡2–3 daq</span>
        </div>
      </div>
    </button>`).join("") : `<div class="empty">Hozircha mahsulot yo'q</div>`;
}
render("games");

const seg = document.getElementById("seg");
seg.querySelectorAll(".seg-btn").forEach((b) => {
  b.onclick = () => {
    tg?.HapticFeedback?.selectionChanged?.();
    seg.querySelectorAll(".seg-btn").forEach((x) => x.classList.toggle("active", x === b));
    seg.classList.toggle("right", b.dataset.tab === "services");
    render(b.dataset.tab);
  };
});

grid.addEventListener("click", (e) => {
  if (!e.target.closest(".card")) return;
  haptic("medium");
  const msg = "Paketlar sahifasi keyingi bosqichda qo'shiladi";
  tg?.showAlert ? tg.showAlert(msg) : alert(msg);
});

// ================== Pastki menyu ==================
const dock = document.getElementById("dock");
const glow = document.getElementById("dockGlow");
dock.querySelectorAll(".dock-item").forEach((b, i) => {
  b.onclick = () => {
    haptic();
    dock.querySelectorAll(".dock-item").forEach((x) => x.classList.toggle("active", x === b));
    glow.style.transform = `translateX(${i * 100}%)`;
  };
});

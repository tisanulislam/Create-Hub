/* =====================================================
   CREATE HUB · script.js
   1) YOUR INFO          (তোমার তথ্য)
   2) MY WORKS           (যা যা বানিয়েছ, এক লাইনে একটা)
   3) BIRTHDAY           (তারিখ আর পাসওয়ার্ড)
   4) THEMES             (প্রাইমারি থিম প্রথমে, ক্লিকে রেইনবো)
   5) ENGINE             (নিচের অংশে সাধারণত হাত দিতে হয় না)
   ===================================================== */

/* ---------- 1) YOUR INFO ---------- */
const ME = {
  whatsappNumber: "8801611895004",          // দেশের কোড সহ, + ছাড়া
  whatsappMsg: "হ্যালো, Create Hub সম্পর্কে কথা বলতে চাই",
  discordUserId: "1411041985145471131",
  discordServer: "https://discord.gg/TVtwz9q2t",
  facebook: "https://www.facebook.com/share/1A2CNi5EJk/",
  instagram: "https://www.instagram.com/mdtishanulislam",
  x: "https://x.com/tisanul_islam",
  tiktok: "https://www.tiktok.com/@tisanul_islam"
};

/* ---------- 2) MY WORKS ----------
   নতুন ওয়েবসাইট বানালে এখানে একটা লাইন যোগ করো।
   একটার নিচে আরেকটা সিরিয়ালে দেখাবে। শেষে কমা দিতে ভুলো না। */
const PROJECTS = [
  {
    title: "Lamiya · Profile",
    desc: { bn: "লামিয়ার পার্সোনাল ওয়েবসাইট", en: "Lamiya's personal website" },
    url: "https://lamiya-8op.pages.dev/"
  },
  {
    title: "Imran Rafi · Profile",
    desc: { bn: "একটা পার্সোনাল প্রোফাইল ওয়েবসাইট", en: "A personal profile website" },
    url: "https://tisanulislam.github.io/imran_rafi/"
  },
 {
    title: "Tanvir · Birthday Surprise",
    desc: { bn: "তানভীরের জন্মদিনের সারপ্রাইজ ওয়েবসাইট", en: "A birthday surprise website for Tanvir" },
    url: "https://cr34tehub.github.io/tanvirr/"
  },
  


  // { title: "নতুন ওয়েবসাইট", desc: { bn: "ছোট বর্ণনা", en: "Short description" }, url: "https://..." },
];

/* ---------- 3) BIRTHDAY ----------
   month: জানুয়ারি = 0, এপ্রিল = 3 */
const BIRTHDAY = { month: 3, day: 19, password: "create19" };

/* ---------- 4) THEMES ----------
   0 = প্রাইমারি (পিঙ্ক-স্কাই-ব্লুবেরি, সবসময় প্রথমে)
   1 = রেইনবো (থিমের উপর ক্লিক করলে আসবে) */
const THEMES = [
  { id: "mix",     name: { bn: "পিঙ্ক-স্কাই-ব্লুবেরি", en: "Pink-Sky-Blueberry" } },
  { id: "rainbow", name: { bn: "রেইনবো",               en: "Rainbow" } }
];

/* ---------- 5) ENGINE ---------- */
let LANG = "bn";        // "bn" (প্রথমে) | "en"
let themeIndex = 0;     // 0 = প্রাইমারি থিম
let passwordOK = false;

const VIEWS = ["home", "about", "s-web", "s-profile", "s-birthday", "s-letter", "works", "contact"];
const WA_BASE = `https://wa.me/${ME.whatsappNumber}`;

const UI = {
  visit:   { bn: "ওয়েবসাইট দেখো →", en: "View Website →" },
  noWork:  { bn: "এখনো কোনো কাজ যোগ হয়নি।", en: "No works added yet." },
  wrongPw: { bn: "ভুল পাসওয়ার্ড। আবার চেষ্টা করো।", en: "Wrong password. Try again." }
};
function ui(key) { return UI[key][LANG] || UI[key].bn; }

/* ভাষা: [data-bn] এর লেখা বদলায় */
function applyLanguage() {
  document.documentElement.lang = LANG === "en" ? "en" : "bn";

  document.querySelectorAll("[data-bn]").forEach(el => {
    el.innerHTML = LANG === "en" ? (el.dataset.en || el.dataset.bn) : el.dataset.bn;
  });

  document.querySelectorAll("[data-ph-bn]").forEach(el => {
    el.placeholder = LANG === "en" ? el.dataset.phEn : el.dataset.phBn;
  });

  // ভাষা বাটনে শুধু উল্টো ভাষার নাম দেখাবে
  document.getElementById("langBtn").textContent = LANG === "en" ? "বাংলা" : "English";

  renderSocials();
  renderWorks();
}

/* থিম: data-theme বদলায়। বাটনে কোনো লেখা নেই, শুধু আইকন */
function applyTheme() {
  const t = THEMES[themeIndex];
  document.documentElement.setAttribute("data-theme", t.id);
  document.getElementById("themeBtn").title = t.name[LANG] || t.name.bn;
}

/* সোশ্যাল চিপ: About ও Contact পেজে */
function renderSocials() {
  const items = [
    { label: "WhatsApp",    url: `${WA_BASE}?text=${encodeURIComponent(ME.whatsappMsg)}` },
    { label: "Facebook",    url: ME.facebook },
    { label: "Instagram",   url: ME.instagram },
    { label: "X (Twitter)", url: ME.x },
    { label: "TikTok",      url: ME.tiktok }
  ];
  const html = items.map(i =>
    `<a class="chip" href="${i.url}" target="_blank" rel="noopener">${i.label}</a>`
  ).join("");
  document.getElementById("aboutSocials").innerHTML = html;
  document.getElementById("contactSocials").innerHTML = html;
}

/* কাজের সিরিয়াল তালিকা */
function renderWorks() {
  const el = document.getElementById("worksList");
  if (PROJECTS.length === 0) {
    el.innerHTML = `<p class="muted">${ui("noWork")}</p>`;
    return;
  }
  const isBn = LANG !== "en";
  el.innerHTML = PROJECTS.map((p, i) => `
    <div class="work">
      <div class="num">${i + 1}</div>
      <div class="info">
        <h3>${p.title}</h3>
        <p>${isBn ? p.desc.bn : p.desc.en}</p>
      </div>
      <a class="btn small" href="${p.url}" target="_blank" rel="noopener">${ui("visit")}</a>
    </div>`).join("");
}

/* WhatsApp ও Discord লিংক */
function setLinks() {
  document.querySelectorAll(".wa-link").forEach(a => {
    a.href = `${WA_BASE}?text=${encodeURIComponent(a.dataset.msg || ME.whatsappMsg)}`;
  });
  document.getElementById("dcAdd").href = `https://discord.com/users/${ME.discordUserId}`;
  document.getElementById("dcServer").href = ME.discordServer;
}

/* Discord: দুটো অপশন */
document.getElementById("dcToggle").addEventListener("click", () => {
  document.getElementById("dcPanel").classList.toggle("show");
});

/* রাউটিং (plain #name) */
function route() {
  let name = location.hash.slice(1);
  if (!VIEWS.includes(name)) name = "home";
  document.querySelectorAll(".view").forEach(v => {
    v.classList.toggle("active", v.id === name);
  });
  document.getElementById("dcPanel").classList.remove("show");
  window.scrollTo({ top: 0, behavior: "auto" });
}
window.addEventListener("hashchange", route);

/* ফেরত বাটন */
document.querySelectorAll("[data-back]").forEach(btn => {
  btn.addEventListener("click", () => { location.hash = btn.dataset.back; });
});

/* ---------- বার্থডে ---------- */
function birthdayStatus() {
  const now = new Date();
  const y = now.getFullYear();
  const start = new Date(y, BIRTHDAY.month, BIRTHDAY.day);
  const end = new Date(y, BIRTHDAY.month, BIRTHDAY.day + 1);
  if (now >= start && now < end) return { live: true };
  const target = now < start ? start : new Date(y + 1, BIRTHDAY.month, BIRTHDAY.day);
  return { live: false, target };
}

const lastValue = {};
function setDigit(id, value) {
  if (lastValue[id] === value) return;
  lastValue[id] = value;
  const el = document.getElementById(id);
  el.textContent = value;
  el.classList.remove("tick");
  void el.offsetWidth;
  el.classList.add("tick");
}

function showSurprise(open) {
  document.getElementById("surprise").classList.toggle("open", open);
  document.getElementById("lockPanel").style.display = open ? "none" : "";
}

function tick() {
  const s = birthdayStatus();
  if (s.live) {
    ["cdD", "cdH", "cdM", "cdS"].forEach(id => setDigit(id, 0));
    showSurprise(true);
    return;
  }
  let diff = s.target - new Date();
  setDigit("cdD", Math.floor(diff / 86400000));
  diff %= 86400000;
  setDigit("cdH", Math.floor(diff / 3600000));
  diff %= 3600000;
  setDigit("cdM", Math.floor(diff / 60000));
  setDigit("cdS", Math.floor((diff % 60000) / 1000));
  showSurprise(passwordOK);
}

function checkPassword() {
  const val = document.getElementById("pwInput").value.trim();
  if (val === BIRTHDAY.password) {
    passwordOK = true;
    document.getElementById("pwErr").textContent = "";
    tick();
  } else {
    document.getElementById("pwErr").textContent = ui("wrongPw");
  }
}
document.getElementById("pwBtn").addEventListener("click", checkPassword);
document.getElementById("pwInput").addEventListener("keydown", e => {
  if (e.key === "Enter") checkPassword();
});

/* ---------- বাটন অ্যানিমেশন: ক্লিকে পুরো বাটন নড়ে + ঢেউ ---------- */
const BUTTON_SELECTOR = ".btn, .chip, .pill, .back, .service, .topic summary";

document.addEventListener("pointerdown", e => {
  const el = e.target.closest(BUTTON_SELECTOR);
  if (!el) return;

  // পুরো বাটনটা নড়বে
  el.classList.remove("press");
  void el.offsetWidth;
  el.classList.add("press");

  // ঢেউ
  const r = el.getBoundingClientRect();
  const size = Math.max(r.width, r.height);
  const span = document.createElement("span");
  span.className = "ripple";
  span.style.width = span.style.height = size + "px";
  span.style.left = (e.clientX - r.left - size / 2) + "px";
  span.style.top = (e.clientY - r.top - size / 2) + "px";
  el.appendChild(span);
  setTimeout(() => span.remove(), 650);
});

document.addEventListener("animationend", e => {
  if (e.animationName === "pressPop") e.target.classList.remove("press");
});

/* ---------- কন্ট্রোল ---------- */

// থিম বাটন: প্রাইমারি ↔ রেইনবো
document.getElementById("themeBtn").addEventListener("click", () => {
  themeIndex = (themeIndex + 1) % THEMES.length;
  applyTheme();
});

// ভাষা বাটন: বাংলা ↔ English
document.getElementById("langBtn").addEventListener("click", () => {
  LANG = LANG === "bn" ? "en" : "bn";
  applyLanguage();
});

/* ---------- শুরু ---------- */
setLinks();
applyTheme();
applyLanguage();
route();
tick();
setInterval(tick, 1000);

/* =====================================================
   CREATE HUB · script.js
   ---------------------------------------------------
   1) CONFIG    : WhatsApp নম্বর, সোশ্যাল লিংক         (এখানে বদলাও)
   2) WORKS     : যা যা বানিয়েছ, এক লাইনে একটা         (নতুন কাজ যোগ করো)
   3) ASK       : WhatsApp বার্তার শেষের প্রশ্ন
   4) HOME      : হোমের বিষয়ের লাইন
   5) SERVICES  : সার্ভিসের লেখা, চেঞ্জের তালিকা, WhatsApp বার্তা
   6) ENGINE    : নিচের অংশে সাধারণত হাত দিতে হয় না
   ===================================================== */

/* ---------- 1) CONFIG ---------- */
const CONFIG = {
  whatsapp: "8801611895004",          // দেশের কোড সহ, + ছাড়া
  socials: [
    { label: "Facebook",         icon: "📘", url: "https://www.facebook.com/share/1A2CNi5EJk/" },
    { label: "Instagram",        icon: "📷", url: "https://www.instagram.com/mdtishanulislam" },
    { label: "X (Twitter)",      icon: "𝕏",  url: "https://x.com/tisanul_islam" },
    { label: "TikTok",           icon: "🎵", url: "https://www.tiktok.com/@tisanul_islam" },
    { label: "Discord সার্ভার",  icon: "👥", url: "https://discord.gg/TVtwz9q2t" },
    { label: "Discord প্রোফাইল", icon: "🎮", url: "https://discord.com/users/1411041985145471131" }
  ]
};

/* ---------- 2) WORKS ----------
   নতুন ওয়েবসাইট বানালে নিচে একটা লাইন যোগ করো।
   আগের লাইনের শেষে কমা দিতে ভুলবে না। */
const WORKS = [
  {
    title: "Imran Rafi · Profile",
    desc: { bn: "একটা পার্সোনাল প্রোফাইল ওয়েবসাইট", en: "A personal profile website" },
    url: "https://tisanulislam.github.io/imran_rafi/"
  },
  {
    title: "Lamiya · Profile",
    desc: { bn: "লামিয়ার পার্সোনাল ওয়েবসাইট", en: "Lamiya's personal website" },
    url: "https://lamiya-8op.pages.dev/"
  }
  // { title: "নতুন ওয়েবসাইট", desc: { bn: "ছোট বর্ণনা", en: "Short description" }, url: "https://..." },
];

/* ---------- 3) ASK ---------- */
const ASK = {
  bn: "এর দাম, কাস্টমাইজেশন আর পেমেন্ট কেমন হবে, জানতে চাই।",
  en: "Please share the price, customization options and payment details."
};

/* ---------- 4) HOME ----------
   হোমের বিষয়ের লাইন, কমা দিয়ে। বদলাতে এখানে লেখো। */
const HOME_LINE = {
  bn: "এখানে বিভিন্ন ধরনের ওয়েবসাইট বানানো যায়: নিজের প্রোফাইল, অ্যানিভার্সারি, বার্থডে সারপ্রাইজ, ব্যবসা ও অর্ডার, ইভেন্ট।",
  en: "You can build many kinds of websites here: your own profile, anniversary, birthday surprise, business and orders, events."
};

/* ---------- 5) SERVICES ----------
   প্রতিটা সার্ভিসে:
   - title   : শিরোনাম
   - intro   : মূল লেখা (\n দিয়ে লাইন ভাঙা যায়)
   - changes : যা যা চেঞ্জ করা যায় (বাটনে ক্লিক করলে খোলে)
   - msg     : WhatsApp বার্তার শুরু (ক্লিকের পরে বাক্সে বসে) */
const SERVICES = {
  web: {
    bn: {
      title: "🌐 যে কোনো ওয়েবসাইট",
      intro:
        "যে কোনো ধরনের ওয়েবসাইট তুমি এখানে বানাতে পারবে 🌐\n" +
        "তোমার যেমন আইডিয়া, ঠিক তেমনভাবে সাজানো হবে।\n" +
        "নিজের পেজ, বন্ধুর জন্য সারপ্রাইজ, লাভ বা সরি লেটার, ব্যবসা, সবই হতে পারে।\n" +
        "তুমি শুধু বলো কী চাও, বাকিটা আমি বানিয়ে দেব।",
      changes: ["🎨 রং ও থিম", "🖼️ ছবি ও গ্যালারি", "🎵 গান ও ভিডিও", "✍️ লেখা ও ভাষা", "⏳ কাউন্টডাউন ও অ্যানিমেশন", "🔒 লক ও পাসওয়ার্ড", "🔗 বাটন ও লিংক"],
      msg: "হ্যালো! 👋 আমি Create Hub-এ একটা ওয়েবসাইট বানাতে চাই। কোন কোন ধরনের ওয়েবসাইট বানানো যায়, আর কী কী চেঞ্জ করা যায়, সেটা একটু বিস্তারিত বলবে?"
    },
    en: {
      title: "🌐 Any website",
      intro:
        "You can build any kind of website here 🌐\n" +
        "It will be designed exactly the way you imagine.\n" +
        "A personal page, a surprise for a friend, a love or sorry letter, or a business, all possible.\n" +
        "Just tell me what you want, and I will build it.",
      changes: ["🎨 Colours & theme", "🖼️ Photos & gallery", "🎵 Music & video", "✍️ Text & language", "⏳ Countdown & animation", "🔒 Lock & password", "🔗 Buttons & links"],
      msg: "Hello! 👋 I want to build a website from Create Hub. Could you tell me which kinds of websites you can build, and what I can change?"
    }
  },

  profile: {
    bn: {
      title: "🪪 নিজের প্রোফাইল",
      intro:
        "এটা তোমার নিজের ব্যক্তিগত ওয়েবসাইট 🪪\n" +
        "তুমি কে, কী করো, সব এক পাতায় সাজানো যায়।\n" +
        "নাম, ছবি, সোশ্যাল লিংক, গান আর নিজের রং, সবই তোমার পছন্দে।\n" +
        "নিচের বাটনে ক্লিক করে দেখো কী কী চেঞ্জ করা যায়।",
      changes: ["👤 নাম ও ট্যাগলাইন", "📝 নিজের পরিচয় ও বায়ো", "🖼️ প্রোফাইল ছবি ও কভার", "🔗 সব সোশ্যাল এক লিংকে", "🎵 গান ও ভিডিও", "📄 বায়োডাটা ও অর্জন", "🎨 রং ও থিম"],
      msg: "হ্যালো! 👋 আমি Create Hub থেকে আমার নিজের পার্সোনাল প্রোফাইল ওয়েবসাইট বানাতে চাই। নাম, ছবি, সোশ্যাল লিংক আর পছন্দের থিম দিয়ে সাজাতে চাই।"
    },
    en: {
      title: "🪪 Your profile",
      intro:
        "This is your own personal website 🪪\n" +
        "Show who you are and what you do, all on one page.\n" +
        "Your name, photo, social links, music and colours, all as you like.\n" +
        "Tap the button below to see what you can change.",
      changes: ["👤 Name & tagline", "📝 Intro & bio", "🖼️ Profile photo & cover", "🔗 All socials in one link", "🎵 Music & video", "📄 Biodata & achievements", "🎨 Colours & theme"],
      msg: "Hello! 👋 I want my own personal profile website from Create Hub. I want to set it up with my name, photo, social links and a theme I like."
    }
  },

  birthday: {
    bn: {
      title: "🎂 বার্থডে সারপ্রাইজ",
      intro:
        "বন্ধুর জন্মদিনের জন্য একটা বিশেষ ওয়েবসাইট 🎂\n" +
        "পেজ খুললে কাউন্টডাউন চলবে, জন্মদিনের দিন নিজে থেকে সারপ্রাইজ খুলবে।\n" +
        "ভিতরে থাকবে ছবি, ভিডিও মেসেজ, শুভেচ্ছার লেখা আর একটা গান।\n" +
        "চাইলে পাসওয়ার্ড দিয়ে লক রাখা যায়, তাই শুধু যাকে দেবে সে-ই দেখবে।\n" +
        "নিচের বাটনে ক্লিক করে দেখো কী কী চেঞ্জ করা যায়।",
      changes: ["⏳ কাউন্টডাউনের সময় ও লেখা", "🖼️ ছবি ও গ্যালারি", "🎬 ভিডিও মেসেজ", "✍️ শুভেচ্ছার লেখা", "🎵 গান", "🔒 লক ও পাসওয়ার্ড", "🎈 বেলুন বা কনফেটি অ্যানিমেশন", "🎨 রং ও থিম"],
      msg: "হ্যালো! 🎂 আমি Create Hub থেকে একটা বার্থডে সারপ্রাইজ ওয়েবসাইট বানাতে চাই। কাউন্টডাউন, ছবি, ভিডিও আর শুভেচ্ছা বার্তা থাকবে।"
    },
    en: {
      title: "🎂 Birthday surprise",
      intro:
        "A special website for a friend's birthday 🎂\n" +
        "When the page opens, a countdown runs, and the surprise opens by itself on the day.\n" +
        "Inside you can have photos, a video message, a birthday wish and a song.\n" +
        "You can keep it locked with a password, so only the person you choose can see it.\n" +
        "Tap the button below to see what you can change.",
      changes: ["⏳ Countdown time & text", "🖼️ Photos & gallery", "🎬 Video message", "✍️ Birthday wish text", "🎵 Song", "🔒 Lock & password", "🎈 Balloon or confetti animation", "🎨 Colours & theme"],
      msg: "Hello! 🎂 I want a birthday surprise website from Create Hub, with a countdown, photos, a video and a special message."
    }
  },

  letter: {
    bn: {
      title: "💌 সরি, লাভ বা অ্যানিভার্সারি",
      intro:
        "মুখে বলা কঠিন কথা? এখানে সেগুলো একটা সুন্দর পেজে লিখে দিতে পারবে 💌\n" +
        "সরি লেটার হলে ভুল মেনে নিয়ে মন থেকে ক্ষমা চাওয়া যায়।\n" +
        "লাভ লেটার হলে ভালোবাসার কথা লাইনে লাইনে ফুটে উঠবে।\n" +
        "অ্যানিভার্সারি হলে একসাথে কাটানো দিনগুলোর স্মৃতি সাজানো যাবে।\n" +
        "নিচের বাটনে ক্লিক করে দেখো কী কী চেঞ্জ করা যায়।",
      changes: ["✍️ চিঠির লেখা", "📸 ছবি ও স্মৃতির গ্যালারি", "🎵 গান বা ভিডিও", "❤️ হার্ট ও ফুলের অ্যানিমেশন", "📅 অ্যানিভার্সারির কাউন্টডাউন", "🔒 লক ও পাসওয়ার্ড", "🎨 রং ও থিম"],
      msg: "হ্যালো! 💌 আমি Create Hub থেকে একটা সরি, লাভ বা অ্যানিভার্সারি ওয়েবসাইট বানাতে চাই। মনের কথা সুন্দর একটা পেজে লিখে দিতে চাই।"
    },
    en: {
      title: "💌 Sorry, love or anniversary",
      intro:
        "Hard words to say out loud? Write them on a beautiful page 💌\n" +
        "For a sorry letter, own the mistake and say sorry from the heart.\n" +
        "For a love letter, your words appear line by line.\n" +
        "For an anniversary, arrange the memories of the days you spent together.\n" +
        "Tap the button below to see what you can change.",
      changes: ["✍️ Letter text", "📸 Photos & memory gallery", "🎵 Song or video", "❤️ Heart & flower animations", "📅 Anniversary countdown", "🔒 Lock & password", "🎨 Colours & theme"],
      msg: "Hello! 💌 I want a sorry, love or anniversary website from Create Hub to share my heartfelt words."
    }
  }
};

/* ---------- 6) ENGINE ---------- */

const UI = {
  bn: {
    visit: "দেখো →",
    svcWa: "এখনই WhatsApp-এ বলো",
    changesOpen: "✏️ কী কী চেঞ্জ করা যাবে (ক্লিক করো)",
    wa: "WhatsApp-এ মেসেজ দাও"
  },
  en: {
    visit: "View →",
    svcWa: "Tell me on WhatsApp now",
    changesOpen: "✏️ What you can change (tap)",
    wa: "Message on WhatsApp"
  }
};

const THEMES = ["mix", "sky"];     // প্রথমটা ডিফল্ট
const SERVICE_KEYS = ["web", "profile", "birthday", "letter"];
const VIEWS = ["home", "works", "contact"];

let LANG = "bn";
let THEME_INDEX = 0;
let typingToken = 0;

const $ = id => document.getElementById(id);
const waLink = msg => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;

/* বার্তা = সার্ভিসের শুরুর লেখা + শেষের প্রশ্ন */
function fullMessage(key) {
  return SERVICES[key][LANG].msg + " " + ASK[LANG];
}

/* ---- টাইপিং ---- */
function typeText(el, text, token, speed) {
  return new Promise(resolve => {
    const chars = [...text];
    let i = 0;
    const step = () => {
      if (token !== typingToken) return resolve();
      el.textContent = chars.slice(0, i).join("");
      i++;
      if (i <= chars.length) setTimeout(step, speed);
      else { el.classList.add("done"); resolve(); }
    };
    step();
  });
}

/* ---- হোম: বিষয়ের লাইন টাইপ হয় ---- */
async function startHomeTyping() {
  const token = ++typingToken;
  const el = $("whatLine");
  if (!el) return;
  el.classList.remove("done");
  el.textContent = "";
  await typeText(el, HOME_LINE[LANG], token, 18);
}

/* ---- সার্ভিস পেজ ---- */
function renderService(key) {
  const s = SERVICES[key][LANG];
  const u = UI[LANG];

  $("svTitle").textContent = s.title;
  $("svIntro").textContent = s.intro;

  // চেঞ্জের তালিকা: বাটনে ক্লিক করলে খোলে, ঢোকার সময় বন্ধ থাকে
  const btn = $("changesBtn");
  btn.textContent = u.changesOpen;
  btn.setAttribute("aria-expanded", "false");
  $("changesPanel").hidden = true;
  $("changesList").innerHTML = s.changes.map(c => `<li>${c}</li>`).join("");

  // WhatsApp বাটন: বার্তা শুধু ক্লিকের পরে বাক্সে বসে
  $("svWaText").textContent = u.svcWa;
  $("svWa").href = waLink(fullMessage(key));
}

$("changesBtn").addEventListener("click", () => {
  const panel = $("changesPanel");
  const open = panel.hidden;
  panel.hidden = !open;
  $("changesBtn").setAttribute("aria-expanded", String(open));
});

/* ---- আমি যা বানিয়েছি ---- */
function renderWorks() {
  const u = UI[LANG];
  $("workList").innerHTML = WORKS.length === 0
    ? `<p class="sub">—</p>`
    : WORKS.map((w, i) => `
      <div class="work">
        <div class="n">${i + 1}</div>
        <div class="info"><b>${w.title}</b><span>${LANG === "en" ? w.desc.en : w.desc.bn}</span></div>
        <a class="open" href="${w.url}" target="_blank" rel="noopener">${u.visit}</a>
      </div>`).join("");
}

/* ---- সোশ্যাল ও WhatsApp বাটন ---- */
function renderSocials() {
  $("socials").innerHTML = CONFIG.socials.map(s =>
    `<a class="soc" href="${s.url}" target="_blank" rel="noopener"><span class="si">${s.icon}</span>${s.label}</a>`
  ).join("");
}

function setLinks() {
  const generic = LANG === "en"
    ? "Hello! I want to talk about a website from Create Hub."
    : "হ্যালো! আমি Create Hub থেকে একটা ওয়েবসাইট নিয়ে কথা বলতে চাই।";
  $("waHome").href = waLink(generic);
  $("waMain").href = waLink(generic);
}

/* ---- ভাষা ---- */
function applyLanguage() {
  document.documentElement.lang = LANG;
  document.title = "Create Hub";
  document.querySelectorAll("[data-bn]").forEach(el => {
    el.textContent = LANG === "en" ? (el.dataset.en || el.dataset.bn) : el.dataset.bn;
  });
  $("langBtn").textContent = LANG === "en" ? "বাংলা" : "English";
  renderWorks();
  renderSocials();
  setLinks();
  const key = currentService();
  if (key) renderService(key);
}

/* ---- থিম ---- */
function applyTheme() {
  document.documentElement.setAttribute("data-theme", THEMES[THEME_INDEX]);
  $("themeBtn").title = THEMES[THEME_INDEX] === "mix"
    ? (LANG === "en" ? "Switch to Sky Blue" : "স্কাই ব্লু থিম")
    : (LANG === "en" ? "Switch to Pink Sky" : "পিঙ্ক স্কাই থিম");
}

/* ---- রাউটিং ----
   সার্ভিস বাটনে ক্লিক করলে সরাসরি ওই সার্ভিসের পেজ খোলে।
   ব্রাউজারের ফেরত বাটনেও (popstate) ঠিক কাজ করে। */
function currentService() {
  const h = location.hash.slice(1);
  return SERVICE_KEYS.includes(h) ? h : null;
}

function showView(view, key) {
  if (view === "svc" && key) renderService(key);
  document.querySelectorAll(".view").forEach(v => v.classList.toggle("active", v.id === view));
  if (view === "home") startHomeTyping();
  window.scrollTo({ top: 0, behavior: "auto" });
}

function route() {
  const h = location.hash.slice(1);
  if (SERVICE_KEYS.includes(h)) showView("svc", h);
  else showView(VIEWS.includes(h) ? h : "home");
}
window.addEventListener("hashchange", route);
window.addEventListener("popstate", route);

document.querySelectorAll(".svc-btn").forEach(a => {
  a.addEventListener("click", e => {
    e.preventDefault();
    const key = a.getAttribute("href").slice(1);
    history.pushState(null, "", "#" + key);
    showView("svc", key);
  });
});

document.querySelectorAll("[data-go]").forEach(b => {
  b.addEventListener("click", () => { location.hash = b.dataset.go; });
});

/* ---- কন্ট্রোল ---- */
$("langBtn").addEventListener("click", () => {
  LANG = LANG === "bn" ? "en" : "bn";
  applyLanguage();
  applyTheme();
  const home = $("home");
  if (home && home.classList.contains("active")) startHomeTyping();
});

$("themeBtn").addEventListener("click", () => {
  THEME_INDEX = (THEME_INDEX + 1) % THEMES.length;
  applyTheme();
});

/* ---- স্ক্রলে সার্ভিস বাটন ভেসে ওঠা (ফলব্যাকসহ, যাতে বাটন কখনো লুকানো না থাকে) ---- */
const revealIO = ("IntersectionObserver" in window)
  ? new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        revealIO.unobserve(e.target);
      });
    }, { threshold: 0.1 })
  : null;
document.querySelectorAll(".svc-btn").forEach((b, i) => {
  b.style.transitionDelay = (i * 0.1) + "s";
  if (revealIO) revealIO.observe(b);
});
setTimeout(() => {
  document.querySelectorAll(".svc-btn").forEach(b => b.classList.add("in"));
}, 2500);

/* ---- শুরু ---- */
applyTheme();
applyLanguage();
route();

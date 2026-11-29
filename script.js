/* =====================================================
   CREATE HUB · script.js
   ---------------------------------------------------
   1) CONFIG      : WhatsApp, ইমেইল, সোশ্যাল লিংক      (এখানে বদলাও)
   2) WORKS       : যা যা বানিয়েছ, এক লাইনে একটা      (নতুন কাজ যোগ করো)
   3) TOPICS      : ওয়েবসাইট দিয়ে কী করা যায়        (বিষয় ও পয়েন্ট)
   4) SERVICES    : সার্ভিসের বিস্তারিত                  (বাংলা ও English)
   5) ENGINE      : নিচের অংশে সাধারণত হাত দিতে হয় না
   ===================================================== */

/* ---------- 1) CONFIG ---------- */
const CONFIG = {
  whatsapp: "8801611895004", // দেশের কোড সহ, + ছাড়া
  email: "tisanulislam5004@gmail.com",

  // মেইন প্রোফাইল: যে কোনো লিংক বদলাতে বা নতুন যোগ করতে এখানে লেখো
  socials: [
    {
      label: "Facebook",
      icon: "📘",
      url: "https://www.facebook.com/share/1A2CNi5EJk/",
    },
    {
      label: "Instagram",
      icon: "📷",
      url: "https://www.instagram.com/mdtishanulislam",
    },
    { label: "X (Twitter)", icon: "𝕏", url: "https://x.com/tisanul_islam" },
    {
      label: "TikTok",
      icon: "🎵",
      url: "https://www.tiktok.com/@tisanul_islam",
    },
    {
      label: "Discord সার্ভার",
      icon: "👥",
      url: "https://discord.gg/TVtwz9q2t",
    },
    {
      label: "Discord প্রোফাইল",
      icon: "🎮",
      url: "https://discord.com/users/1411041985145471131",
    },
  ],
};

/* ---------- 2) WORKS ----------
   নতুন ওয়েবসাইট বানালে নিচে একটা লাইন যোগ করো।
   শেষে কমা দিতে ভুলবে না। */
const WORKS = [
  {
    title: "Imran Rafi · Profile",
    desc: {
      bn: "একটা পার্সোনাল প্রোফাইল ওয়েবসাইট",
      en: "A personal profile website",
    },
    url: "https://tisanulislam.github.io/imran_rafi/",
  },
  {
    title: "Lamiya · Profile",
    desc: {
      bn: "লামিয়ার পার্সোনাল ওয়েবসাইট",
      en: "Lamiya's personal website",
    },
    url: "https://lamiya-8op.pages.dev/",
  },
  // { title: "নতুন ওয়েবসাইট", desc: { bn: "ছোট বর্ণনা", en: "Short description" }, url: "https://..." },
];

/* হোয়াটসঅ্যাপ বার্তার শেষে যোগ হবে (সাইটের ভাষা অনুযায়ী) */
const ASK = {
  bn: "আমি এটা বানাতে চাই। এর বিস্তারিত, কাস্টমাইজেশন আর পেমেন্ট কেমন হবে, জানতে চাই।",
  en: "I want to build this. Please share the details, customization options and how payment works.",
};

/* ---------- 3) TOPICS (ওয়েবসাইট দিয়ে কী করা যায়) ---------- */
const TOPICS = {
  bn: [
    {
      name: "👤 ব্যক্তিগত",
      title: "নিজের জন্য ওয়েবসাইট",
      pts: [
        "🪪 নিজের প্রোফাইল বানাও",
        "🔗 সব সোশ্যাল এক লিংকে",
        "🖼️ ছবি আর গ্যালারি সাজাও",
        "🎵 নিজের গান বা ভিডিও দাও",
        "✍️ নিজের গল্প বা বায়ো লেখো",
      ],
    },
    {
      name: "💘 লাভ লেটার",
      title: "প্রেমিক বা প্রেমিকার জন্য চিঠি",
      pts: [
        "💌 মনের কথা লাইনে লাইনে ফুটবে",
        "📸 একসাথে তোলা ছবির গ্যালারি",
        "🎶 তোমাদের গান ব্যাকগ্রাউন্ডে",
        "❤️ হার্ট আর ফুলের অ্যানিমেশন",
        "🔒 শুধু সে-ই খুলবে, পাসওয়ার্ড দিয়ে",
      ],
    },
    {
      name: "🙏 সরি লেটার",
      title: "মন থেকে ক্ষমা চাওয়া",
      pts: [
        "🥺 ভুল মেনে নিয়ে সরি বলো",
        "✍️ ছোট বা লম্বা, যেভাবে চাও লেখো",
        "📸 ভালো সময়ের ছবি দাও",
        "🎵 মন ভালো করার গান যোগ করো",
      ],
    },
    {
      name: "💍 অ্যানিভার্সারি",
      title: "বার্ষিকী বা স্পেশাল দিন",
      pts: [
        "📅 কতদিন একসাথে, সেই হিসাব",
        "🕰️ স্মৃতির টাইমলাইন",
        "⏳ পরের বার্ষিকীর কাউন্টডাউন",
        "💐 বিশেষ বার্তা আর সারপ্রাইজ",
      ],
    },
    {
      name: "🏢 ব্যবসা",
      title: "ব্যবসার ওয়েবসাইট",
      pts: [
        "🛍️ প্রোডাক্ট আর দাম দেখাও",
        "📲 WhatsApp-এ সরাসরি অর্ডার",
        "⭐ কাস্টমারের রিভিউ",
        "📍 দোকানের ঠিকানা ও সময়",
      ],
    },
    {
      name: "🎉 ইভেন্ট",
      title: "অনুষ্ঠানের ওয়েবসাইট",
      pts: [
        "💍 বিয়ে বা পার্টির নিমন্ত্রণ",
        "⏳ কাউন্টডাউন টাইমার",
        "📍 জায়গা আর সময়",
        "✅ কে আসছে তার তালিকা",
      ],
    },
    {
      name: "🎓 পোর্টফোলিও",
      title: "নিজের কাজ দেখাও",
      pts: [
        "🧑‍💻 কাজের নমুনা দেখাও",
        "🏆 সার্টিফিকেট আর অর্জন",
        "📝 প্রজেক্টের বিস্তারিত",
        "📩 সহজে যোগাযোগের বাটন",
      ],
    },
    {
      name: "🎨 সৃজনশীল",
      title: "শিল্পী ও ক্রিয়েটর",
      pts: [
        "🎨 আঁকা বা ডিজাইনের গ্যালারি",
        "📖 গল্প, কবিতা বা লেখা",
        "🎬 ভিডিও আর অডিও",
        "🛒 আর্টওয়ার্ক বিক্রি",
      ],
    },
  ],
  en: [
    {
      name: "👤 Personal",
      title: "A website for you",
      pts: [
        "🪪 Create your own profile",
        "🔗 All socials in one link",
        "🖼️ Arrange photos and a gallery",
        "🎵 Add your music or videos",
        "✍️ Write your story or bio",
      ],
    },
    {
      name: "💘 Love letter",
      title: "A letter for your partner",
      pts: [
        "💌 Your words appear line by line",
        "📸 Photos you took together",
        "🎶 Your song in the background",
        "❤️ Hearts and flower animations",
        "🔒 Only they open it, with a password",
      ],
    },
    {
      name: "🙏 Sorry note",
      title: "Say sorry from the heart",
      pts: [
        "🥺 Own the mistake and say sorry",
        "✍️ Keep it short or write it long",
        "📸 Add photos from happy times",
        "🎵 A song to lift the mood",
      ],
    },
    {
      name: "💍 Anniversary",
      title: "A special day",
      pts: [
        "📅 How long you have been together",
        "🕰️ A memory timeline",
        "⏳ Countdown to the next one",
        "💐 Special message and surprise",
      ],
    },
    {
      name: "🏢 Business",
      title: "A business website",
      pts: [
        "🛍️ Show products and prices",
        "📲 Direct orders on WhatsApp",
        "⭐ Customer reviews",
        "📍 Address and opening hours",
      ],
    },
    {
      name: "🎉 Event",
      title: "An event website",
      pts: [
        "💍 Wedding or party invitation",
        "⏳ Countdown timer",
        "📍 Venue and time",
        "✅ Guest list",
      ],
    },
    {
      name: "🎓 Portfolio",
      title: "Show your work",
      pts: [
        "🧑‍💻 Show work samples",
        "🏆 Certificates and achievements",
        "📝 Project details",
        "📩 Easy contact button",
      ],
    },
    {
      name: "🎨 Creative",
      title: "Artists and creators",
      pts: [
        "🎨 Gallery of art or design",
        "📖 Stories, poems or writing",
        "🎬 Videos and audio",
        "🛒 Sell your artwork",
      ],
    },
  ],
};

/* ---------- 4) SERVICES (সার্ভিসের বিস্তারিত) ----------
   প্রতিটা সার্ভিসে: title, intro, sections (প্রতিটা ট্যাপ করে খোলে), msg (WhatsApp বার্তা) */
const SERVICES = {
  web: {
    bn: {
      card: "🌐 যে কোনো ওয়েবসাইট",
      title: "🌐 যে কোনো ওয়েবসাইট",
      intro:
        "তোমার মাথায় যেমন আইডিয়া, ঠিক তেমন ওয়েবসাইট। শুধু আইডিয়া দাও, বাকিটা আমার।",
      sections: [
        {
          h: "🧠 আইডিয়া কীভাবে দেবে?",
          pts: [
            "একটা লাইনে বলো কী বানাতে চাও",
            "কার জন্য: নিজের, বন্ধুর, নাকি ব্যবসার?",
            "পছন্দের রং বা স্টাইল থাকলে বলো",
            "ছবি, ভিডিও বা গান থাকলে পাঠিয়ে দাও",
          ],
        },
        {
          h: "🎨 Theme & Look",
          pts: [
            "Pink Sky, Blue Sky: দুটো থিম, এক ক্লিকে বদল",
            "Fonts, buttons and smooth animations",
            "ফোন আর ল্যাপটপ, দুটোতেই সুন্দর",
            "বাংলা বা English, তোমার পছন্দ",
          ],
        },
        {
          h: "📦 কী কী থাকতে পারে?",
          pts: [
            "পেজ, বাটন, লিংক",
            "ছবি, গ্যালারি, ভিডিও",
            "কাউন্টডাউন, লক, পাসওয়ার্ড",
            "WhatsApp বাটন বা অর্ডার ফর্ম",
          ],
        },
        {
          h: "🔁 পরে বদলানো যাবে?",
          pts: [
            "লেখা, ছবি বা রং পরেও বদলানো যাবে",
            "নতুন পেজ বা নতুন অংশ যোগ করা যাবে",
            "লিংক পেয়ে সবার সাথে শেয়ার করতে পারবে",
          ],
        },
      ],
      msg: "হ্যালো, আমি Create Hub থেকে একটা যে কোনো ওয়েবসাইট বানাতে চাই।",
    },
    en: {
      card: "🌐 Any website",
      title: "🌐 Any website",
      intro:
        "Whatever you imagine, we can build it. Just share your idea, and we handle the rest.",
      sections: [
        {
          h: "🧠 How to share your idea?",
          pts: [
            "Tell me in one line what you want",
            "Who is it for: you, a friend or a business?",
            "Share a colour or style you like",
            "Send photos, videos or music if you have them",
          ],
        },
        {
          h: "🎨 Theme & Look",
          pts: [
            "Pink Sky or Blue Sky: switch with one tap",
            "Fonts, buttons and smooth animations",
            "Looks great on phone and laptop",
            "Bangla or English, your choice",
          ],
        },
        {
          h: "📦 What can be included?",
          pts: [
            "Pages, buttons and links",
            "Photos, gallery and videos",
            "Countdown, lock and password",
            "WhatsApp button or an order form",
          ],
        },
        {
          h: "🔁 Can it be changed later?",
          pts: [
            "Text, photos and colours can be changed later",
            "New pages or sections can be added",
            "Share the link with everyone once it is ready",
          ],
        },
      ],
      msg: "Hello, I want to get a website from Create Hub.",
    },
  },

  profile: {
    bn: {
      card: "🪪 নিজের প্রোফাইল",
      title: "🪪 নিজের প্রোফাইল",
      intro: "তোমার নিজের একটা পেজ। তুমি কে, কী করো, সব এক লিংকে।",
      sections: [
        {
          h: "👤 নাম ও পরিচয়",
          pts: [
            "নাম আর ছোট ট্যাগলাইন (যেমন: Designer · Student)",
            "নিজের কথা দুই লাইনে",
            "এখন কী করছো: পড়াশোনা বা কাজ",
          ],
        },
        {
          h: "🖼️ ছবি ও কভার",
          pts: [
            "গোল ফ্রেমে প্রোফাইল ছবি",
            "উপরে কভার ছবি",
            "গ্যালারিতে নিজের ছবি",
          ],
        },
        {
          h: "🔗 সোশ্যাল লিংক",
          pts: [
            "Facebook, Instagram, TikTok, X, Discord, WhatsApp",
            "প্রতিটা বাটনে ক্লিক করলে সরাসরি খুলবে",
            "নতুন সোশ্যাল যোগ বা পুরনো বদল",
          ],
        },
        {
          h: "🎵 গান ও ভিডিও",
          pts: [
            "ব্যাকগ্রাউন্ডে ছোট গান",
            "নিজের ভিডিও বা YouTube লিংক",
            "রং, থিম আর অ্যানিমেশন নিজের পছন্দে",
          ],
        },
        {
          h: "📄 বায়োডাটা",
          pts: ["পড়াশোনা ও স্কিল", "অর্জন আর সার্টিফিকেট", "যোগাযোগের তথ্য"],
        },
      ],
      msg: "হ্যালো, আমি Create Hub থেকে আমার নিজের প্রোফাইল ওয়েবসাইট বানাতে চাই।",
    },
    en: {
      card: "🪪 Your profile",
      title: "🪪 Your profile",
      intro:
        "A page that is all about you. Who you are and what you do, in one link.",
      sections: [
        {
          h: "👤 Name and intro",
          pts: [
            "Your name and a short tagline (e.g. Designer · Student)",
            "Your story in two lines",
            "What you are doing now: study or work",
          ],
        },
        {
          h: "🖼️ Photo and cover",
          pts: [
            "Your profile picture in a round frame",
            "A cover photo at the top",
            "Your own photos in a gallery",
          ],
        },
        {
          h: "🔗 Social links",
          pts: [
            "Facebook, Instagram, TikTok, X, Discord, WhatsApp",
            "Each button opens that account directly",
            "Add new socials or update old ones",
          ],
        },
        {
          h: "🎵 Music and videos",
          pts: [
            "A short song in the background",
            "Your own video or YouTube link",
            "Colours, theme and animations as you like",
          ],
        },
        {
          h: "📄 Biodata",
          pts: [
            "Education and skills",
            "Achievements and certificates",
            "Contact details",
          ],
        },
      ],
      msg: "Hello, I want my own personal profile website from Create Hub.",
    },
  },

  birthday: {
    bn: {
      card: "🎂 বার্থডে সারপ্রাইজ",
      title: "🎂 বার্থডে সারপ্রাইজ",
      intro: "বন্ধুর জন্মদিনে এমন সারপ্রাইজ, যেটা খুললেই সবাই 'উফ!' বলবে।",
      sections: [
        {
          h: "🎁 বার্থডেতে কী দেওয়া যায়?",
          pts: [
            "একটা সারপ্রাইজ পেজ",
            "বিশেষ শুভেচ্ছা বার্তা",
            "ছবি বা ভিডিও মেসেজ",
            "বন্ধুদের ছোট লেখা বা ভয়েস",
          ],
        },
        {
          h: "⏳ কাউন্টডাউন",
          pts: [
            "দিন-ঘণ্টা-মিনিট-সেকেন্ড",
            "শেষ হলে নিজে থেকে খুলবে",
            "বেলুন আর কনফেটির উৎসব",
          ],
        },
        {
          h: "🔒 লক ও পাসওয়ার্ড",
          pts: ["পাসওয়ার্ড দিয়ে আগে খোলা যাবে", "শুধু যাকে দেবে, সেই দেখবে"],
        },
        {
          h: "📸 স্মৃতি",
          pts: [
            "একসাথে তোলা ছবির গ্যালারি",
            "ছোট স্মৃতির লেখা",
            "একটা গান যোগ করা",
          ],
        },
      ],
      msg: "হ্যালো, আমি Create Hub থেকে একটা বার্থডে সারপ্রাইজ ওয়েবসাইট বানাতে চাই।",
    },
    en: {
      card: "🎂 Birthday surprise",
      title: "🎂 Birthday surprise",
      intro:
        "A surprise for a friend's birthday that makes everyone say 'wow!'",
      sections: [
        {
          h: "🎁 What can you give?",
          pts: [
            "A surprise page",
            "A special birthday message",
            "A photo or video message",
            "Short notes or voice from friends",
          ],
        },
        {
          h: "⏳ Countdown",
          pts: [
            "Days, hours, minutes and seconds",
            "Opens by itself when the countdown ends",
            "Balloons and confetti celebration",
          ],
        },
        {
          h: "🔒 Lock and password",
          pts: [
            "Open early with a password",
            "Only the person you share with can see it",
          ],
        },
        {
          h: "📸 Memories",
          pts: [
            "A gallery of photos together",
            "Short memory notes",
            "Add a song",
          ],
        },
      ],
      msg: "Hello, I want a birthday surprise website from Create Hub.",
    },
  },

  letter: {
    bn: {
      card: "💌 সরি, লাভ বা অ্যানিভার্সারি",
      title: "💌 সরি, লাভ বা অ্যানিভার্সারি",
      intro: "মুখে বলা কঠিন কথা? সুন্দর একটা পেজে লিখে দাও।",
      sections: [
        {
          h: "💌 সরি লেটার",
          pts: [
            "ভুল স্বীকার করে মন থেকে ক্ষমা",
            "লাইনে লাইনে লেখা ফুটে উঠবে",
            "ছবি ও স্মৃতি যোগ",
          ],
        },
        {
          h: "❤️ লাভ লেটার",
          pts: [
            "ভালোবাসার কথা, ধাপে ধাপে",
            "গান বা ভিডিও",
            "হার্ট আর ফুলের অ্যানিমেশন",
          ],
        },
        {
          h: "💍 অ্যানিভার্সারি",
          pts: [
            "বিয়ে বা সম্পর্কের বার্ষিকী",
            "কতদিন একসাথে, সেই হিসাব",
            "স্মৃতির টাইমলাইন",
          ],
        },
        {
          h: "🔐 গোপনীয়তা",
          pts: ["পাসওয়ার্ড লক", "শুধু যাকে পাঠাবে, সেই দেখবে"],
        },
      ],
      msg: "হ্যালো, আমি Create Hub থেকে একটা সরি, লাভ বা অ্যানিভার্সারি ওয়েবসাইট বানাতে চাই।",
    },
    en: {
      card: "💌 Sorry, love or anniversary",
      title: "💌 Sorry, love or anniversary",
      intro: "Hard words to say out loud? Write them on a beautiful page.",
      sections: [
        {
          h: "💌 Sorry letter",
          pts: [
            "Admit the mistake and say sorry from the heart",
            "Words appear line by line",
            "Add photos and memories",
          ],
        },
        {
          h: "❤️ Love letter",
          pts: [
            "Love words, step by step",
            "A song or video",
            "Heart and flower animations",
          ],
        },
        {
          h: "💍 Anniversary",
          pts: [
            "Wedding or relationship anniversary",
            "How long you have been together",
            "A memory timeline",
          ],
        },
        {
          h: "🔐 Privacy",
          pts: ["Password lock", "Only the person you send it to can see it"],
        },
      ],
      msg: "Hello, I want a sorry, love or anniversary website from Create Hub.",
    },
  },
};

/* ---------- 5) ENGINE ---------- */

const UI = {
  bn: {
    visit: "দেখো →",
    hintTap: "👇 বিস্তারিত জানতে যেকোনো বিষয়ে ট্যাপ করো",
    svcWa: "এখনই WhatsApp-এ বলো",
  },
  en: {
    visit: "View →",
    hintTap: "👇 Tap any topic to see the details",
    svcWa: "Tell me on WhatsApp now",
  },
};

const THEMES = ["mix", "sky"]; // প্রথমটা ডিফল্ট
let LANG = "bn";
let THEME_INDEX = 0;
let TOPIC = 0;
let typingToken = 0;

const $ = (id) => document.getElementById(id);
const waLink = (msg) =>
  `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
const SERVICE_KEYS = ["web", "profile", "birthday", "letter"];
const VIEWS = ["home", "works", "contact"];

/* ---- টাইপিং (টপিক প্যানেল) ---- */
function typeText(el, html, token, speed) {
  if (html.includes("<")) {
    el.innerHTML = html;
    el.classList.add("done");
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    let i = 0;
    const chars = [...html];
    const step = () => {
      if (token !== typingToken) return resolve();
      el.textContent = chars.slice(0, i).join("");
      i++;
      if (i <= chars.length) setTimeout(step, speed);
      else {
        el.classList.add("done");
        resolve();
      }
    };
    step();
  });
}

async function renderTopics() {
  const token = ++typingToken;
  const list = TOPICS[LANG];
  $("chips").innerHTML = list
    .map(
      (c, i) =>
        `<button class="chip-btn ${i === TOPIC ? "on" : ""}" data-topic="${i}" type="button">${c.name}</button>`,
    )
    .join("");

  const c = list[TOPIC];
  $("catPanel").innerHTML = `<h3></h3><ul class="pts"></ul>`;
  const h3 = $("catPanel").querySelector("h3");
  const ul = $("catPanel").querySelector("ul");

  // কম গতির ডিভাইসে বা রিডুসড মোশনে টাইপিং ছাড়া সরাসরি দেখাবে
  const fast = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (fast) {
    h3.textContent = c.title;
    ul.innerHTML = c.pts.map((p) => `<li class="done">${p}</li>`).join("");
    return;
  }

  await typeText(h3, c.title, token, 22);
  for (const p of c.pts) {
    if (token !== typingToken) return;
    const li = document.createElement("li");
    ul.appendChild(li);
    await typeText(li, p, token, 14);
  }
}

/* ---- সার্ভিস পেজ ---- */
function currentService() {
  const h = location.hash.slice(1);
  return SERVICE_KEYS.includes(h) ? h : null;
}

function renderService(key) {
  const s = SERVICES[key][LANG];
  const u = UI[LANG];
  $("svTitle").textContent = s.title;
  $("svIntro").textContent = s.intro;
  $("svHint").textContent = u.hintTap;
  $("svSections").innerHTML = s.sections
    .map(
      (sec, i) => `
    <details class="sec" ${i === 0 ? "open" : ""}>
      <summary>${sec.h}</summary>
      <ul>${sec.pts.map((p) => `<li>${p}</li>`).join("")}</ul>
    </details>`,
    )
    .join("");
  $("svWaText").textContent = u.svcWa;
  // বার্তা = সার্ভিসের বার্তা + দাম/পেমেন্টের প্রশ্ন (ভাষা অনুযায়ী)
  $("svWa").href = waLink(s.msg + " " + ASK[LANG]);
}

/* ---- আমি যা বানিয়েছি ---- */
function renderWorks() {
  const u = UI[LANG];
  $("workList").innerHTML =
    WORKS.length === 0
      ? `<p class="sub">—</p>`
      : WORKS.map(
          (w, i) => `
      <div class="work">
        <div class="n">${i + 1}</div>
        <div class="info"><b>${w.title}</b><span>${LANG === "en" ? w.desc.en : w.desc.bn}</span></div>
        <a class="open" href="${w.url}" target="_blank" rel="noopener">${u.visit}</a>
      </div>`,
        ).join("");
}

/* ---- যোগাযোগ: সোশ্যাল ---- */
function renderSocials() {
  $("socials").innerHTML = CONFIG.socials
    .map(
      (s) =>
        `<a class="soc" href="${s.url}" target="_blank" rel="noopener"><span class="si">${s.icon}</span>${s.label}</a>`,
    )
    .join("");
}

/* ---- WhatsApp বাটন (হোম ও যোগাযোগ) ---- */
function setLinks() {
  const generic =
    LANG === "en"
      ? "Hello, I want to talk about a website from Create Hub."
      : "হ্যালো, আমি Create Hub থেকে একটা ওয়েবসাইট নিয়ে কথা বলতে চাই।";
  $("waHome").href = waLink(generic);
  $("waMain").href = waLink(generic);
}

/* ---- ভাষা: [data-bn] / [data-en] লেখা বদলায় ---- */
function applyLanguage() {
  document.documentElement.lang = LANG;
  document.title =
    LANG === "en"
      ? "Create Hub · Websites for you and your friends"
      : "Create Hub · নিজের বা বন্ধুর জন্য ওয়েবসাইট";
  document.querySelectorAll("[data-bn]").forEach((el) => {
    el.textContent =
      LANG === "en" ? el.dataset.en || el.dataset.bn : el.dataset.bn;
  });
  $("langBtn").textContent = LANG === "en" ? "বাংলা" : "English";
  $("navServices").textContent = LANG === "en" ? "Services" : "সার্ভিস";
  renderTopics();
  renderWorks();
  renderSocials();
  setLinks();
  const key = currentService();
  if (key) renderService(key);
}

/* ---- থিম ---- */
function applyTheme() {
  document.documentElement.setAttribute("data-theme", THEMES[THEME_INDEX]);
  $("themeBtn").title =
    THEMES[THEME_INDEX] === "mix"
      ? LANG === "en"
        ? "Switch to Sky Blue"
        : "স্কাই ব্লু থিম"
      : LANG === "en"
        ? "Switch to Pink Sky"
        : "পিঙ্ক স্কাই থিম";
}

/* ---- রাউটিং (plain #name) ---- */
function route() {
  const h = location.hash.slice(1);
  let view = "home";
  if (currentService()) {
    view = "svc";
    renderService(h);
  } else if (VIEWS.includes(h)) view = h;

  document
    .querySelectorAll(".view")
    .forEach((v) => v.classList.toggle("active", v.id === view));
  window.scrollTo({ top: 0, behavior: "auto" });
}
window.addEventListener("hashchange", route);

/* ---- বাটন: ফেরত ও ভিউ ---- */
document.querySelectorAll("[data-go]").forEach((b) => {
  b.addEventListener("click", () => {
    location.hash = b.dataset.go;
  });
});

/* ---- কন্ট্রোল ---- */
$("langBtn").addEventListener("click", () => {
  LANG = LANG === "bn" ? "en" : "bn";
  applyLanguage();
  applyTheme();
});

$("themeBtn").addEventListener("click", () => {
  THEME_INDEX = (THEME_INDEX + 1) % THEMES.length;
  applyTheme();
});

$("chips").addEventListener("click", (e) => {
  const b = e.target.closest("[data-topic]");
  if (!b) return;
  TOPIC = Number(b.dataset.topic);
  renderTopics();
});

/* ---- ক্লিক ফিডব্যাক (হালকা, মোবাইলে সাথে সাথে) ---- */
document.addEventListener("pointerdown", (e) => {
  const el = e.target.closest(
    ".btn-soft, .wa-big, .svc-btn, .chip-btn, .pill, .back, .soc, .work a.open",
  );
  if (!el) return;
  el.style.transform = "scale(0.97)";
  setTimeout(() => {
    el.style.transform = "";
  }, 120);
});

/* ---- শুরু ---- */
applyTheme();
applyLanguage();
route();

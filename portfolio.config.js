//---------- © itzstalker@subdict
//---------- ᴘʀᴏJᴇᴄᴛ - Cinematic Portfolio
//---------- Made by t.me/subdict
//-------------------------------------------------------
//
//  THE ONLY FILE YOU NEED TO EDIT.
//  Change the text, drop your images into /assets, save, deploy.
//  Image paths always start with  assets/
//
//  Tip: delete any block you don't want (story, skills, projects,
//  showcase, channel, contact) and the section disappears.
//-------------------------------------------------------

module.exports = {

  // ── Site / SEO ──────────────────────────────────────────
  site: {
    title: "stalker",
    description: "stalker: B.Sc. student building Telegram bots, mini apps, websites and security-minded tools.",
    url: "https://stalker.cv/",          // your final domain (used for canonical, OG, sitemap). "" to skip
    lang: "en",
    favicon: "",                          // e.g. "assets/favicon.png"
    ogImage: "assets/me.webp",            // link preview image
    themeColor: "#000000",
  },

  // ── Colors ──────────────────────────────────────────────



  theme: {
    accent: "#7138B8",        // shutter, progress line, big accents
    highlight: "#B78AFF",     // pixel violet, glitch, active words
    buttonTop: "#9257D6",     // button gradient
    buttonBottom: "#35145E",
  },

  // ── Effects (true / false) ──────────────────────────────

  // ── Effects (true / false) ──────────────────────────────
  features: {
    intro: true,                          // pixel-dust intro animation
    starfield: true,                      // 3D stars behind the page
    filmGrain: true,                      // film grain overlay
    protectContent: true,                 // block copy / right-click / pinch-zoom
  },

  // ── Hero ────────────────────────────────────────────────
  profile: {
    name: "stalker",                      // big title + intro animation
    pfp: "assets/me.webp",                // profile image
    tagline: "a student production",      // small red pixel text
    greeting: "Hey, I’m stalker.",
    button: "Play my story",
    introHint: "tap to skip",
    // short description, revealed word by word while scrolling
    description:
      "I’m 18 and studying for a Bachelor of Science. After class I build Telegram bots and mini apps, make small fast websites, and study security, because I like to know how things break.",
    // names typed in the top-right corner, one after another
    typing: ["stalker", "itzstalker"],
  },

  // ── Scrolling text bands ────────────────────────────────
  // two bands (after hero / before channel), two rows each
  bands: [
    [["BOTS", "MINI APPS"], ["WEBSITES", "SECURITY"]],
    [["СТАЛКЕР", "АРХИВ"], ["STALKER", "ARCHIVE"]],
  ],

  // ── Section titles ──────────────────────────────────────
  labels: {
    skills: "What I do",
    projects: "Now showing",
    contact: "Cast and contact",
    end: "The end",
    replay: "Watch again",
    acts: { projects: "MY WORK", showcase: "PROFILE", finale: "FINALE" },
  },

  // ── What I do (stacked cards) ───────────────────────────
  // fit: "cover" (default) | "contain"      highlight: true → red card
  skills: [
    { title: "Telegram bots", image: "assets/nft.webp",    description: "Bots that do real jobs inside the chat, from music rooms to payments." },
    { title: "Mini apps",     image: "assets/rooms.webp",  description: "Full interfaces that open inside Telegram, built to feel quick on a phone." },
    { title: "Websites",      image: "assets/island.webp", description: "Small, clean sites that load fast and are easy to host." },
    { title: "Security",      image: "assets/duck.webp",   description: "I study how things break, so what I ship is harder to break.", fit: "contain", highlight: true },
  ],

  // ── Projects (horizontal film reel) ─────────────────────
  // links[].style: "primary" (default) | "ghost"
  // image fit: "cover" (default) | "contain"      position: left|right|top|bottom
  // no image? use  poster: { symbol: "₹", caption: "payment verified" }
  projects: [
    {
      name: "stalkerGram",
      description: "A third-party Telegram client for Android with Python plugins, themes and extra features. Based on exteraGram.",
      image: "assets/gram.webp", fit: "contain",
      links: [
        { label: "Get updates", url: "https://t.me/stkrgram" },
        { label: "Source", url: "https://github.com/itzstalker/stalkergram", style: "ghost" },
      ],
    },
    {
      name: "Tidal rooms",
      description: "A Telegram music bot and mini app. Open a room, invite friends, chat and listen together.",
      image: "assets/rooms.webp",
      links: [
        { label: "Open a room", url: "https://t.me/nyxaai/room" },
        { label: "Music bot", url: "https://t.me/nyxxai", style: "ghost" },
      ],
    },
    {
      name: "itzstalker.com",
      description: "My 3D island portfolio, with a lighthouse, a dock and places to explore.",
      image: "assets/island.webp",
      links: [{ label: "Visit the island", url: "https://itzstalker.com" }],
    },
    {
      name: "drxFampay",
      description: "FamPay payment verification API. Make a time-limited UPI QR, then confirm the order by its ID, with duplicate UTR checks.",
      poster: { symbol: "₹", caption: "payment verified" },
      links: [{ label: "Open the API", url: "https://subdict.qzz.io" }],
    },
    {
      name: "Rent NFT bot",
      description: "Telegram bot to rent NFT gifts and usernames for 24 hours, plus buy Stars and Premium. Zero fee.",
      image: "assets/nft.webp", position: "left",
      links: [
        { label: "Open the bot", url: "https://t.me/Rentgift_free24hr_bot" },
        { label: "Support", url: "https://t.me/thedrxnet", style: "ghost" },
      ],
    },
  ],

  // ── Showcase (video in a phone frame) ───────────────────
  showcase: {
    backText: "PROFILE V2",               // giant outline text behind the phone
    title: "stalkerGram",
    description: "This is an example of Profile V2 in stalkerGram.",
    video: "assets/profile.mp4",
    poster: "assets/poster.webp",
    aspect: "640/592",                    // video width/height
    link: { label: "Get stalkerGram", url: "https://t.me/stkrgram" },
  },

  // ── Channel / extra feature block ───────────────────────
  channel: {
    image: "assets/eye.webp",
    title: "Сталкер | Архив </>",
    texts: [
      { text: "Этот канал бесполезен. Просто вайб и пустая трата времени!", lang: "ru" },
      { text: "My channel. It’s useless, just vibes and a waste of time!" },
    ],
    link: { label: "Join the channel", url: "https://t.me/hmstalker" },
  },

  // ── Contact (credits) ───────────────────────────────────
  contact: [
    { label: "Telegram", value: "@subdict", url: "https://t.me/subdict" },
    { label: "X", value: "@tgsubdict", url: "https://x.com/tgsubdict" },
    { label: "Email", value: "connect@itzstalker.com", url: "mailto:connect@itzstalker.com" },
    { label: "GitHub", value: "itzstalker", url: "https://github.com/itzstalker" },
    { label: "Channel", value: "Сталкер | Архив", url: "https://t.me/hmstalker", pixel: true },
  ],
};

<!--
//---------- © itzstalker@subdict
//---------- ᴘʀᴏJᴇᴄᴛ - Cinematic Portfolio
//---------- Made by t.me/subdict
//-------------------------------------------------------
-->

<div align="center">

# 🎬 Cinematic Portfolio

<img src="assets/20261211_112423.jpg" alt="Cinematic Portfolio preview" width="100%">

<br>

**A scroll-driven, film-style developer portfolio.**
Pixel-dust intro, 3D starfield, film grain, pinned scenes and a horizontal film reel, all driven by one config file.
Edit your name, photo, description and projects, drop your images into `assets/`, and deploy to Vercel in one click.

<br>

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/itzstalker/cinematic-portfolio)

<br>

[![Dev: stalker](https://img.shields.io/badge/DEV-stalker-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/subdict)
[![Live Demo](https://img.shields.io/badge/LIVE-DEMO-e0101f?style=for-the-badge&logo=vercel&logoColor=white)](https://stalker.cv)
[![License: MIT](https://img.shields.io/badge/LICENSE-MIT-white?style=for-the-badge&logo=opensourceinitiative&logoColor=black)](LICENSE)
[![GitHub Repo](https://img.shields.io/badge/GITHUB-REPO-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/itzstalker/cinematic-portfolio)

</div>

---

## ✨ Features

- 🎞️ **Cinematic scroll scenes** – pinned scenes, word-by-word story reveal, horizontal film reel, stacked cards, shutter wipes
- 💥 **Pixel-dust intro** – particles gather into your name, then fly into the hero title
- 🌌 **3D starfield, film grain, vignette & light leak** – every effect can be switched off in config
- ⚙️ **One config file** – name, photo, description, projects, links, colors. No code editing
- 🖼️ **Drop-in assets** – put images (and one video) in `assets/`, reference them by path
- 🎨 **Themeable** – change 4 colors, the whole site follows
- 🔒 **Secure by default** – strict CSP and security headers shipped in `vercel.json`
- ♿ **Reduced-motion friendly** – falls back to a clean static layout
- 🪶 **Zero dependencies** – no framework, no `node_modules`, builds in milliseconds

---

## 🚀 Quick start

### 1 · One-click deploy

Press the **Deploy with Vercel** button above. Vercel clones the repo to your GitHub, builds it and gives you a live URL.
Then edit `portfolio.config.js` in your new repo and every commit redeploys automatically.

### 2 · Run locally

```bash
git clone https://github.com/itzstalker/cinematic-portfolio.git
cd cinematic-portfolio
npm run dev          # http://localhost:3000  (rebuilds on every save)
```

> Needs Node.js 18 or newer. There is nothing to `npm install`.

### 3 · Deploy with the Vercel CLI

```bash
npm i -g vercel
vercel --prod
```

Vercel reads `vercel.json` automatically: build command `node scripts/build.js`, output folder `dist`.

---

## 🛠️ Make it yours

Everything lives in **`portfolio.config.js`**. Images live in **`assets/`**.

```js
profile: {
  name: "yourname",                 // big title + intro animation
  pfp: "assets/me.webp",            // profile picture
  tagline: "a student production",
  greeting: "Hey, I’m yourname.",
  description: "Short story about you, revealed word by word while scrolling.",
  typing: ["yourname", "handle"],   // typed in the top-right corner
},

projects: [
  {
    name: "My Project",
    description: "What it does, in one or two lines.",
    image: "assets/project1.webp",
    links: [
      { label: "Open", url: "https://example.com" },
      { label: "Source", url: "https://github.com/you/project", style: "ghost" },
    ],
  },
  // add as many as you like
],
```

### Config reference

| Block | What it controls |
| --- | --- |
| `site` | page title, description, canonical URL, favicon, link-preview image |
| `theme` | `accent`, `highlight`, `buttonTop`, `buttonBottom` (hex colors) |
| `features` | toggle `intro`, `starfield`, `filmGrain`, `protectContent` |
| `profile` | name, pfp, tagline, greeting, description, typed header names |
| `bands` | the two scrolling text marquees |
| `labels` | section titles and the big “act” dividers |
| `skills` | stacked “What I do” cards (`image`, `fit`, `highlight`) |
| `projects` | the horizontal film reel (`image` or `poster`, `fit`, `position`, `links`) |
| `showcase` | video inside a phone frame |
| `channel` | extra feature block (image, text, button) |
| `contact` | credits list at the end |

> Delete a block from the config and that section disappears from the site.

### Adding images

1. Copy the file into `assets/` (WebP recommended, keep them under ~300 KB).
2. Reference it in the config as `assets/your-file.webp`.
3. Remote image URLs are blocked by the CSP on purpose, so always host images in `assets/`.

---

## 📁 Project structure

```text
cinematic-portfolio/
├── portfolio.config.js     ← edit this
├── assets/                 ← your images + video
├── src/
│   ├── index.template.html
│   ├── style.css
│   └── app.js              ← scroll engine, intro, effects
├── scripts/
│   ├── build.js            ← config + src → dist/
│   └── dev.js              ← local server with live rebuild
├── vercel.json             ← build + security headers
└── package.json
```

The build script validates your config (missing images, unsafe links, bad colors), generates the HTML, and writes a static site to `dist/`, including `robots.txt` and `sitemap.xml` when `site.url` is set.

---

## 🧰 Built with

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)

Vanilla HTML, CSS and JavaScript with the Canvas API for the intro, starfield and grain. Fonts: Anton, Outfit, Poppins and Pixelify Sans via Google Fonts.

---

## 🤝 Contributing

Issues and pull requests are welcome. Keep it dependency-free, and run `npm run build` before opening a PR.

## 📄 License

[MIT](LICENSE) © itzstalker. Replace the sample content and images with your own before publishing your portfolio.

<div align="center">

<br>

**Made with 🖤 by stalker**

[![Dev: stalker](https://img.shields.io/badge/DEV-stalker-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/subdict)

</div>

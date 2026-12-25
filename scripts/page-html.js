// Runs after `npm run build`. GitHub Pages serves about.html at /about with a 200,
// so each route gets its own file with real title, description and share image.
const fs = require("fs");
const path = require("path");

const SITE = "https://murataslan1.github.io";
const BUILD = path.join(__dirname, "..", "build");
const NAME = "Murat Aslan | Open Source Developer";

const pages = [
  { route: "/", file: "index.html", title: NAME, image: "home",
    description: "I build AI agents that keep working when nobody is watching. Open source contributor and community speaker in Ankara." },
  { route: "/about", file: "about.html", title: `About | ${NAME}`, image: "home",
    description: "Open source contributor and speaker in Ankara. I find the real problem and fix it first." },
  { route: "/portfolio", file: "portfolio.html", title: `Portfolio | ${NAME}`, image: "home",
    description: "Open source contributions and case studies: VS Code, Coolify, Traefik, Croc and more." },
  { route: "/community", file: "community.html", title: `Community | ${NAME}`, image: "community",
    description: "Talks, meetups and field notes from Ankara and İstanbul: TETRACON'26, ClawCon, Claude Community, DevFest and more." },
  { route: "/newsletter", file: "newsletter.html", title: `Field Notes Newsletter | ${NAME}`, image: "newsletter",
    description: "What I'm building with AI agents, what broke, and what I learned in the room. Short, practical and free." },
  { route: "/contact", file: "contact.html", title: `Contact | ${NAME}`, image: "home",
    description: "Tell me what's slowing your team down. The fastest way to work with me is a free 30-minute call." },
  { route: "/claude-code-skills", file: "claude-code-skills.html", title: `Claude Code Skills | ${NAME}`, image: "home",
    description: "Browse curated Claude Code skills for development, automation, data analysis, and more." },
];

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const base = fs.readFileSync(path.join(BUILD, "index.html"), "utf8");
if (!base.includes("</head>") || base.includes("og:title")) {
  throw new Error("Unexpected build/index.html, run a fresh build first");
}

// data-rh lets react-helmet-async replace these tags instead of duplicating them.
const head = ({ route, title, description, image }) => {
  const url = SITE + route;
  const img = `${SITE}/img/og/${image}.jpg`;
  const m = (key, name, content) => `<meta data-rh="true" ${key}="${name}" content="${esc(content)}"/>`;
  return [
    `<title>${esc(title)}</title>`,
    m("name", "description", description),
    `<link data-rh="true" rel="canonical" href="${url}"/>`,
    m("property", "og:title", title),
    m("property", "og:description", description),
    m("property", "og:type", "website"),
    m("property", "og:url", url),
    m("property", "og:image", img),
    m("property", "og:site_name", NAME),
    m("name", "twitter:card", "summary_large_image"),
    m("name", "twitter:title", title),
    m("name", "twitter:description", description),
    m("name", "twitter:image", img),
  ].join("");
};

fs.writeFileSync(path.join(BUILD, "404.html"), base);
pages.forEach((page) => {
  fs.writeFileSync(path.join(BUILD, page.file), base.replace("</head>", () => `${head(page)}</head>`));
});
console.log(`Wrote ${pages.length} page files`);

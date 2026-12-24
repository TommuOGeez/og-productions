// Writes crawlable static HTML entry points for each route, plus robots.txt and sitemap.xml.
// The React app still uses hash routing; src/lib/cleanPaths.ts maps these clean paths to the hash routes.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ORIGIN = "https://og-productions-itv1.onrender.com";
const EMAIL = "thomas.penacho@gmail.com";

const shops = [
  ["Redbubble", "https://www.redbubble.com/people/OGProductions23/shop"],
  ["TeePublic", "https://www.teepublic.com/user/ogproductions23"],
  ["Gumroad", "https://penacho5.gumroad.com/"],
  ["Payhip", "https://payhip.com/OGProductions23"],
];

const ogOrg = {
  "@type": "Organization",
  "@id": ORIGIN + "/merch/#organization",
  name: "OG Productions",
  url: ORIGIN + "/merch/",
  email: EMAIL,
  founder: { "@type": "Person", name: "Tommy" },
  description:
    "Custom shirts, jackets, mugs, hats, stickers, decals, and vehicle signs made to order in Florence, Oregon.",
  address: { "@type": "PostalAddress", addressLocality: "Florence", addressRegion: "OR", addressCountry: "US" },
  areaServed: "Florence, Oregon and the Oregon Coast",
  sameAs: shops.map((s) => s[1]),
};

const ebikeBiz = {
  "@type": "LocalBusiness",
  "@id": ORIGIN + "/ebike/#localbusiness",
  name: "Florence E-Bike Repair",
  url: ORIGIN + "/ebike/",
  email: EMAIL,
  founder: { "@type": "Person", name: "Tommy" },
  description:
    "E-bike repair and service in Florence, Oregon: diagnostics, tune-ups, flat repairs, and electrical or battery service. Local drop-off and mobile service by appointment.",
  address: { "@type": "PostalAddress", addressLocality: "Florence", addressRegion: "OR", addressCountry: "US" },
  areaServed: "Florence, Oregon and the surrounding Oregon Coast",
};

const merchLinks = [
  ["OG Productions home", "/merch/"],
  ["Catalog and pricing", "/merch/catalog/"],
  ["About OG Productions", "/merch/about/"],
  ["Request a quote", "/merch/contact/"],
  ["Online shops", "/shops/"],
  ["Florence E-Bike Repair", "/ebike/"],
];
const ebikeLinks = [
  ["Florence E-Bike Repair home", "/ebike/"],
  ["Services and pricing", "/ebike/services/"],
  ["About Florence E-Bike Repair", "/ebike/about/"],
  ["Book a repair", "/ebike/contact/"],
  ["OG Productions custom merch", "/merch/"],
];

const pages = [
  {
    route: "/",
    title: "What brings you in today? — Florence, Oregon",
    description:
      "Tommy in Florence, Oregon: custom stickers, decals, and merch from OG Productions, or e-bike repair and service from Florence E-Bike Repair.",
    h1: "Tommy — OG Productions and Florence E-Bike Repair, Florence, Oregon",
    body: "Two local businesses in Florence, Oregon: OG Productions makes custom merch, stickers, and decals. Florence E-Bike Repair handles e-bike diagnostics, tune-ups, flats, and electrical or battery service.",
    links: [["OG Productions custom merch", "/merch/"], ["Florence E-Bike Repair", "/ebike/"], ["Online shops", "/shops/"]],
    ld: [ogOrg, ebikeBiz],
  },
  {
    route: "/merch",
    title: "OG Productions — Any idea, any item, anything, anywhere",
    description: "Custom shirts, jackets, mugs, hats, stickers, decals, and vehicle signs from OG Productions in Florence, Oregon.",
    h1: "OG Productions — custom merch in Florence, Oregon",
    body: "Custom merch and branded gear for Oregon Coast businesses, marinas, campgrounds, shops, and local crews. Screen printed shirts and zip hoodies, embroidered shirts and jackets, plus mugs, hats, stickers, custom decals, and vehicle signs, made to order. Free mockup before you pay.",
    links: merchLinks,
    ld: [ogOrg],
  },
  {
    route: "/merch/catalog",
    title: "Catalog & Pricing | OG Productions",
    description:
      "Standard and Premium prices for OG Productions screen printed and embroidered shirts and zip hoodies, plus mugs, embroidered hats, stickers, custom decals, and vehicle signs in Florence, Oregon.",
    h1: "OG Productions catalog and pricing",
    body: "Shirts and zip hoodies are screen printed, with embroidered shirts and jackets priced separately. Hats are embroidered. Standard and Premium prices for shirts, zip hoodies, mugs, hats, stickers, custom decals, and vehicle signs. Orders can start at one item.",
    links: merchLinks,
    ld: [ogOrg],
  },
  {
    route: "/merch/about",
    title: "About Tommy | OG Productions",
    description: "Tommy runs OG Productions in Florence, Oregon, making custom merch for coastal businesses with no minimum order.",
    h1: "About OG Productions",
    body: "Tommy runs OG Productions in Florence, Oregon, making custom merch for coastal businesses with no minimum order.",
    links: merchLinks,
    ld: [ogOrg],
  },
  {
    route: "/merch/contact",
    title: "Request a Quote | OG Productions",
    description: "Request a quote from OG Productions in Florence, Oregon. A free mockup comes before any invoice.",
    h1: "Request a quote from OG Productions",
    body: "Email " + EMAIL + " with your artwork, the item, and a rough quantity. A free mockup comes before any invoice.",
    links: merchLinks,
    ld: [ogOrg],
  },
  {
    route: "/ebike",
    title: "Florence E-Bike Repair · Florence, Oregon",
    description:
      "E-bike repair, electrical diagnostics, and custom electric builds in Florence, Oregon and the surrounding Oregon Coast. Upfront labor estimates. Parts quoted separately.",
    h1: "Florence E-Bike Repair — e-bike repair for Florence and the coast",
    body: "Diagnostics, tune-ups, flat repairs, and electrical or battery service. Local drop-off and mobile service by appointment. Labor estimate before any work starts.",
    links: ebikeLinks,
    ld: [ebikeBiz],
  },
  {
    route: "/ebike/services",
    title: "Services & Pricing · Florence E-Bike Repair",
    description:
      "E-bike repair in Florence, Oregon: mechanical labor $30/hr, electrical/electronic labor $50/hr, a $20 minimum service fee for the first hour no matter the time and parts quoted separately.",
    h1: "Florence E-Bike Repair services and pricing",
    body: "Mechanical e-bike labor is a flat $30/hr and electrical/electronic labor is a flat $50/hr. There is a $20 minimum service fee for the first hour, no matter how little time the work takes. Parts quoted separately.",
    links: ebikeLinks,
    ld: [ebikeBiz],
  },
  {
    route: "/ebike/about",
    title: "About Tommy · Florence E-Bike Repair",
    description:
      "Tommy repairs e-bikes in Florence, Oregon — controllers, batteries, brakes, and custom electric builds, with an upfront estimate before work starts.",
    h1: "About Florence E-Bike Repair",
    body: "Tommy repairs e-bikes in Florence, Oregon: controllers, batteries, brakes, and custom electric builds, with an upfront estimate before work starts.",
    links: ebikeLinks,
    ld: [ebikeBiz],
  },
  {
    route: "/ebike/contact",
    title: "Book a Repair · Florence E-Bike Repair",
    description:
      "Request an e-bike repair in Florence, Oregon. Email us or copy a repair request. Drop-off and mobile service by appointment.",
    h1: "Book an e-bike repair in Florence, Oregon",
    body: "Email " + EMAIL + " to request an e-bike repair. Drop-off and mobile service by appointment.",
    links: ebikeLinks,
    ld: [ebikeBiz],
  },
  {
    route: "/shops",
    title: "Online Shops | OG Productions, Florence, Oregon",
    description:
      "OG Productions online shops: original designs on Redbubble and TeePublic, and printable planners, checklists, and Oregon Coast guides on Gumroad.",
    h1: "Shop OG Productions online",
    body: "Original designs and printable planners from OG Productions, Florence, Oregon.",
    links: [["OG Productions custom merch", "/merch/"], ["Florence E-Bike Repair", "/ebike/"]],
    shopLinks: true,
    ld: [ogOrg],
  },
];

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const canonicalFor = (route) => ORIGIN + (route === "/" ? "/" : route + "/");

function setMeta(html, attr, key, value) {
  const re = new RegExp("<meta\\s+" + attr + '="' + key + '"[^>]*>');
  const tag = "<meta " + attr + '="' + key + '" content="' + esc(value) + '" />';
  return re.test(html) ? html.replace(re, tag) : html.replace("</head>", "    " + tag + "\n  </head>");
}

const base = readFileSync("dist/index.html", "utf8");
const IMAGE = ORIGIN + "/mockups/tshirt-og.jpg";

for (const page of pages) {
  const canonical = canonicalFor(page.route);
  let html = base;
  html = html.replace(/<title>[^<]*<\/title>/, "<title>" + esc(page.title) + "</title>");
  html = setMeta(html, "name", "description", page.description);
  html = setMeta(html, "property", "og:title", page.title);
  html = setMeta(html, "property", "og:description", page.description);
  html = setMeta(html, "property", "og:type", "website");
  html = setMeta(html, "property", "og:url", canonical);
  html = setMeta(html, "property", "og:site_name", "OG Productions · Florence E-Bike Repair");
  html = setMeta(html, "property", "og:image", IMAGE);
  html = setMeta(html, "name", "twitter:card", "summary_large_image");
  html = setMeta(html, "name", "twitter:title", page.title);
  html = setMeta(html, "name", "twitter:description", page.description);
  html = setMeta(html, "name", "twitter:image", IMAGE);
  html = html.replace(/\s*<link rel="canonical"[^>]*>/g, "");
  const ld = JSON.stringify({ "@context": "https://schema.org", "@graph": page.ld }).replace(/</g, "\\u003c");
  html = html.replace(
    "</head>",
    '    <link rel="canonical" href="' + canonical + '" />\n    <script type="application/ld+json">' + ld + "<\/script>\n  </head>",
  );

  const links = page.links
    .map(([label, href]) => '          <li><a href="' + href + '">' + esc(label) + "</a></li>")
    .join("\n");
  const shopList = page.shopLinks
    ? "\n        <ul>\n" + shops.map(([n, u]) => '          <li><a href="' + u + '">' + n + "</a></li>").join("\n") + "\n        </ul>"
    : "";
  const noscript =
    '<div id="root">\n' +
    "      <noscript>\n" +
    "        <h1>" + esc(page.h1) + "</h1>\n" +
    "        <p>" + esc(page.body) + "</p>\n" +
    "        <ul>\n" + links + "\n        </ul>" + shopList + "\n" +
    '        <p>Email <a href="mailto:' + EMAIL + '">' + EMAIL + "</a>.</p>\n" +
    "      </noscript>\n" +
    "    </div>";
  html = html.replace(/<div id="root">[\s\S]*?<\/noscript>\s*<\/div>/, noscript);

  const out = page.route === "/" ? "dist/index.html" : join("dist", page.route.slice(1), "index.html");
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
}

// 404 keeps the app shell but should not be indexed as a copy of the home page.
let nf = readFileSync("dist/index.html", "utf8");
nf = nf.replace(/\s*<link rel="canonical"[^>]*>/g, "").replace("</head>", '    <meta name="robots" content="noindex" />\n  </head>');
writeFileSync("dist/404.html", nf);
writeFileSync("dist/200.html", readFileSync("dist/index.html", "utf8"));

writeFileSync("dist/robots.txt", "User-agent: *\nAllow: /\n\nSitemap: " + ORIGIN + "/sitemap.xml\n");
const today = new Date().toISOString().slice(0, 10);
writeFileSync(
  "dist/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    pages
      .map((p) => "  <url>\n    <loc>" + canonicalFor(p.route) + "</loc>\n    <lastmod>" + today + "</lastmod>\n  </url>")
      .join("\n") +
    "\n</urlset>\n",
);

console.log("seo-pages: wrote " + pages.length + " pages, robots.txt, sitemap.xml");

import { mkdirSync, writeFileSync } from "node:fs";

const dir = "public/mockups";
mkdirSync(dir, { recursive: true });

const ink = "#1e4b8c";
const deep = "#16325f";
const copper = "#e07a2f";
const paper = "#fffcf8";
const studio = "#e6e2da";
const dash = "#3e4c58";

function mark(cx, cy, r) {
  const tree = r * 0.34;
  return `
    <g>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="${paper}" stroke="${ink}" stroke-width="${Math.max(3, r * 0.08)}" />
      <text x="${cx}" y="${cy - r * 0.08}" text-anchor="middle" font-family="Arial Narrow, Arial, sans-serif" font-size="${r * 0.72}" font-weight="700" fill="${ink}">OG</text>
      <path d="M${cx - r * 0.62} ${cy + r * 0.28}c${r * 0.16} ${-r * 0.28} ${r * 0.34} ${-r * 0.28} ${r * 0.48} 0 ${r * 0.08} ${r * 0.16} ${r * 0.16} ${r * 0.12} ${r * 0.28} 0" fill="none" stroke="${copper}" stroke-width="${Math.max(3, r * 0.08)}" stroke-linecap="round" />
      <path d="M${cx + r * 0.18} ${cy + r * 0.46} l${tree * 0.45} ${-tree} l${tree * 0.45} ${tree} z" fill="${ink}" />
    </g>`;
}

function yourCopy(cx, cy, width) {
  return `
    <rect x="${cx - width / 2}" y="${cy - width * 0.38}" width="${width}" height="${width * 0.76}" rx="18" fill="none" stroke="${dash}" stroke-width="6" stroke-dasharray="14 12" />
    <text x="${cx}" y="${cy - 8}" text-anchor="middle" font-family="Arial, sans-serif" font-size="42" font-weight="700" fill="${deep}">YOUR LOGO HERE</text>
    <text x="${cx}" y="${cy + 40}" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" letter-spacing="2" fill="${dash}">YOUR BRAND HERE</text>`;
}

function studioFrame(inner) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" role="img">
  <rect width="1024" height="1024" fill="${studio}" />
  <ellipse cx="512" cy="900" rx="280" ry="28" fill="#000" opacity="0.08" />
  ${inner}
</svg>`;
}

function mug(content) {
  return studioFrame(`
    <path d="M690 390c150 10 150 250 0 270" fill="none" stroke="#dedad3" stroke-width="46" stroke-linecap="round" />
    <path d="M690 410c96 8 96 210 0 228" fill="none" stroke="${paper}" stroke-width="22" />
    <rect x="250" y="250" width="470" height="520" rx="46" fill="${paper}" />
    <ellipse cx="485" cy="250" rx="235" ry="58" fill="${paper}" stroke="#e4e0d8" />
    <ellipse cx="485" cy="250" rx="180" ry="38" fill="#f3f0ea" />
    ${content}
  `);
}

function hat(content) {
  return studioFrame(`
    <path d="M250 640c0-220 120-340 262-340s262 120 262 340v70H250z" fill="${deep}" />
    <rect x="250" y="640" width="524" height="78" fill="#10243f" />
    <ellipse cx="512" cy="760" rx="360" ry="78" fill="${deep}" />
    <ellipse cx="512" cy="748" rx="330" ry="46" fill="#1a3d78" />
    <circle cx="512" cy="318" r="16" fill="${copper}" />
    ${content}
  `);
}

function sticker(content) {
  return studioFrame(`
    <path d="M512 150c150 10 250 70 300 170 50 100 70 120 60 230-10 120-70 180-160 230-100 54-150 40-250 20-110-22-180-30-250-120-70-90-50-180-20-280 30-110 90-170 180-210 50-22 90-46 140-40z" fill="${paper}" stroke="${ink}" stroke-width="10" />
    ${content}
  `);
}

function door(sign) {
  return `
    <rect x="300" y="120" width="424" height="760" rx="28" fill="${deep}" />
    <rect x="348" y="170" width="328" height="180" rx="16" fill="#8fb4d4" />
    <rect x="348" y="390" width="328" height="420" rx="12" fill="#122848" />
    ${sign}
  `;
}

const files = {
  "mug-og.svg": mug(`
    ${mark(485, 470, 120)}
    <text x="485" y="650" text-anchor="middle" font-family="Arial Narrow, Arial, sans-serif" font-size="42" font-weight="700" fill="${ink}" letter-spacing="2">OG PRODUCTIONS</text>
    <text x="485" y="692" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" fill="${copper}" letter-spacing="3">FLORENCE, OREGON</text>
  `),
  "hat-yours.svg": hat(`
    <rect x="360" y="430" width="304" height="180" rx="16" fill="none" stroke="${paper}" stroke-width="6" stroke-dasharray="12 10" />
    <text x="512" y="515" text-anchor="middle" font-family="Arial, sans-serif" font-size="32" font-weight="700" fill="${paper}">YOUR LOGO</text>
    <text x="512" y="558" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" font-weight="700" fill="${copper}">HERE</text>
  `),
  "sticker-og.svg": sticker(`
    ${mark(500, 430, 150)}
    <text x="500" y="650" text-anchor="middle" font-family="Arial Narrow, Arial, sans-serif" font-size="48" font-weight="700" fill="${ink}" letter-spacing="2">OG PRODUCTIONS</text>
    <text x="500" y="698" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" fill="${copper}" letter-spacing="3">FLORENCE, OREGON</text>
  `),
  "sticker-yours.svg": sticker(yourCopy(500, 470, 460)),
  "magnet-og.svg": studioFrame(door(`
    <rect x="400" y="470" width="220" height="293" rx="16" fill="${paper}" />
    ${mark(510, 580, 70)}
    <text x="510" y="690" text-anchor="middle" font-family="Arial Narrow, Arial, sans-serif" font-size="22" font-weight="700" fill="${ink}">OG</text>
    <text x="512" y="860" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" fill="${paper}">9×12 PAIR</text>
  `)),
  "magnet-yours.svg": studioFrame(door(`
    <rect x="400" y="470" width="220" height="293" rx="16" fill="${paper}" />
    <rect x="424" y="520" width="172" height="180" rx="12" fill="none" stroke="${dash}" stroke-width="5" stroke-dasharray="10 8" />
    <text x="510" y="600" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" font-weight="700" fill="${deep}">YOUR</text>
    <text x="510" y="632" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" font-weight="700" fill="${deep}">LOGO</text>
    <text x="510" y="664" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" font-weight="700" fill="${deep}">HERE</text>
    <text x="512" y="860" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" fill="${paper}">9×12 PAIR</text>
  `)),
  "decal-og.svg": studioFrame(door(`
    <rect x="372" y="420" width="280" height="370" rx="18" fill="${paper}" />
    ${mark(512, 540, 90)}
    <text x="512" y="680" text-anchor="middle" font-family="Arial Narrow, Arial, sans-serif" font-size="26" font-weight="700" fill="${ink}">OG PRODUCTIONS</text>
    <text x="512" y="716" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" fill="${copper}" letter-spacing="2">FLORENCE, OREGON</text>
    <text x="512" y="860" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" fill="${paper}">CAR DOOR</text>
  `)),
  "decal-yours.svg": studioFrame(door(`
    <rect x="372" y="420" width="280" height="370" rx="18" fill="${paper}" />
    <rect x="396" y="470" width="232" height="250" rx="14" fill="none" stroke="${dash}" stroke-width="6" stroke-dasharray="12 10" />
    <text x="512" y="580" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" font-weight="700" fill="${deep}">YOUR</text>
    <text x="512" y="618" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" font-weight="700" fill="${deep}">BRAND</text>
    <text x="512" y="656" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" font-weight="700" fill="${deep}">HERE</text>
    <text x="512" y="860" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" fill="${paper}">CAR DOOR</text>
  `)),
  "signs-feature.svg": studioFrame(`
    <path d="M250 230c70 0 120 30 150 80 24 40 30 50 24 100-8 54-36 80-80 104-48 26-70 18-118 8-50-10-84-16-116-58-32-42-22-84-8-130 16-52 44-80 86-96 24-10 42-12 62-8z" fill="${paper}" stroke="${ink}" stroke-width="8" />
    ${mark(250, 360, 78)}
    <g transform="translate(80 40) scale(0.72)">
      ${door(`
        <rect x="400" y="480" width="220" height="280" rx="14" fill="${paper}" />
        ${mark(510, 590, 64)}
      `)}
    </g>
  `),
};

const favicon = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#0e2244" />
  <circle cx="32" cy="32" r="22" fill="none" stroke="#f4efe6" stroke-width="2.4" />
  <text x="32" y="30" text-anchor="middle" font-family="Arial Narrow, Arial, sans-serif" font-size="16" font-weight="700" fill="#f4efe6">OG</text>
  <path d="M16 42c4-6 8-6 12 0 2 3 4 2 7-2" fill="none" stroke="#e07a2f" stroke-width="2" stroke-linecap="round" />
  <path d="M44 44 46.2 36 48.6 44z" fill="#f4efe6" />
</svg>`;

for (const [name, svg] of Object.entries(files)) {
  writeFileSync(`${dir}/${name}`, svg.trim() + "\n");
}
writeFileSync("public/favicon.svg", favicon.trim() + "\n");

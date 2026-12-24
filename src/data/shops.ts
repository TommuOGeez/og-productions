/**
 * Online shops run by Thomas Penacho. URLs verified Dec 24, 2026.
 * Payhip is listed but has no products until a payout method is connected there.
 */
export const SITE_ORIGIN = "https://og-productions-itv1.onrender.com";

export interface ShopLink {
  name: string;
  url: string;
  what: string;
}

export const shops: ShopLink[] = [
  {
    name: "Redbubble",
    url: "https://www.redbubble.com/people/OGProductions23/shop",
    what: "Original designs printed on shirts, hoodies, stickers, mugs, and more.",
  },
  {
    name: "TeePublic",
    url: "https://www.teepublic.com/user/ogproductions23",
    what: "Original designs on shirts, hoodies, stickers, mugs, and wall art.",
  },
  {
    name: "Gumroad",
    url: "https://penacho5.gumroad.com/",
    what: "Printable planners, checklists, workbooks, and Oregon Coast guides (PDF).",
  },
  {
    name: "Payhip",
    url: "https://payhip.com/OGProductions23",
    what: "Digital downloads store. No products listed yet.",
  },
];

export const gumroadPicks = [
  { name: "Oregon Coast RV & Budget Travel Guide (Florence)", url: "https://penacho5.gumroad.com/l/xbbht" },
  { name: "Printable RV Trip Checklist & Planner Pack", url: "https://penacho5.gumroad.com/l/ifpfbf" },
  { name: "Florence & Central Coast Day Trips (7 printable plans)", url: "https://penacho5.gumroad.com/l/idsbw" },
  { name: "The 2027 Gentle Year Planner (Printable)", url: "https://penacho5.gumroad.com/l/syojbu" },
  { name: "No-Spend January 2027 Challenge Kit", url: "https://penacho5.gumroad.com/l/webur" },
];

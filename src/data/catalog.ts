/**
 * Customer-facing catalog for OG Productions.
 * Retail prices and product names only. Swap mockup files in public/mockups
 * and update the paths in this file.
 */

export const SLOGAN = "Any idea, any item, anything, anywhere";

export const business = {
  name: "OG Productions",
  owner: "Tommy",
  place: "Florence, Oregon",
  email: "thomas.penacho@gmail.com",
} as const;

export type GradeId = "standard" | "premium";

export type Shipping = "included" | "confirmed-on-quote";

export interface TierPrices {
  /** 1–11 */
  qty1: number;
  /** 12–23 */
  qty12: number;
  /** 24+ */
  qty24: number;
}

export interface Grade {
  id: GradeId;
  label: string;
  description: string;
  lineName: string;
}

export interface Placement {
  id: string;
  label: string;
  description: string;
  prices: Record<GradeId, TierPrices>;
}

export interface PricedProduct {
  kind: "priced";
  id: string;
  groupId: string;
  name: string;
  summary: string;
  shipping: Shipping;
  /** Dollars added per size step above XL. 2XL is one step. Shirts and jackets only. */
  sizeStepUsd?: number;
  grades: Grade[];
  placements: Placement[];
}

export interface PackChoice {
  id: string;
  count: number;
  price: number;
  label: string;
}

export interface PackProduct {
  kind: "pack";
  id: string;
  groupId: string;
  name: string;
  summary: string;
  shipping: Shipping;
  packs: PackChoice[];
}

export interface PairProduct {
  kind: "pair";
  id: string;
  groupId: string;
  name: string;
  summary: string;
  pairPrice: number;
  sizeLabel: string;
  shipping: Shipping;
}

export interface ChoiceOption {
  id: string;
  label: string;
  price: number;
  priceLabel: string;
  countLabel: string;
}

export interface ChoiceProduct {
  kind: "choice";
  id: string;
  groupId: string;
  name: string;
  summary: string;
  shipping: Shipping;
  options: ChoiceOption[];
}

export type Product = PricedProduct | PackProduct | PairProduct | ChoiceProduct;

export interface ProductGroup {
  id: string;
  title: string;
  lede: string;
  notes: string[];
}

export interface GalleryImage {
  id: string;
  groupId: string;
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  kind: "photo" | "guide";
}

export interface FeaturedCategory {
  id: string;
  title: string;
  text: string;
  href: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  wide?: boolean;
}

export const groups: ProductGroup[] = [
  {
    id: "shirts",
    title: "Screen Printed Shirts",
    lede: "Screen printed unisex tees with shipping included. Standard is a classic tee. Premium is a softer staple tee. Choose a front print, or front and back.",
    notes: [
      "The quantity price is based on how many of that same shirt you order.",
      "Color is confirmed on the free mockup.",
    ],
  },
  {
    id: "jackets",
    title: "Screen Printed Jackets",
    lede: "Screen printed zip hoodie jackets with shipping included. Standard is a heavy-blend zip hoodie. Premium is a heavier fleece zip hoodie. Add the back, or the back and both sleeves.",
    notes: [
      "The quantity price is based on how many of that same jacket you order.",
      "On a zip hoodie, a front print sits on the chest.",
      "Color is confirmed on the free mockup.",
    ],
  },
  {
    id: "embroidered-shirts",
    title: "Embroidered Shirts",
    lede: "Embroidered unisex tees with shipping included, priced separately from screen printed shirts. Standard is a classic tee. Premium is a softer staple tee. Choose a front logo, or front and back.",
    notes: [
      "The quantity price is based on how many of that same shirt you order.",
      "Thread colors are confirmed on the free mockup.",
    ],
  },
  {
    id: "embroidered-jackets",
    title: "Embroidered Jackets",
    lede: "Embroidered zip hoodie jackets with shipping included, priced separately from screen printed jackets. Standard is a heavy-blend zip hoodie. Premium is a heavier fleece zip hoodie. Add the back, or the back and both sleeves.",
    notes: [
      "The quantity price is based on how many of that same jacket you order.",
      "On a zip hoodie, a front logo sits on the chest.",
      "Thread colors are confirmed on the free mockup.",
    ],
  },
  {
    id: "mugs",
    title: "Mugs & Cups",
    lede: "White ceramic mugs with one logo each. Standard is 11 oz. Premium is 15 oz. Shipping is included.",
    notes: ["One logo per mug.", "Color is white."],
  },
  {
    id: "hats",
    title: "Embroidered Hats",
    lede: "One embroidered logo per hat, with shipping included. Standard is a dad hat. Premium is a snapback trucker cap.",
    notes: ["One logo on the front.", "Thread colors are confirmed on the free mockup."],
  },
  {
    id: "stickers",
    title: "Die-cut vinyl stickers",
    lede: "Die-cut vinyl stickers with a glossy laminate, sold in packs of 10, 50, and 100. Shipping is included in the pack price.",
    notes: [
      "Pack prices are for a standard small die-cut.",
      "A larger sticker is quoted before the mockup is approved.",
    ],
  },
  {
    id: "decals",
    title: "Custom decals & bumper stickers",
    lede: "Printed by OG Productions. A 4-inch custom decal is $5 each. Bumper stickers and car door decals are priced for one design.",
    notes: [
      "Bumper stickers and car door decals are priced for one design.",
      "These are shipped pieces. Installation is not included.",
    ],
  },
  {
    id: "signs",
    title: "Vehicle magnetic door signs",
    lede: "A pair of 9×12 inch magnetic door signs. Shipping is confirmed on your quote.",
    notes: [
      "Larger sizes are quoted before the mockup is approved.",
      "These are shipped pieces. Installation is not included.",
    ],
  },
];

const shirtFront: TierPrices = { qty1: 16, qty12: 15, qty24: 14 };
const shirtBoth: TierPrices = { qty1: 24, qty12: 23, qty24: 22 };
const shirtFrontPremium: TierPrices = { qty1: 20, qty12: 19, qty24: 18 };
const shirtBothPremium: TierPrices = { qty1: 27, qty12: 26, qty24: 25 };

const jacketFront: TierPrices = { qty1: 38, qty12: 37, qty24: 36 };
const jacketBoth: TierPrices = { qty1: 45, qty12: 44, qty24: 43 };
const jacketSleeves: TierPrices = { qty1: 61, qty12: 60, qty24: 59 };
const jacketFrontPremium: TierPrices = { qty1: 52, qty12: 51, qty24: 50 };
const jacketBothPremium: TierPrices = { qty1: 60, qty12: 59, qty24: 58 };
const jacketSleevesPremium: TierPrices = { qty1: 76, qty12: 75, qty24: 74 };

export const products: Product[] = [
  {
    kind: "priced",
    id: "shirts",
    groupId: "shirts",
    name: "Screen printed T-shirt",
    summary: "Screen printed classic or softer unisex tee, front only or front and back.",
    shipping: "included",
    sizeStepUsd: 3,
    grades: [
      {
        id: "standard",
        label: "Standard",
        description: "Unisex classic tee.",
        lineName: "Screen printed T-shirt, Standard",
      },
      {
        id: "premium",
        label: "Premium",
        description: "Softer unisex staple tee.",
        lineName: "Screen printed T-shirt, Premium",
      },
    ],
    placements: [
      {
        id: "front",
        label: "1-sided (front)",
        description: "Print on the front.",
        prices: { standard: shirtFront, premium: shirtFrontPremium },
      },
      {
        id: "both",
        label: "2-sided (front + back)",
        description: "Print on the front and the back.",
        prices: { standard: shirtBoth, premium: shirtBothPremium },
      },
    ],
  },
  {
    kind: "priced",
    id: "jackets",
    groupId: "jackets",
    name: "Screen printed zip hoodie jacket",
    summary: "Screen printed heavy-blend or heavier fleece zip hoodie, with up to a full front, back, and both sleeves.",
    shipping: "included",
    sizeStepUsd: 3,
    grades: [
      {
        id: "standard",
        label: "Standard",
        description: "Heavy-blend zip hoodie.",
        lineName: "Screen printed zip hoodie jacket, Standard",
      },
      {
        id: "premium",
        label: "Premium",
        description: "Heavier fleece zip hoodie.",
        lineName: "Screen printed zip hoodie jacket, Premium",
      },
    ],
    placements: [
      {
        id: "front",
        label: "1-sided (front)",
        description: "Print on the front.",
        prices: { standard: jacketFront, premium: jacketFrontPremium },
      },
      {
        id: "both",
        label: "2-sided (front + back)",
        description: "Print on the front and the back.",
        prices: { standard: jacketBoth, premium: jacketBothPremium },
      },
      {
        id: "sleeves",
        label: "2-sided + both sleeves",
        description: "Print on the front, the back, and both sleeves.",
        prices: { standard: jacketSleeves, premium: jacketSleevesPremium },
      },
    ],
  },
  {
    kind: "priced",
    id: "embroidered-shirts",
    groupId: "embroidered-shirts",
    name: "Embroidered T-shirt",
    summary: "Embroidered classic or softer unisex tee, front only or front and back.",
    shipping: "included",
    sizeStepUsd: 3,
    grades: [
      {
        id: "standard",
        label: "Standard",
        description: "Unisex classic tee, embroidered.",
        lineName: "Embroidered T-shirt, Standard",
      },
      {
        id: "premium",
        label: "Premium",
        description: "Softer unisex staple tee, embroidered.",
        lineName: "Embroidered T-shirt, Premium",
      },
    ],
    placements: [
      {
        id: "front",
        label: "1-sided (front)",
        description: "Embroidery on the front.",
        prices: {
          standard: { qty1: 26, qty12: 25, qty24: 24 },
          premium: { qty1: 30, qty12: 29, qty24: 28 },
        },
      },
      {
        id: "both",
        label: "2-sided (front + back)",
        description: "Embroidery on the front and the back.",
        prices: {
          standard: { qty1: 36, qty12: 35, qty24: 34 },
          premium: { qty1: 40, qty12: 39, qty24: 38 },
        },
      },
    ],
  },
  {
    kind: "priced",
    id: "embroidered-jackets",
    groupId: "embroidered-jackets",
    name: "Embroidered zip hoodie jacket",
    summary: "Embroidered heavy-blend or heavier fleece zip hoodie, with up to a full front, back, and both sleeves.",
    shipping: "included",
    sizeStepUsd: 3,
    grades: [
      {
        id: "standard",
        label: "Standard",
        description: "Heavy-blend zip hoodie, embroidered.",
        lineName: "Embroidered zip hoodie jacket, Standard",
      },
      {
        id: "premium",
        label: "Premium",
        description: "Heavier fleece zip hoodie, embroidered.",
        lineName: "Embroidered zip hoodie jacket, Premium",
      },
    ],
    placements: [
      {
        id: "front",
        label: "1-sided (front)",
        description: "Embroidery on the front.",
        prices: {
          standard: { qty1: 52, qty12: 51, qty24: 50 },
          premium: { qty1: 66, qty12: 65, qty24: 64 },
        },
      },
      {
        id: "both",
        label: "2-sided (front + back)",
        description: "Embroidery on the front and the back.",
        prices: {
          standard: { qty1: 60, qty12: 59, qty24: 58 },
          premium: { qty1: 75, qty12: 74, qty24: 73 },
        },
      },
      {
        id: "sleeves",
        label: "2-sided + both sleeves",
        description: "Embroidery on the front, the back, and both sleeves.",
        prices: {
          standard: { qty1: 78, qty12: 77, qty24: 76 },
          premium: { qty1: 94, qty12: 93, qty24: 92 },
        },
      },
    ],
  },
  {
    kind: "priced",
    id: "mugs",
    groupId: "mugs",
    name: "Ceramic mug",
    summary: "White ceramic mug with one logo. 11 oz or 15 oz.",
    shipping: "included",
    grades: [
      {
        id: "standard",
        label: "Standard",
        description: "11 oz white ceramic mug.",
        lineName: "11 oz white ceramic mug",
      },
      {
        id: "premium",
        label: "Premium",
        description: "15 oz white ceramic mug.",
        lineName: "15 oz white ceramic mug",
      },
    ],
    placements: [
      {
        id: "logo",
        label: "1 logo",
        description: "One logo on the mug.",
        prices: {
          standard: { qty1: 14, qty12: 13, qty24: 12 },
          premium: { qty1: 17, qty12: 16, qty24: 15 },
        },
      },
    ],
  },
  {
    kind: "priced",
    id: "hats",
    groupId: "hats",
    name: "Hat",
    summary: "One embroidered logo. Dad hat or snapback trucker cap.",
    shipping: "included",
    grades: [
      {
        id: "standard",
        label: "Standard",
        description: "Embroidered dad hat.",
        lineName: "Embroidered dad hat",
      },
      {
        id: "premium",
        label: "Premium",
        description: "Embroidered snapback trucker cap.",
        lineName: "Embroidered snapback trucker cap",
      },
    ],
    placements: [
      {
        id: "logo",
        label: "1 logo",
        description: "One embroidered logo on the front.",
        prices: {
          standard: { qty1: 28, qty12: 24, qty24: 23 },
          premium: { qty1: 32, qty12: 28, qty24: 27 },
        },
      },
    ],
  },
  {
    kind: "pack",
    id: "stickers",
    groupId: "stickers",
    name: "Die-cut vinyl stickers",
    summary: "Glossy laminated die-cut stickers in packs of 10, 50, or 100.",
    shipping: "included",
    packs: [
      { id: "10", count: 10, price: 36, label: "10 stickers" },
      { id: "50", count: 50, price: 48, label: "50 stickers" },
      { id: "100", count: 100, price: 68, label: "100 stickers" },
    ],
  },
  {
    kind: "choice",
    id: "decal-4in",
    groupId: "decals",
    name: "4-inch custom decal",
    summary: "A 4-inch custom decal, printed by OG Productions. $5 each.",
    shipping: "confirmed-on-quote",
    options: [
      {
        id: "each",
        label: "Each",
        price: 5,
        priceLabel: "Each",
        countLabel: "Number of decals",
      },
    ],
  },
  {
    kind: "choice",
    id: "bumpers",
    groupId: "decals",
    name: "Bumper sticker",
    summary: "One design, printed by OG Productions. $10 for a single or $30 for a 4-pack.",
    shipping: "confirmed-on-quote",
    options: [
      {
        id: "single",
        label: "Single",
        price: 10,
        priceLabel: "Single",
        countLabel: "Number of singles",
      },
      {
        id: "four",
        label: "4-pack",
        price: 30,
        priceLabel: "4-pack",
        countLabel: "Number of 4-packs",
      },
    ],
  },
  {
    kind: "choice",
    id: "door-decals",
    groupId: "decals",
    name: "Car door decals",
    summary: "One design, printed by OG Productions. $25 for a single or $40 for a pair.",
    shipping: "confirmed-on-quote",
    options: [
      {
        id: "single",
        label: "Single",
        price: 25,
        priceLabel: "Single",
        countLabel: "Number of singles",
      },
      {
        id: "pair",
        label: "Pair",
        price: 40,
        priceLabel: "Pair",
        countLabel: "Number of pairs",
      },
    ],
  },
  {
    kind: "pair",
    id: "magnets",
    groupId: "signs",
    name: "Vehicle magnetic door signs",
    summary: "A pair of 9×12 inch magnetic door signs.",
    pairPrice: 25,
    sizeLabel: "9×12 inch pair",
    shipping: "confirmed-on-quote",
  },
];

export const gallery: GalleryImage[] = [
  {
    id: "tshirt-og",
    groupId: "shirts",
    src: "/mockups/tshirt-og.jpg",
    alt: "White t-shirt with the OG Productions wave and pine logo and the words Florence, Oregon.",
    caption: "OG Productions sample on a t-shirt.",
    width: 1024,
    height: 1024,
    kind: "photo",
  },
  {
    id: "tshirt-yourlogo",
    groupId: "shirts",
    src: "/mockups/tshirt-yourlogo.jpg",
    alt: "Heather gray t-shirt with a dashed placement area reading Your Logo Here and Your Brand Here.",
    caption: "Your Logo Here on a t-shirt.",
    width: 1024,
    height: 1024,
    kind: "photo",
  },
  {
    id: "jacket-og",
    groupId: "jackets",
    src: "/mockups/jacket-og.jpg",
    alt: "Navy zip hoodie shown from the front with a chest logo and sleeve lettering, and from the back with a coastal scene.",
    caption: "OG Productions zip hoodie, front, back, and sleeve.",
    width: 1152,
    height: 864,
    kind: "photo",
  },
  {
    id: "jacket-yourbrand",
    groupId: "jackets",
    src: "/mockups/jacket-yourbrand.jpg",
    alt: "Black zip hoodie with Your Logo Here on the chest, Your Brand Here down the sleeve, and a large back placement.",
    caption: "Your Brand Here on a zip hoodie.",
    width: 1152,
    height: 864,
    kind: "photo",
  },
  {
    id: "hat-og",
    groupId: "hats",
    src: "/mockups/hat-og.jpg",
    alt: "Black snapback trucker hat embroidered with the OG Productions logo and Florence, Oregon.",
    caption: "OG Productions embroidered snapback trucker.",
    width: 1024,
    height: 1024,
    kind: "photo",
  },
  {
    id: "mug-yourlogo",
    groupId: "mugs",
    src: "/mockups/mug-yourlogo.jpg",
    alt: "White ceramic mug with a dashed area reading Your Logo Here and Your Brand Here.",
    caption: "Your Logo Here on a ceramic mug.",
    width: 1024,
    height: 1024,
    kind: "photo",
  },
  {
    id: "mug-og",
    groupId: "mugs",
    src: "/mockups/mug-og.svg",
    alt: "Illustration of a white mug with the OG Productions mark.",
    caption: "Placement guide: one OG Productions logo on a mug.",
    width: 1024,
    height: 1024,
    kind: "guide",
  },
  {
    id: "hat-yours",
    groupId: "hats",
    src: "/mockups/hat-yours.svg",
    alt: "Illustration of a dad hat with a Your Logo Here placement on the front.",
    caption: "Placement guide: one logo on a dad hat.",
    width: 1024,
    height: 1024,
    kind: "guide",
  },
  {
    id: "sticker-og",
    groupId: "stickers",
    src: "/mockups/sticker-og.svg",
    alt: "Illustration of a die-cut sticker with the OG Productions mark.",
    caption: "Placement guide: OG Productions die-cut sticker.",
    width: 1024,
    height: 1024,
    kind: "guide",
  },
  {
    id: "sticker-yours",
    groupId: "stickers",
    src: "/mockups/sticker-yours.svg",
    alt: "Illustration of a die-cut sticker with a Your Logo Here placement.",
    caption: "Placement guide: Your Logo Here on a die-cut sticker.",
    width: 1024,
    height: 1024,
    kind: "guide",
  },
  {
    id: "magnet-og",
    groupId: "signs",
    src: "/mockups/magnet-og.svg",
    alt: "Illustration of a 9 by 12 inch magnetic door sign with the OG Productions mark.",
    caption: "Placement guide: 9×12 inch magnetic door sign.",
    width: 1024,
    height: 1024,
    kind: "guide",
  },
  {
    id: "magnet-yours",
    groupId: "signs",
    src: "/mockups/magnet-yours.svg",
    alt: "Illustration of a 9 by 12 inch magnetic door sign with a Your Logo Here placement.",
    caption: "Placement guide: Your Logo Here on a 9×12 magnet.",
    width: 1024,
    height: 1024,
    kind: "guide",
  },
  {
    id: "decal-og",
    groupId: "decals",
    src: "/mockups/decal-og.svg",
    alt: "Illustration of a car door decal with the OG Productions mark.",
    caption: "Placement guide: OG Productions car door decal.",
    width: 1024,
    height: 1024,
    kind: "guide",
  },
  {
    id: "decal-yours",
    groupId: "decals",
    src: "/mockups/decal-yours.svg",
    alt: "Illustration of a car door decal with a Your Brand Here placement.",
    caption: "Placement guide: Your Brand Here on a car door decal.",
    width: 1024,
    height: 1024,
    kind: "guide",
  },
];

export const featured: FeaturedCategory[] = [
  {
    id: "shirts",
    title: "Screen Printed Shirts",
    text: "Classic and softer tees, screen printed on the front or on both sides.",
    href: "/merch/catalog#shirts",
    image: "/mockups/tshirt-og.jpg",
    alt: "White t-shirt with the OG Productions logo.",
    width: 1024,
    height: 1024,
    wide: true,
  },
  {
    id: "jackets",
    title: "Screen Printed Jackets",
    text: "Zip hoodies, screen printed with a front logo, a back print, and sleeve marks.",
    href: "/merch/catalog#jackets",
    image: "/mockups/jacket-og.jpg",
    alt: "Navy OG Productions zip hoodie from the front and the back.",
    width: 1152,
    height: 864,
    wide: true,
  },
  {
    id: "embroidered-shirts",
    title: "Embroidered Shirts",
    text: "Classic and softer tees with an embroidered logo on the front or on both sides.",
    href: "/merch/catalog#embroidered-shirts",
    image: "/mockups/tshirt-yourlogo.jpg",
    alt: "T-shirt with a Your Logo Here placement.",
    width: 1024,
    height: 1024,
  },
  {
    id: "embroidered-jackets",
    title: "Embroidered Jackets",
    text: "Zip hoodies with an embroidered front logo, back logo, and sleeve marks.",
    href: "/merch/catalog#embroidered-jackets",
    image: "/mockups/jacket-yourbrand.jpg",
    alt: "Zip hoodie with a Your Brand Here placement.",
    width: 1152,
    height: 864,
  },
  {
    id: "mugs",
    title: "Mugs & Cups",
    text: "11 oz and 15 oz white ceramic mugs, one logo each.",
    href: "/merch/catalog#mugs",
    image: "/mockups/mug-yourlogo.jpg",
    alt: "White ceramic mug with a Your Logo Here placement.",
    width: 1024,
    height: 1024,
  },
  {
    id: "hats",
    title: "Hats",
    text: "Embroidered dad hats and snapback trucker caps.",
    href: "/merch/catalog#hats",
    image: "/mockups/hat-og.jpg",
    alt: "Black snapback trucker hat with the OG Productions logo.",
    width: 1024,
    height: 1024,
  },
  {
    id: "stickers",
    title: "Stickers & Vehicle Signs",
    text: "Die-cut packs, custom decals, bumper stickers, and magnetic door signs.",
    href: "/merch/catalog#stickers",
    image: "/mockups/signs-feature.svg",
    alt: "Illustration of a die-cut sticker and a vehicle door sign.",
    width: 1024,
    height: 1024,
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export function productsInGroup(groupId: string): Product[] {
  return products.filter((product) => product.groupId === groupId);
}

export function photosFor(groupId: string): GalleryImage[] {
  return gallery.filter((item) => item.groupId === groupId && item.kind === "photo");
}

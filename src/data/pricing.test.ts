import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import {
  SLOGAN,
  business,
  featured,
  gallery,
  products,
  type PricedProduct,
} from "./catalog.ts";
import {
  describeLine,
  emptySizes,
  formatEstimate,
  money,
  tierLabel,
  unitPrice,
  type SizeCounts,
} from "./pricing.ts";

const root = process.cwd();

function priced(id: string): PricedProduct {
  const product = products.find((item) => item.id === id);
  assert.ok(product && product.kind === "priced");
  return product;
}

function sizes(partial: Partial<SizeCounts> = {}): SizeCounts {
  return { ...emptySizes(), ...partial };
}

function total(line: Parameters<typeof describeLine>[0]): number {
  const result = describeLine(line);
  assert.equal(result.ok, true);
  if (!result.ok) throw new Error("unreachable");
  return result.value.productTotal;
}

describe("verified retail prices", () => {
  it("matches the customer price sheet", () => {
    const expectPrice = (
      id: string,
      grade: "standard" | "premium",
      placement: string,
      prices: [number, number, number],
    ) => {
      const product = priced(id);
      const row = product.placements.find((item) => item.id === placement);
      assert.ok(row);
      assert.deepEqual(
        [row.prices[grade].qty1, row.prices[grade].qty12, row.prices[grade].qty24],
        prices,
      );
    };

    expectPrice("shirts", "standard", "front", [16, 15, 15]);
    expectPrice("shirts", "standard", "both", [24, 23, 23]);
    expectPrice("shirts", "premium", "front", [20, 19, 18]);
    expectPrice("shirts", "premium", "both", [27, 26, 26]);

    expectPrice("jackets", "standard", "front", [38, 37, 36]);
    expectPrice("jackets", "standard", "both", [45, 44, 43]);
    expectPrice("jackets", "standard", "sleeves", [61, 60, 59]);
    expectPrice("jackets", "premium", "front", [52, 51, 50]);
    expectPrice("jackets", "premium", "both", [60, 59, 58]);
    expectPrice("jackets", "premium", "sleeves", [76, 75, 74]);

    expectPrice("mugs", "standard", "logo", [14, 13, 13]);
    expectPrice("mugs", "premium", "logo", [17, 16, 16]);
    expectPrice("hats", "standard", "logo", [28, 24, 23]);
    expectPrice("hats", "premium", "logo", [32, 28, 27]);

    const stickers = products.find((item) => item.id === "stickers");
    assert.ok(stickers && stickers.kind === "pack");
    assert.deepEqual(
      stickers.packs.map((pack) => [pack.count, pack.price]),
      [
        [10, 36],
        [50, 48],
        [100, 68],
      ],
    );

    const fourInch = products.find((item) => item.id === "decal-4in");
    const bumpers = products.find((item) => item.id === "bumpers");
    const doorDecals = products.find((item) => item.id === "door-decals");
    assert.ok(fourInch && fourInch.kind === "choice");
    assert.deepEqual(
      fourInch.options.map((option) => [option.id, option.price]),
      [["each", 5]],
    );
    assert.ok(bumpers && bumpers.kind === "choice");
    assert.deepEqual(
      bumpers.options.map((option) => [option.id, option.price]),
      [
        ["single", 10],
        ["four", 30],
      ],
    );
    assert.ok(doorDecals && doorDecals.kind === "choice");
    assert.deepEqual(
      doorDecals.options.map((option) => [option.id, option.price]),
      [
        ["single", 25],
        ["pair", 40],
      ],
    );

    const magnets = products.find((item) => item.id === "magnets");
    assert.ok(magnets && magnets.kind === "pair" && magnets.pairPrice === 25);
    assert.equal(magnets.shipping, "confirmed-on-quote");
    assert.equal(fourInch.shipping, "confirmed-on-quote");
    assert.equal(bumpers.shipping, "confirmed-on-quote");
    assert.equal(doorDecals.shipping, "confirmed-on-quote");
    assert.equal(
      products.some((item) => item.id === "decals"),
      false,
    );
    assert.equal(priced("shirts").sizeStepUsd, 3);
    assert.equal(priced("jackets").sizeStepUsd, 3);
    assert.equal(priced("mugs").sizeStepUsd, undefined);
    assert.equal(priced("hats").sizeStepUsd, undefined);
  });

  it("uses quantity breaks at 12 and 24", () => {
    const front = priced("shirts").placements[0];
    assert.ok(front);
    assert.equal(unitPrice(front.prices.standard, 1), 16);
    assert.equal(unitPrice(front.prices.standard, 11), 16);
    assert.equal(unitPrice(front.prices.standard, 12), 15);
    assert.equal(unitPrice(front.prices.standard, 23), 15);
    assert.equal(unitPrice(front.prices.standard, 24), 15);
    assert.equal(tierLabel(11), "1–11");
    assert.equal(tierLabel(12), "12–23");
    assert.equal(tierLabel(24), "24+");
  });

  it("adds $3 per size step on shirts and jackets", () => {
    assert.equal(
      total({
        kind: "priced",
        productId: "shirts",
        gradeId: "standard",
        placementId: "front",
        qty: 12,
        sizes: sizes({ xl2: 2 }),
      }),
      186,
    );
    assert.equal(
      total({
        kind: "priced",
        productId: "shirts",
        gradeId: "standard",
        placementId: "front",
        qty: 1,
        sizes: sizes({ xl3: 1 }),
      }),
      22,
    );
    assert.equal(
      total({
        kind: "priced",
        productId: "shirts",
        gradeId: "standard",
        placementId: "front",
        qty: 1,
        sizes: sizes({ xl4: 1 }),
      }),
      25,
    );
    assert.equal(
      total({
        kind: "priced",
        productId: "jackets",
        gradeId: "premium",
        placementId: "sleeves",
        qty: 24,
        sizes: sizes({ xl2: 1 }),
      }),
      24 * 74 + 3,
    );
  });

  it("rejects extended sizes that exceed the quantity", () => {
    const result = describeLine({
      kind: "priced",
      productId: "shirts",
      gradeId: "standard",
      placementId: "front",
      qty: 2,
      sizes: sizes({ xl2: 3 }),
    });
    assert.equal(result.ok, false);
  });

  it("prices sticker packs, in-house decals, and vehicle pairs", () => {
    assert.equal(
      total({ kind: "pack", productId: "stickers", packId: "10", packCount: 2 }),
      72,
    );
    assert.equal(
      total({ kind: "pack", productId: "stickers", packId: "50", packCount: 1 }),
      48,
    );
    assert.equal(
      total({ kind: "pack", productId: "stickers", packId: "100", packCount: 1 }),
      68,
    );
    assert.equal(
      total({ kind: "choice", productId: "decal-4in", optionId: "each", optionCount: 3 }),
      15,
    );
    assert.equal(
      total({ kind: "choice", productId: "bumpers", optionId: "single", optionCount: 2 }),
      20,
    );
    assert.equal(
      total({ kind: "choice", productId: "bumpers", optionId: "four", optionCount: 2 }),
      60,
    );
    assert.equal(
      total({ kind: "choice", productId: "door-decals", optionId: "single", optionCount: 1 }),
      25,
    );
    assert.equal(
      total({ kind: "choice", productId: "door-decals", optionId: "pair", optionCount: 2 }),
      80,
    );
    assert.equal(total({ kind: "pair", productId: "magnets", pairs: 2 }), 50);

    const magnet = formatEstimate({ kind: "pair", productId: "magnets", pairs: 1 });
    assert.equal(magnet.ok, true);
    if (magnet.ok) {
      assert.match(magnet.value.block, /confirmed on the quote/i);
      assert.doesNotMatch(magnet.value.block, /shipping included/i);
    }

    const bumper = formatEstimate({
      kind: "choice",
      productId: "bumpers",
      optionId: "four",
      optionCount: 1,
    });
    assert.equal(bumper.ok, true);
    if (bumper.ok) {
      assert.match(bumper.value.block, /\$30/);
      assert.match(bumper.value.heading, /4-pack/);
    }
  });

  it("keeps the slogan, owner, and mockup files", () => {
    assert.equal(SLOGAN, "Any idea, any item, anything, anywhere");
    assert.equal(business.owner, "Thomas Penacho");
    assert.equal(business.place, "Florence, Oregon");
    assert.equal(business.email, "thomas.penacho@gmail.com");
    assert.equal(money(1200), "$1,200");

    for (const image of [...gallery, ...featured.map((item) => ({ src: item.image }))]) {
      const relative = image.src.replace(/^\//, "");
      assert.equal(existsSync(join(root, "public", relative)), true, image.src);
    }
  });

  it("does not leak internal pricing language", () => {
    const chunks: string[] = [SLOGAN, business.email, business.owner];
    const walk = (value: unknown) => {
      if (typeof value === "string") chunks.push(value);
      else if (Array.isArray(value)) value.forEach(walk);
      else if (value && typeof value === "object") Object.values(value).forEach(walk);
    };
    walk(products);
    walk(gallery);
    walk(featured);

    for (const product of products) {
      if (product.kind === "priced") {
        for (const grade of product.grades) {
          for (const placement of product.placements) {
            const estimate = formatEstimate({
              kind: "priced",
              productId: product.id,
              gradeId: grade.id,
              placementId: placement.id,
              qty: 12,
              sizes: emptySizes(),
            });
            if (estimate.ok) chunks.push(estimate.value.block);
          }
        }
      }
      if (product.kind === "pack") {
        for (const pack of product.packs) {
          const estimate = formatEstimate({
            kind: "pack",
            productId: product.id,
            packId: pack.id,
            packCount: 1,
          });
          if (estimate.ok) chunks.push(estimate.value.block);
        }
      }
      if (product.kind === "pair") {
        const estimate = formatEstimate({ kind: "pair", productId: product.id, pairs: 1 });
        if (estimate.ok) chunks.push(estimate.value.block);
      }
      if (product.kind === "choice") {
        for (const option of product.options) {
          const estimate = formatEstimate({
            kind: "choice",
            productId: product.id,
            optionId: option.id,
            optionCount: 1,
          });
          if (estimate.ok) chunks.push(estimate.value.block);
        }
      }
    }

    const blob = chunks.join("\n").toLowerCase();
    const banned = [
      "printful",
      "printify",
      "stickerapp",
      "sticker mule",
      "stickermule",
      "buildasign",
      "gooten",
      "gildan",
      "bella",
      "yupoong",
      "richardson",
      "independent trading",
      "wholesale",
      "landed",
      "digitization",
      "squareup",
      "profit",
      "margin",
    ];
    for (const word of banned) {
      assert.equal(blob.includes(word), false, word);
    }
    assert.equal(/\$2 per|\+\$2\b|add \$2/.test(blob), false);
  });
});

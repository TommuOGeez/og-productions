import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import {
  SLOGAN,
  business,
  featured,
  gallery,
  groups,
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

    expectPrice("shirts", "standard", "front", [16, 15, 14]);
    expectPrice("shirts", "standard", "both", [24, 23, 22]);
    expectPrice("shirts", "premium", "front", [20, 19, 18]);
    expectPrice("shirts", "premium", "both", [27, 26, 25]);

    expectPrice("jackets", "standard", "front", [38, 37, 36]);
    expectPrice("jackets", "standard", "both", [45, 44, 43]);
    expectPrice("jackets", "standard", "sleeves", [61, 60, 59]);
    expectPrice("jackets", "premium", "front", [52, 51, 50]);
    expectPrice("jackets", "premium", "both", [60, 59, 58]);
    expectPrice("jackets", "premium", "sleeves", [76, 75, 74]);

    expectPrice("mugs", "standard", "logo", [14, 13, 12]);
    expectPrice("mugs", "premium", "logo", [17, 16, 15]);
    expectPrice("hats", "standard", "logo", [28, 24, 23]);
    expectPrice("hats", "premium", "logo", [32, 28, 27]);

    expectPrice("embroidered-shirts", "standard", "front", [26, 25, 24]);
    expectPrice("embroidered-shirts", "standard", "both", [36, 35, 34]);
    expectPrice("embroidered-shirts", "premium", "front", [30, 29, 28]);
    expectPrice("embroidered-shirts", "premium", "both", [40, 39, 38]);

    expectPrice("embroidered-jackets", "standard", "front", [52, 51, 50]);
    expectPrice("embroidered-jackets", "standard", "both", [60, 59, 58]);
    expectPrice("embroidered-jackets", "standard", "sleeves", [78, 77, 76]);
    expectPrice("embroidered-jackets", "premium", "front", [66, 65, 64]);
    expectPrice("embroidered-jackets", "premium", "both", [75, 74, 73]);
    expectPrice("embroidered-jackets", "premium", "sleeves", [94, 93, 92]);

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
    assert.equal(unitPrice(front.prices.standard, 24), 14);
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
    assert.equal(business.owner, "Tommy");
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

describe("screen printed and embroidered clothing", () => {
  const pricedProducts = () => products.filter((item): item is PricedProduct => item.kind === "priced");

  it("labels screen printed clothing and keeps embroidered clothing separate", () => {
    assert.match(priced("shirts").name, /screen printed/i);
    assert.match(priced("jackets").name, /screen printed/i);
    assert.equal(priced("shirts").groupId, "shirts");
    assert.equal(priced("jackets").groupId, "jackets");
    assert.match(priced("embroidered-shirts").name, /embroidered/i);
    assert.match(priced("embroidered-jackets").name, /embroidered/i);
    assert.notEqual(priced("embroidered-shirts").groupId, priced("shirts").groupId);
    assert.notEqual(priced("embroidered-jackets").groupId, priced("jackets").groupId);
    assert.match(groups.find((group) => group.id === "shirts")?.title ?? "", /screen printed/i);
    assert.match(groups.find((group) => group.id === "jackets")?.title ?? "", /screen printed/i);
    assert.match(groups.find((group) => group.id === "embroidered-shirts")?.title ?? "", /embroidered/i);
    assert.match(groups.find((group) => group.id === "embroidered-jackets")?.title ?? "", /embroidered/i);
    assert.match(priced("hats").summary, /embroidered/i);
  });

  it("prices embroidered clothing above the matching screen printed item", () => {
    for (const [screenId, embroideredId] of [
      ["shirts", "embroidered-shirts"],
      ["jackets", "embroidered-jackets"],
    ] as const) {
      const screen = priced(screenId);
      const embroidered = priced(embroideredId);
      for (const placement of screen.placements) {
        const match = embroidered.placements.find((item) => item.id === placement.id);
        assert.ok(match, placement.id);
        for (const grade of ["standard", "premium"] as const) {
          for (const tier of ["qty1", "qty12", "qty24"] as const) {
            assert.ok(
              match.prices[grade][tier] > placement.prices[grade][tier],
              `${embroideredId} ${grade} ${placement.id} ${tier}`,
            );
          }
        }
      }
    }
  });

  it("never gives two consecutive quantity tiers the same price", () => {
    for (const product of pricedProducts()) {
      for (const placement of product.placements) {
        for (const grade of ["standard", "premium"] as const) {
          const { qty1, qty12, qty24 } = placement.prices[grade];
          const label = `${product.id} ${grade} ${placement.id}`;
          assert.ok(qty12 < qty1, label);
          assert.ok(qty24 < qty12, label);
        }
      }
    }
  });
});

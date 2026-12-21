import {
  getProduct,
  type GradeId,
  type PricedProduct,
  type Product,
  type Shipping,
  type TierPrices,
} from "./catalog";

export const SIZE_STEPS = [
  { id: "xl2", label: "2XL", steps: 1 },
  { id: "xl3", label: "3XL", steps: 2 },
  { id: "xl4", label: "4XL", steps: 3 },
  { id: "xl5", label: "5XL", steps: 4 },
] as const;

export type SizeId = (typeof SIZE_STEPS)[number]["id"];
export type SizeCounts = Record<SizeId, number>;

export function emptySizes(): SizeCounts {
  return { xl2: 0, xl3: 0, xl4: 0, xl5: 0 };
}

export interface Selection {
  productId: string;
  gradeId: GradeId;
  placementId: string;
  qty: number;
  sizes: SizeCounts;
  packId: string;
  packCount: number;
  pairs: number;
  optionId: string;
  optionCount: number;
}

export type QuoteLine =
  | {
      kind: "priced";
      productId: string;
      gradeId: GradeId;
      placementId: string;
      qty: number;
      sizes: SizeCounts;
    }
  | {
      kind: "pack";
      productId: string;
      packId: string;
      packCount: number;
    }
  | {
      kind: "pair";
      productId: string;
      pairs: number;
    }
  | {
      kind: "choice";
      productId: string;
      optionId: string;
      optionCount: number;
    };

export interface LineQuote {
  heading: string;
  detail: string[];
  productTotal: number;
  shipping: Shipping;
  block: string;
}

export type LineResult = { ok: true; value: LineQuote } | { ok: false; error: string };

export const initialSelection: Selection = {
  productId: "shirts",
  gradeId: "standard",
  placementId: "front",
  qty: 12,
  sizes: emptySizes(),
  packId: "50",
  packCount: 1,
  pairs: 1,
  optionId: "each",
  optionCount: 1,
};

export function money(dollars: number): string {
  const rounded = Math.round(dollars);
  const sign = rounded < 0 ? "-" : "";
  const digits = Math.abs(rounded).toString();
  const withCommas = digits.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `${sign}$${withCommas}`;
}

export function tierKey(qty: number): keyof TierPrices {
  if (qty >= 24) return "qty24";
  if (qty >= 12) return "qty12";
  return "qty1";
}

export function tierLabel(qty: number): string {
  if (qty >= 24) return "24+";
  if (qty >= 12) return "12–23";
  return "1–11";
}

export function unitPrice(prices: TierPrices, qty: number): number {
  return prices[tierKey(qty)];
}

export function sizeStepNote(stepUsd: number): string {
  return `Sizes 2XL and up add ${money(stepUsd)} per size step on this item: 2XL +${money(stepUsd)}, 3XL +${money(stepUsd * 2)}, 4XL +${money(stepUsd * 3)}, and 5XL +${money(stepUsd * 4)}.`;
}

export function shippingNote(shipping: Shipping): string {
  return shipping === "included"
    ? "Shipping included"
    : "Shipping confirmed on the quote";
}

function whole(value: number, min: number, max: number): boolean {
  return Number.isInteger(value) && value >= min && value <= max;
}

function copySizes(sizes: SizeCounts): SizeCounts {
  return {
    xl2: sizes.xl2,
    xl3: sizes.xl3,
    xl4: sizes.xl4,
    xl5: sizes.xl5,
  };
}

export function normalizeSelection(selection: Selection): Selection {
  const product = getProduct(selection.productId) ?? getProduct("shirts");
  const next: Selection = {
    ...selection,
    productId: product?.id ?? "shirts",
    sizes: copySizes(selection.sizes),
  };

  if (product?.kind === "priced") {
    const grade = product.grades.some((item) => item.id === next.gradeId)
      ? next.gradeId
      : product.grades[0]?.id ?? "standard";
    const placement = product.placements.some((item) => item.id === next.placementId)
      ? next.placementId
      : product.placements[0]?.id ?? "front";
    next.gradeId = grade;
    next.placementId = placement;
    for (const step of SIZE_STEPS) {
      const count = next.sizes[step.id];
      next.sizes[step.id] = Number.isFinite(count) ? Math.max(0, Math.floor(count)) : 0;
    }
    next.qty = Number.isFinite(next.qty) ? Math.floor(next.qty) : 0;
  }

  if (product?.kind === "pack") {
    const pack = product.packs.some((item) => item.id === next.packId)
      ? next.packId
      : product.packs[0]?.id ?? "50";
    next.packId = pack;
    next.packCount = Number.isFinite(next.packCount) ? Math.floor(next.packCount) : 0;
  }

  if (product?.kind === "pair") {
    next.pairs = Number.isFinite(next.pairs) ? Math.floor(next.pairs) : 0;
  }

  if (product?.kind === "choice") {
    const option = product.options.some((item) => item.id === next.optionId)
      ? next.optionId
      : product.options[0]?.id ?? "each";
    next.optionId = option;
    next.optionCount = Number.isFinite(next.optionCount) ? Math.floor(next.optionCount) : 0;
  }

  return next;
}

export function selectionToLine(selection: Selection): QuoteLine {
  const product = getProduct(selection.productId);
  if (product?.kind === "pack") {
    return {
      kind: "pack",
      productId: product.id,
      packId: selection.packId,
      packCount: selection.packCount,
    };
  }
  if (product?.kind === "pair") {
    return { kind: "pair", productId: product.id, pairs: selection.pairs };
  }
  if (product?.kind === "choice") {
    return {
      kind: "choice",
      productId: product.id,
      optionId: selection.optionId,
      optionCount: selection.optionCount,
    };
  }
  return {
    kind: "priced",
    productId: selection.productId,
    gradeId: selection.gradeId,
    placementId: selection.placementId,
    qty: selection.qty,
    sizes: copySizes(selection.sizes),
  };
}

function sizeCount(sizes: SizeCounts): number {
  return SIZE_STEPS.reduce((sum, step) => sum + sizes[step.id], 0);
}

function describePriced(product: PricedProduct, line: Extract<QuoteLine, { kind: "priced" }>): LineResult {
  if (!whole(line.qty, 1, 999)) {
    return { ok: false, error: "Enter a quantity from 1 to 999." };
  }

  const grade = product.grades.find((item) => item.id === line.gradeId);
  const placement = product.placements.find((item) => item.id === line.placementId);
  if (!grade || !placement) {
    return { ok: false, error: "That option is not on the catalog." };
  }

  for (const step of SIZE_STEPS) {
    if (!whole(line.sizes[step.id], 0, 999)) {
      return { ok: false, error: "Size counts need to be whole numbers." };
    }
  }

  const extended = sizeCount(line.sizes);
  if (product.sizeStepUsd && extended > line.qty) {
    return {
      ok: false,
      error: "Extended sizes are part of the quantity, so they cannot add up to more than the quantity.",
    };
  }

  const each = unitPrice(placement.prices[grade.id], line.qty);
  const base = each * line.qty;
  let surcharge = 0;
  const sizeLines: string[] = [];

  if (product.sizeStepUsd) {
    for (const step of SIZE_STEPS) {
      const count = line.sizes[step.id];
      if (count === 0) continue;
      const perPiece = step.steps * product.sizeStepUsd;
      const row = count * perPiece;
      surcharge += row;
      sizeLines.push(`${count} × ${step.label} at +${money(perPiece)} = ${money(row)}`);
    }
  }

  const productTotal = base + surcharge;
  const noun = line.qty === 1 ? "item" : "items";
  const detail = [
    `${line.qty} ${noun} at ${money(each)} each (${tierLabel(line.qty)}) = ${money(base)}`,
    ...sizeLines,
    `Line total: ${money(productTotal)}`,
    shippingNote(product.shipping),
  ];
  const heading = `${grade.lineName} — ${placement.label}`;

  return {
    ok: true,
    value: {
      heading,
      detail,
      productTotal,
      shipping: product.shipping,
      block: [heading, ...detail].join("\n"),
    },
  };
}

export function describeLine(line: QuoteLine): LineResult {
  const product: Product | undefined = getProduct(line.productId);
  if (!product || product.kind !== line.kind) {
    return { ok: false, error: "That item is not on the catalog." };
  }

  if (product.kind === "priced" && line.kind === "priced") {
    return describePriced(product, line);
  }

  if (product.kind === "pack" && line.kind === "pack") {
    const pack = product.packs.find((item) => item.id === line.packId);
    if (!pack) return { ok: false, error: "Choose a sticker pack." };
    if (!whole(line.packCount, 1, 100)) {
      return { ok: false, error: "Enter a pack count from 1 to 100." };
    }
    const productTotal = pack.price * line.packCount;
    const heading = `${product.name} — ${pack.label}`;
    const detail = [
      `${line.packCount} × ${money(pack.price)} per pack = ${money(productTotal)}`,
      `Line total: ${money(productTotal)}`,
      shippingNote(product.shipping),
    ];
    return {
      ok: true,
      value: {
        heading,
        detail,
        productTotal,
        shipping: product.shipping,
        block: [heading, ...detail].join("\n"),
      },
    };
  }

  if (product.kind === "pair" && line.kind === "pair") {
    if (!whole(line.pairs, 1, 50)) {
      return { ok: false, error: "Enter a pair count from 1 to 50." };
    }
    const productTotal = product.pairPrice * line.pairs;
    const heading = `${product.name} — ${product.sizeLabel}`;
    const pairWord = line.pairs === 1 ? "pair" : "pairs";
    const detail = [
      `${line.pairs} ${pairWord} at ${money(product.pairPrice)} = ${money(productTotal)}`,
      `Product total: ${money(productTotal)}`,
      "Shipping is confirmed on the quote and is not included in this figure.",
    ];
    return {
      ok: true,
      value: {
        heading,
        detail,
        productTotal,
        shipping: product.shipping,
        block: [heading, ...detail].join("\n"),
      },
    };
  }

  if (product.kind === "choice" && line.kind === "choice") {
    const option = product.options.find((item) => item.id === line.optionId);
    if (!option) return { ok: false, error: "Choose an option for this item." };
    if (!whole(line.optionCount, 1, 999)) {
      return { ok: false, error: "Enter a quantity from 1 to 999." };
    }
    const productTotal = option.price * line.optionCount;
    const heading = `${product.name} — ${option.label}`;
    const detail = [
      `${line.optionCount} × ${money(option.price)} (${option.priceLabel}) = ${money(productTotal)}`,
      `Product total: ${money(productTotal)}`,
      product.shipping === "included"
        ? "Shipping included"
        : "Shipping is confirmed on the quote and is not included in this figure.",
    ];
    return {
      ok: true,
      value: {
        heading,
        detail,
        productTotal,
        shipping: product.shipping,
        block: [heading, ...detail].join("\n"),
      },
    };
  }

  return { ok: false, error: "That item is not on the catalog." };
}

export function formatEstimate(line: QuoteLine): LineResult {
  const described = describeLine(line);
  if (!described.ok) return described;

  const product = getProduct(line.productId);
  const closing = [
    "",
    "Estimate from the OG Productions catalog.",
    described.value.shipping === "included"
      ? "Shipping is included in the figure above."
      : "Shipping for this item is confirmed on the quote and is not included above.",
  ];
  if (product?.kind === "priced" && product.sizeStepUsd) {
    closing.push(sizeStepNote(product.sizeStepUsd));
  }
  closing.push("This is an estimate. The invoice is the final amount after the mockup is approved.");

  return {
    ok: true,
    value: {
      ...described.value,
      block: [described.value.block, ...closing].join("\n"),
    },
  };
}

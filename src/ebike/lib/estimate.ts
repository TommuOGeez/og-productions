import {
  getBikeType,
  getServiceItem,
  pricingDisclaimer,
  serviceCategories,
  type BikeType,
  type DiagnosticGroup,
  type ServiceCategoryId,
} from "../data/services";
import { formatMoney, roundToFive } from "./format";

export type EstimateLine = {
  id: string;
  label: string;
  amount: number;
  detail?: string;
};

export type Estimate = {
  lines: EstimateLine[];
  notes: string[];
  low: number;
  high: number;
  bike: BikeType;
  categoryIds: ServiceCategoryId[];
};

type Priced = NonNullable<ReturnType<typeof getServiceItem>>;

function joinNames(names: string[]): string {
  if (names.length <= 1) return names[0] ?? "";
  if (names.length === 2) return `${names[0]} and ${names[1]}`;
  return `${names.slice(0, -1).join(", ")}, and ${names[names.length - 1]}`;
}

function catalogOrder(a: Priced, b: Priced): number {
  const categoryDelta =
    serviceCategories.findIndex((category) => category.id === a.category.id) -
    serviceCategories.findIndex((category) => category.id === b.category.id);
  if (categoryDelta !== 0) return categoryDelta;
  return (
    a.category.items.findIndex((item) => item.id === a.item.id) -
    b.category.items.findIndex((item) => item.id === b.item.id)
  );
}

function lineAmount(entry: Priced, bike: BikeType): EstimateLine {
  const heavier = entry.item.fatLabor !== undefined && bike.id !== "standard";
  let amount = entry.item.startingLabor;
  let detail: string | undefined;

  if (heavier && entry.item.fatLabor !== undefined) {
    amount = entry.item.fatLabor;
    detail = "Heavier-wheel labor rate";
  } else if (entry.category.id !== "custom" && bike.multiplier !== 1) {
    amount = Math.round(entry.item.startingLabor * bike.multiplier);
    const percent = Math.round((bike.multiplier - 1) * 100);
    detail = `Includes ${percent}% extra labor for this bike type`;
  }

  if (entry.item.unit) {
    detail = detail ? `${entry.item.unit}. ${detail}` : entry.item.unit;
  }

  const line: EstimateLine = {
    id: entry.item.id,
    label: entry.item.name,
    amount,
  };
  if (detail) line.detail = detail;
  return line;
}

export function startingPriceLabel(itemId: string, bikeId: string): string {
  const found = getServiceItem(itemId);
  if (!found) return "";
  const bike = getBikeType(bikeId);
  const heavier = found.item.fatLabor !== undefined && bike.id !== "standard";
  const amount =
    heavier && found.item.fatLabor !== undefined ? found.item.fatLabor : found.item.startingLabor;
  const fatNote =
    !heavier && found.item.fatLabor !== undefined
      ? ` · ${formatMoney(found.item.fatLabor)} fat/hub`
      : "";
  const unit = found.item.unit ? ` · ${found.item.unit}` : "";
  return `From ${formatMoney(amount)}${fatNote}${unit}`;
}

export function buildEstimate(bikeTypeId: string, itemIds: readonly string[]): Estimate | null {
  const bike = getBikeType(bikeTypeId);
  const selected: Priced[] = [];
  for (const id of new Set(itemIds)) {
    const found = getServiceItem(id);
    if (found) selected.push(found);
  }
  if (selected.length === 0) return null;

  const notes: string[] = [];
  const tuneupSelected = selected.some((entry) => entry.item.id === "tuneup");
  const droppedForTuneup = tuneupSelected
    ? selected.filter((entry) => entry.item.includedInTuneUp === true)
    : [];
  if (droppedForTuneup.length > 0) {
    const names = joinNames(droppedForTuneup.map((entry) => entry.item.name));
    const verb = droppedForTuneup.length === 1 ? "is" : "are";
    notes.push(`${names} ${verb} included in the full tune-up and not charged again.`);
  }
  const droppedIds = new Set(droppedForTuneup.map((entry) => entry.item.id));
  const afterTuneup = selected.filter((entry) => !droppedIds.has(entry.item.id));

  const grouped = new Map<DiagnosticGroup, Priced[]>();
  const standalone: Priced[] = [];
  for (const entry of afterTuneup) {
    const group = entry.item.diagnosticGroup;
    if (group) {
      const list = grouped.get(group) ?? [];
      list.push(entry);
      grouped.set(group, list);
    } else {
      standalone.push(entry);
    }
  }

  const winners: Priced[] = [];
  for (const [group, entries] of grouped) {
    const sorted = [...entries].sort((a, b) => b.item.startingLabor - a.item.startingLabor);
    const winner = sorted[0];
    if (!winner) continue;
    winners.push(winner);
    const covered = sorted.slice(1);
    if (covered.length > 0) {
      const names = joinNames(covered.map((entry) => entry.item.name));
      const verb = covered.length === 1 ? "is" : "are";
      const visit = group === "electrical" ? "electrical" : "battery";
      notes.push(
        `${names} ${verb} covered in the same ${visit} diagnostic visit, so only the higher rate is used.`,
      );
    }
  }

  const priced = [...winners, ...standalone].sort(catalogOrder);
  const lines = priced.map((entry) => lineAmount(entry, bike));
  const low = lines.reduce((sum, line) => sum + line.amount, 0);
  const customInstall = priced.some(
    (entry) => entry.category.id === "custom" && entry.item.variable === true,
  );
  const variable = priced.some((entry) => entry.item.variable === true);
  const spread = customInstall ? 0.5 : variable ? 0.35 : 0.15;
  let high = roundToFive(low * (1 + spread));
  if (high <= low) high = low + 5;

  const perBrake = priced.filter((entry) => entry.item.unit === "one brake");
  if (perBrake.length > 0) {
    notes.push(`${joinNames(perBrake.map((entry) => entry.item.name))}: labor is for one brake.`);
  }
  if (customInstall) {
    notes.push(
      "Custom installation labor is a starting point. The quote is confirmed after fitment is seen, and parts are listed before they are ordered.",
    );
  }
  notes.push("Parts are quoted separately.");

  return {
    lines,
    notes,
    low,
    high,
    bike,
    categoryIds: [...new Set(priced.map((entry) => entry.category.id))],
  };
}

export function estimateDetails(estimate: Estimate): string {
  const lines = estimate.lines.map((line) => {
    const extra = line.detail ? ` (${line.detail})` : "";
    return `- ${line.label}: ${formatMoney(line.amount)} starting labor${extra}`;
  });
  return [
    `Bike type: ${estimate.bike.label}`,
    "",
    "Selected on the estimate builder:",
    ...lines,
    "",
    `Rough labor range: ${formatMoney(estimate.low)}–${formatMoney(estimate.high)}`,
    "",
    ...estimate.notes.map((note) => `- ${note}`),
    "",
    pricingDisclaimer,
  ].join("\n");
}

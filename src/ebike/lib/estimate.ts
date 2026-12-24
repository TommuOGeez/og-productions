import {
  getBikeType,
  getServiceItem,
  laborTypeLabels,
  minimumServiceFee,
  pricingDisclaimer,
  rateLabel,
  serviceCategories,
  type BikeType,
  type DiagnosticGroup,
  type LaborType,
  type ServiceCategoryId,
} from "../data/services";

export type EstimateLine = {
  id: string;
  label: string;
  laborType: LaborType;
  /** "$30/hr", "$50/hr", or "Free". */
  rate: string;
  detail?: string;
};

export type Estimate = {
  lines: EstimateLine[];
  notes: string[];
  /** Hourly rates that apply to the selection, e.g. "Mechanical $30/hr". */
  rates: string[];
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

/** Rate shown next to a service in the estimate builder. Does not depend on bike type. */
export function startingPriceLabel(itemId: string, _bikeId?: string): string {
  const found = getServiceItem(itemId);
  if (!found) return "";
  const unit = found.item.unit ? ` · ${found.item.unit}` : "";
  const kind = found.item.laborType === "free" ? "" : `${laborTypeLabels[found.item.laborType]} · `;
  return `${kind}${rateLabel(found.item.laborType)}${unit}`;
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
    const sorted = [...entries].sort(catalogOrder);
    const winner = sorted[0];
    if (!winner) continue;
    winners.push(winner);
    const covered = sorted.slice(1);
    if (covered.length > 0) {
      const names = joinNames(covered.map((entry) => entry.item.name));
      const verb = covered.length === 1 ? "is" : "are";
      const visit = group === "electrical" ? "electrical" : "battery";
      notes.push(
        `${names} ${verb} covered in the same ${visit} diagnostic visit, so the time is billed once.`,
      );
    }
  }

  const priced = [...winners, ...standalone].sort(catalogOrder);
  const lines: EstimateLine[] = priced.map((entry) => {
    const line: EstimateLine = {
      id: entry.item.id,
      label: entry.item.name,
      laborType: entry.item.laborType,
      rate: rateLabel(entry.item.laborType),
    };
    const detail = [
      entry.item.laborType === "free" ? undefined : `${laborTypeLabels[entry.item.laborType]} labor`,
      entry.item.unit,
    ]
      .filter(Boolean)
      .join(". ");
    if (detail) line.detail = detail;
    return line;
  });

  const rates: string[] = [];
  for (const type of ["mechanical", "electrical"] as const) {
    if (priced.some((entry) => entry.item.laborType === type)) {
      rates.push(`${laborTypeLabels[type]} labor ${rateLabel(type)}`);
    }
  }
  if (priced.some((entry) => entry.item.laborType !== "free")) rates.push(`Minimum service fee: $${minimumServiceFee} for the first hour, no matter the time`);
  if (priced.some((entry) => entry.item.laborType === "free")) rates.push("Test ride: Free");
  if (priced.some((entry) => entry.item.id === "tuneup")) {
    notes.push("The test ride after a tune-up is free.");
  }
  if (priced.some((entry) => entry.item.variable === true)) {
    notes.push("Some of this work can take longer once the bike is on the stand. The hourly rate stays the same.");
  }

  const perBrake = priced.filter((entry) => entry.item.unit === "one brake");
  if (perBrake.length > 0) {
    notes.push(`${joinNames(perBrake.map((entry) => entry.item.name))}: labor is for one brake.`);
  }
  if (priced.some((entry) => entry.category.id === "custom" && entry.item.variable === true)) {
    notes.push(
      "Custom installation time is confirmed after fitment is seen, and parts are listed before they are ordered.",
    );
  }
  notes.push("Labor is billed for the time the work takes. Parts are quoted separately.");

  return {
    lines,
    notes,
    rates,
    bike,
    categoryIds: [...new Set(priced.map((entry) => entry.category.id))],
  };
}

export function estimateDetails(estimate: Estimate): string {
  const lines = estimate.lines.map((line) => {
    const extra = line.detail ? ` (${line.detail})` : "";
    return `- ${line.label}: ${line.rate}${extra}`;
  });
  return [
    `Bike type: ${estimate.bike.label}`,
    "",
    "Selected on the estimate builder:",
    ...lines,
    "",
    `Rates: ${estimate.rates.join(" · ")}`,
    "",
    ...estimate.notes.map((note) => `- ${note}`),
    "",
    pricingDisclaimer,
  ].join("\n");
}

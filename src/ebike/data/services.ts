/**
 * Flat hourly labor rates in US dollars. Parts are never included.
 * The rate card, home page, and estimate builder all read this file.
 */

export const pricingDisclaimer =
  "Mechanical labor is $30 per hour and electrical/electronic labor is $50 per hour, the same rate across every service of that kind. There is a $20 minimum service fee for the first hour, no matter how little time the work takes. Test rides are free. Parts are quoted separately. We confirm the estimate before any work begins.";

export type ServiceCategoryId =
  | "electrical"
  | "battery"
  | "tires"
  | "brakes"
  | "tuneup"
  | "custom"
  | "testride";

export type DiagnosticGroup = "electrical" | "battery";

export type LaborType = "mechanical" | "electrical" | "free";

export const laborRates: Record<LaborType, number> = {
  mechanical: 30,
  electrical: 50,
  free: 0,
};

/** Minimum service fee for the first hour, regardless of how little time the work takes. Does not apply to a free test ride on its own. */
export const minimumServiceFee = 20;


export const laborTypeLabels: Record<LaborType, string> = {
  mechanical: "Mechanical",
  electrical: "Electrical",
  free: "Test ride",
};

/** "$30/hr", "$50/hr", or "Free". */
export function rateLabel(laborType: LaborType): string {
  return laborType === "free" ? "Free" : "$" + laborRates[laborType] + "/hr";
}

export type ServiceItem = {
  id: string;
  name: string;
  summary: string;
  /** Symptom-style label used in the estimate builder. */
  builderLabel: string;
  /** Which flat hourly rate applies. */
  laborType: LaborType;
  kind: "diagnostic" | "repair";
  /** Diagnostics that share a visit are counted once. */
  diagnosticGroup?: DiagnosticGroup;
  /** Omitted from the total when the full tune-up is selected. */
  includedInTuneUp?: boolean;
  /** Scope often moves once the bike is on the stand. */
  variable?: boolean;
  /** Shown when the work is per brake, not per bike. */
  unit?: string;
};

export type ServiceCategory = {
  id: ServiceCategoryId;
  name: string;
  summary: string;
  items: ServiceItem[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "electrical",
    name: "Diagnostics & electrical troubleshooting",
    summary:
      "Most no-power and cut-out problems are a connector, a cutoff switch, or a controller — not a dead bike. Testing comes before parts.",
    items: [
      {
        id: "display-codes",
        name: "Display error codes",
        builderLabel: "Display shows an error code",
        summary: "Look up the code and confirm the sensor or connection behind it.",
        laborType: "electrical",
        kind: "diagnostic",
        diagnosticGroup: "electrical",
      },
      {
        id: "throttle-pas",
        name: "Throttle, PAS, and brake-cutoff faults",
        builderLabel: "Throttle, pedal assist, or brake cutoff is wrong",
        summary: "Find why assist dies, sticks, or ignores a brake lever.",
        laborType: "electrical",
        kind: "diagnostic",
        diagnosticGroup: "electrical",
      },
      {
        id: "controller-test",
        name: "Controller testing",
        builderLabel: "No power, cuts out, or a controller fault",
        summary: "Power-up and controller response, including the display when the bike has one.",
        laborType: "electrical",
        kind: "diagnostic",
        diagnosticGroup: "electrical",
      },
      {
        id: "wiring-repair",
        name: "Wiring harness repair",
        builderLabel: "Damaged wiring or a broken connector",
        summary:
          "Broken pins, crushed leads, and corroded plugs. Connectors and wire are parts, quoted before they are ordered.",
        laborType: "electrical",
        kind: "repair",
        variable: true,
      },
    ],
  },
  {
    id: "battery",
    name: "Battery & charging checks",
    summary:
      "A battery that will not charge is sometimes the charger, the port, or a protection cutoff. The check says which one before anyone talks about a new pack.",
    items: [
      {
        id: "charger-diag",
        name: "Charger diagnostics",
        builderLabel: "Charger light or output looks wrong",
        summary: "Confirm the charger is putting out the right voltage before blaming the battery.",
        laborType: "electrical",
        kind: "diagnostic",
        diagnosticGroup: "battery",
      },
      {
        id: "voltage-load",
        name: "Voltage and load check",
        builderLabel: "Battery dies early or will not take a charge",
        summary: "Resting voltage plus a load check, to see if the pack delivers power or only shows a full bar.",
        laborType: "electrical",
        kind: "diagnostic",
        diagnosticGroup: "battery",
      },
      {
        id: "connector-replace",
        name: "Connector replacement",
        builderLabel: "Battery or charger connector is damaged",
        summary: "Worn charge ports and discharge plugs. The new connector is parts, quoted before it is ordered.",
        laborType: "electrical",
        kind: "repair",
        variable: true,
      },
    ],
  },
  {
    id: "tires",
    name: "Tires, tubes & wheels",
    summary:
      "Flat repairs, tire swaps, and wheel truing, including fat tires and rear hub-motor wheels. All mechanical labor is the same hourly rate.",
    items: [
      {
        id: "flat",
        name: "Flat repair",
        builderLabel: "Flat tire",
        summary:
          "One wheel. Fat tires and rear hub-motor wheels can take longer because of the casing, connectors, and torque arms.",
        laborType: "mechanical",
        kind: "repair",
      },
      {
        id: "tire-swap",
        name: "Tire swap",
        builderLabel: "Replace a tire",
        summary: "Mount and seat a tire you bring, or one ordered for the bike.",
        laborType: "mechanical",
        kind: "repair",
      },
      {
        id: "truing",
        name: "Spoke and truing check",
        builderLabel: "Loose spokes or a wheel out of true",
        summary: "Loose or broken spokes and a true. A rim that is beyond truing is quoted before it is replaced.",
        laborType: "mechanical",
        kind: "repair",
        variable: true,
      },
    ],
  },
  {
    id: "brakes",
    name: "Brakes & drivetrain",
    summary:
      "Pads, cables, and hydraulic bleeds are done per brake. Chains, cassettes, and hangers are parts. All of it is mechanical labor at the flat hourly rate.",
    items: [
      {
        id: "brake-adjust",
        name: "Mechanical brake adjustment",
        builderLabel: "Mechanical brakes need a cable and alignment adjustment",
        summary: "Cable tension, rotor rub, and lever feel.",
        laborType: "mechanical",
        kind: "repair",
        includedInTuneUp: true,
      },
      {
        id: "pads",
        name: "Brake pad replacement",
        builderLabel: "Brake pad replacement",
        summary:
          "One brake. Pads are parts. A second brake adds its own labor time, confirmed in the estimate.",
        laborType: "mechanical",
        kind: "repair",
        unit: "one brake",
      },
      {
        id: "bleed",
        name: "Hydraulic brake bleed",
        builderLabel: "Hydraulic brake bleed",
        summary:
          "One brake. A standard bleed includes fluid. Leaking calipers or crushed lines are quoted before any further work.",
        laborType: "mechanical",
        kind: "repair",
        variable: true,
        unit: "one brake",
      },
      {
        id: "chain",
        name: "Chain",
        builderLabel: "Chain install",
        summary: "Size and install. The chain is parts.",
        laborType: "mechanical",
        kind: "repair",
      },
      {
        id: "cassette",
        name: "Cassette",
        builderLabel: "Cassette install",
        summary: "Removal and install. The cassette is parts. A worn freehub body is quoted separately.",
        laborType: "mechanical",
        kind: "repair",
      },
      {
        id: "derailleur",
        name: "Derailleur tuning",
        builderLabel: "Gears skip or the derailleur needs tuning",
        summary:
          "Indexing, limit screws, and a hanger alignment check. A bent hanger is parts, quoted if it needs replacing.",
        laborType: "mechanical",
        kind: "repair",
        includedInTuneUp: true,
      },
    ],
  },
  {
    id: "tuneup",
    name: "Full e-bike tune-up",
    summary:
      "One pass for safety and function, then a test ride. It is not a blank check for every worn part on the bike.",
    items: [
      {
        id: "tuneup",
        name: "Full e-bike tune-up",
        builderLabel: "Full safety tune-up",
        summary:
          "Safety bolt check, brake and gear tune, electrical connector inspection, tire pressure, and a test ride (the test ride is free). Mechanical labor at the flat hourly rate. It does not include a hydraulic bleed, new tires, pads, or internal controller repair. Those are quoted if the tune-up turns them up.",
        laborType: "mechanical",
        kind: "repair",
      },
    ],
  },
  {
    id: "custom",
    name: "Custom builds & conversions",
    summary:
      "A complete conversion is mechanical labor at the mechanical hourly rate, plus wiring labor at the electrical hourly rate, plus parts. The parts list is written down before anything is ordered.",
    items: [
      {
        id: "consult",
        name: "Build consult and system plan",
        builderLabel: "Plan a conversion or custom build",
        summary: "Motor type, controller match, battery fit, and a written parts list before anything is bought.",
        laborType: "electrical",
        kind: "diagnostic",
      },
      {
        id: "hub-setup",
        name: "Hub or brushed-motor setup",
        builderLabel: "Hub or brushed-motor install labor",
        summary:
          "Mechanical install of a kit: mounts, torque arms, and brake clearance. Mixed parts can take longer. Wiring is separate when the kit has no finished harness.",
        laborType: "mechanical",
        kind: "repair",
        variable: true,
      },
      {
        id: "mid-drive",
        name: "Mid-drive setup",
        builderLabel: "Mid-drive install labor",
        summary:
          "Mechanical install, including chainline and bottom-bracket fit. Parts and a mismatched kit are quoted before they are ordered.",
        laborType: "mechanical",
        kind: "repair",
        variable: true,
      },
      {
        id: "controller-wiring",
        name: "Controller and wiring",
        builderLabel: "Controller and wiring labor",
        summary:
          "Controller mount, harness, throttle, pedal assist, brake cutoffs, and display. A matched kit takes less time. A mixed build takes more.",
        laborType: "electrical",
        kind: "repair",
        variable: true,
      },
      {
        id: "custom-trouble",
        name: "Custom troubleshooting",
        builderLabel: "Unfinished or nonstandard build needs diagnosis",
        summary:
          "Nonstandard wiring, mixed-brand parts, or a conversion that was never finished. This is a diagnostic session, then a quote for the repair.",
        laborType: "electrical",
        kind: "diagnostic",
      },
    ],
  },
  {
    id: "testride",
    name: "Test rides",
    summary: "Test rides don't cost anything.",
    items: [
      {
        id: "test-ride",
        name: "Test ride",
        builderLabel: "Test ride",
        summary: "A test ride before or after the work, or on its own. Test rides are free.",
        laborType: "free",
        kind: "repair",
      },
    ],
  },
];

export const bikeTypes = [
  {
    id: "standard",
    label: "Standard e-bike",
    detail: "A typical hub-motor or mid-drive commuter.",
  },
  {
    id: "fat-cargo",
    label: "Fat-tire or cargo",
    detail: "Heavier wheels. Some tire and wheel jobs take longer, at the same hourly rate.",
  },
  {
    id: "custom",
    label: "Custom build",
    detail: "Labor is billed at the same flat hourly rates once the bike is seen.",
  },
] as const;

export type BikeTypeId = (typeof bikeTypes)[number]["id"];
export type BikeType = (typeof bikeTypes)[number];

export type HighlightIcon = "bolt" | "battery" | "wheel" | "wrench" | "frame";

export const homeHighlights = [
  {
    id: "electrical",
    icon: "bolt",
    title: "Electrical & controller diagnostics",
    text: "No-power, cut-outs, error codes, throttles, pedal assist, and brake cutoffs.",
    href: "/ebike/services#electrical",
    categoryIds: ["electrical"],
    rate: "electrical",
  },
  {
    id: "battery",
    icon: "battery",
    title: "Battery & charging checks",
    text: "Voltage and load, charger output, and worn charge ports — before a new pack is even discussed.",
    href: "/ebike/services#battery",
    categoryIds: ["battery"],
    rate: "electrical",
  },
  {
    id: "rolling",
    icon: "wheel",
    title: "Tires, brakes & drivetrain",
    text: "Flats on fat tires and hub motors, pads, bleeds, chains, cassettes, and shifting.",
    href: "/ebike/services#tires",
    categoryIds: ["tires", "brakes"],
    rate: "mechanical",
  },
  {
    id: "tuneup",
    icon: "wrench",
    title: "Tune-ups",
    text: "Bolts, brakes, gears, electrical connections, tire pressure, and a free test ride.",
    href: "/ebike/services#tuneup",
    categoryIds: ["tuneup"],
    rate: "mechanical",
  },
  {
    id: "custom",
    icon: "frame",
    title: "Custom builds",
    text: "A planning session first. Hub, brushed, mid-drive, and wiring labor are on the rate card.",
    href: "/ebike/services#custom",
    categoryIds: ["custom"],
    rate: "custom",
  },
] as const satisfies ReadonlyArray<{
  id: string;
  icon: HighlightIcon;
  title: string;
  text: string;
  href: string;
  categoryIds: readonly ServiceCategoryId[];
  rate: "mechanical" | "electrical" | "custom";
}>;

const extraIssueCategories = [
  { id: "multiple", label: "More than one of these" },
  { id: "unsure", label: "Not sure yet" },
] as const;

export function issueCategoryOptions(): { id: string; label: string }[] {
  return [
    ...serviceCategories.map((category) => ({ id: category.id, label: category.name })),
    ...extraIssueCategories,
  ];
}

export function issueCategoryLabel(id: string): string {
  return issueCategoryOptions().find((option) => option.id === id)?.label ?? "Not sure yet";
}

export function getBikeType(id: string | null | undefined): BikeType {
  return bikeTypes.find((bike) => bike.id === id) ?? bikeTypes[0];
}

export function getServiceItem(
  id: string,
): { item: ServiceItem; category: ServiceCategory } | undefined {
  for (const category of serviceCategories) {
    const item = category.items.find((entry) => entry.id === id);
    if (item) return { item, category };
  }
  return undefined;
}

export function highlightRateLabel(rate: "mechanical" | "electrical" | "custom"): string {
  if (rate === "custom") return "Mechanical " + rateLabel("mechanical") + " · Electrical " + rateLabel("electrical");
  return laborTypeLabels[rate] + " labor " + rateLabel(rate);
}

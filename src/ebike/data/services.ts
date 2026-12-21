/**
 * Starting labor estimates in US dollars. Parts are never included.
 * The rate card, home page, and estimate builder all read this file.
 * These are starter rates — confirm them before the site takes jobs.
 */

export const pricingDisclaimer =
  "Prices are starting labor estimates in US dollars. Parts are quoted separately. Thomas confirms the price before any work begins.";

export type ServiceCategoryId =
  | "electrical"
  | "battery"
  | "tires"
  | "brakes"
  | "tuneup"
  | "custom";

export type DiagnosticGroup = "electrical" | "battery";

export type ServiceItem = {
  id: string;
  name: string;
  summary: string;
  /** Symptom-style label used in the estimate builder. */
  builderLabel: string;
  /** Starting labor for a standard e-bike. */
  startingLabor: number;
  /** Heavier-wheel labor. Used for fat-tire, cargo, and custom bikes when set. */
  fatLabor?: number;
  kind: "diagnostic" | "repair";
  /** Diagnostics that share a visit are charged once, at the higher rate. */
  diagnosticGroup?: DiagnosticGroup;
  /** Omitted from the total when the full tune-up is selected. */
  includedInTuneUp?: boolean;
  /** Scope often moves once the bike is on the stand. Widens the range. */
  variable?: boolean;
  /** Shown when the price is per brake, not per bike. */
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
        startingLabor: 50,
        kind: "diagnostic",
        diagnosticGroup: "electrical",
      },
      {
        id: "throttle-pas",
        name: "Throttle, PAS, and brake-cutoff faults",
        builderLabel: "Throttle, pedal assist, or brake cutoff is wrong",
        summary: "Find why assist dies, sticks, or ignores a brake lever.",
        startingLabor: 60,
        kind: "diagnostic",
        diagnosticGroup: "electrical",
      },
      {
        id: "controller-test",
        name: "Controller testing",
        builderLabel: "No power, cuts out, or a controller fault",
        summary: "Power-up and controller response, including the display when the bike has one.",
        startingLabor: 85,
        kind: "diagnostic",
        diagnosticGroup: "electrical",
      },
      {
        id: "wiring-repair",
        name: "Wiring harness repair",
        builderLabel: "Damaged wiring or a broken connector",
        summary:
          "Broken pins, crushed leads, and corroded plugs. Connectors and wire are parts, quoted before they are ordered.",
        startingLabor: 95,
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
        startingLabor: 40,
        kind: "diagnostic",
        diagnosticGroup: "battery",
      },
      {
        id: "voltage-load",
        name: "Voltage and load check",
        builderLabel: "Battery dies early or will not take a charge",
        summary: "Resting voltage plus a load check, to see if the pack delivers power or only shows a full bar.",
        startingLabor: 50,
        kind: "diagnostic",
        diagnosticGroup: "battery",
      },
      {
        id: "connector-replace",
        name: "Connector replacement",
        builderLabel: "Battery or charger connector is damaged",
        summary: "Worn charge ports and discharge plugs. The new connector is parts, quoted before it is ordered.",
        startingLabor: 60,
        kind: "repair",
        variable: true,
      },
    ],
  },
  {
    id: "tires",
    name: "Tires, tubes & wheels",
    summary:
      "A standard tube swap and a rear hub-motor fat tire are different jobs. The rate follows the wheel.",
    items: [
      {
        id: "flat",
        name: "Flat repair",
        builderLabel: "Flat tire",
        summary:
          "One wheel. Fat tires and rear hub-motor wheels take longer because of the casing, connectors, and torque arms.",
        startingLabor: 32,
        fatLabor: 65,
        kind: "repair",
      },
      {
        id: "tire-swap",
        name: "Tire swap",
        builderLabel: "Replace a tire",
        summary: "Mount and seat a tire you bring, or one ordered for the bike.",
        startingLabor: 36,
        fatLabor: 55,
        kind: "repair",
      },
      {
        id: "truing",
        name: "Spoke and truing check",
        builderLabel: "Loose spokes or a wheel out of true",
        summary: "Loose or broken spokes and a true. A rim that is beyond truing is quoted before it is replaced.",
        startingLabor: 45,
        fatLabor: 65,
        kind: "repair",
        variable: true,
      },
    ],
  },
  {
    id: "brakes",
    name: "Brakes & drivetrain",
    summary:
      "Pads, cables, and hydraulic bleeds are priced per brake. Drivetrain lines are install labor. Chains, cassettes, and hangers are parts.",
    items: [
      {
        id: "brake-adjust",
        name: "Mechanical brake adjustment",
        builderLabel: "Mechanical brakes need a cable and alignment adjustment",
        summary: "Cable tension, rotor rub, and lever feel.",
        startingLabor: 28,
        kind: "repair",
        includedInTuneUp: true,
      },
      {
        id: "pads",
        name: "Brake pad replacement",
        builderLabel: "Brake pad replacement",
        summary:
          "Labor for one brake. Pads are parts. A second brake is the same labor again, confirmed in the estimate.",
        startingLabor: 40,
        kind: "repair",
        unit: "one brake",
      },
      {
        id: "bleed",
        name: "Hydraulic brake bleed",
        builderLabel: "Hydraulic brake bleed",
        summary:
          "Labor for one brake. A standard bleed includes fluid. Leaking calipers or crushed lines are quoted before any further work.",
        startingLabor: 70,
        kind: "repair",
        variable: true,
        unit: "one brake",
      },
      {
        id: "chain",
        name: "Chain",
        builderLabel: "Chain install",
        summary: "Size and install. The chain is parts.",
        startingLabor: 32,
        kind: "repair",
      },
      {
        id: "cassette",
        name: "Cassette",
        builderLabel: "Cassette install",
        summary: "Removal and install. The cassette is parts. A worn freehub body is quoted separately.",
        startingLabor: 40,
        kind: "repair",
      },
      {
        id: "derailleur",
        name: "Derailleur tuning",
        builderLabel: "Gears skip or the derailleur needs tuning",
        summary:
          "Indexing, limit screws, and a hanger alignment check. A bent hanger is parts, quoted if it needs replacing.",
        startingLabor: 35,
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
          "Safety bolt check, brake and gear tune, electrical connector inspection, tire pressure, and a test ride. It does not include a hydraulic bleed, new tires, pads, or internal controller repair. Those are quoted if the tune-up turns them up.",
        startingLabor: 130,
        kind: "repair",
      },
    ],
  },
  {
    id: "custom",
    name: "Custom builds & conversions",
    summary:
      "A complete conversion is mechanical labor, plus wiring labor, plus parts. These numbers start the labor. The parts list is written down before anything is ordered.",
    items: [
      {
        id: "consult",
        name: "Build consult and system plan",
        builderLabel: "Plan a conversion or custom build",
        summary: "Motor type, controller match, battery fit, and a written parts list before anything is bought.",
        startingLabor: 80,
        kind: "diagnostic",
      },
      {
        id: "hub-setup",
        name: "Hub or brushed-motor setup",
        builderLabel: "Hub or brushed-motor install labor",
        summary:
          "Mechanical install of a kit: mounts, torque arms, and brake clearance. A plug-and-play kit lands near this number. Mixed parts land higher. Wiring is separate when the kit has no finished harness.",
        startingLabor: 280,
        kind: "repair",
        variable: true,
      },
      {
        id: "mid-drive",
        name: "Mid-drive setup",
        builderLabel: "Mid-drive install labor",
        summary:
          "Mechanical install, including chainline and bottom-bracket fit. Parts and a mismatched kit are quoted before they are ordered.",
        startingLabor: 420,
        kind: "repair",
        variable: true,
      },
      {
        id: "controller-wiring",
        name: "Controller and wiring",
        builderLabel: "Controller and wiring labor",
        summary:
          "Controller mount, harness, throttle, pedal assist, brake cutoffs, and display. A matched kit takes less time. A mixed build takes more.",
        startingLabor: 180,
        kind: "repair",
        variable: true,
      },
      {
        id: "custom-trouble",
        name: "Custom troubleshooting",
        builderLabel: "Unfinished or nonstandard build needs diagnosis",
        summary:
          "Nonstandard wiring, mixed-brand parts, or a conversion that was never finished. This is a diagnostic session, then a quote for the repair.",
        startingLabor: 85,
        kind: "diagnostic",
      },
    ],
  },
];

export const bikeTypes = [
  {
    id: "standard",
    label: "Standard e-bike",
    detail: "A typical hub-motor or mid-drive commuter.",
    multiplier: 1,
  },
  {
    id: "fat-cargo",
    label: "Fat-tire or cargo",
    detail: "Heavier wheels. Tire and wheel jobs use the higher labor rate, and other jobs add 20%.",
    multiplier: 1.2,
  },
  {
    id: "custom",
    label: "Custom build",
    detail: "Wheel jobs use the heavier rate until the bike is seen. Other non-custom jobs add 15%.",
    multiplier: 1.15,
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
    priceKind: "labor",
  },
  {
    id: "battery",
    icon: "battery",
    title: "Battery & charging checks",
    text: "Voltage and load, charger output, and worn charge ports — before a new pack is even discussed.",
    href: "/ebike/services#battery",
    categoryIds: ["battery"],
    priceKind: "labor",
  },
  {
    id: "rolling",
    icon: "wheel",
    title: "Tires, brakes & drivetrain",
    text: "Flats on fat tires and hub motors, pads, bleeds, chains, cassettes, and shifting.",
    href: "/ebike/services#tires",
    categoryIds: ["tires", "brakes"],
    priceKind: "labor",
  },
  {
    id: "tuneup",
    icon: "wrench",
    title: "Tune-ups",
    text: "Bolts, brakes, gears, electrical connections, tire pressure, and a test ride.",
    href: "/ebike/services#tuneup",
    categoryIds: ["tuneup"],
    priceKind: "labor",
  },
  {
    id: "custom",
    icon: "frame",
    title: "Custom builds",
    text: "A planning session first. Hub, brushed, mid-drive, and wiring labor are on the rate card.",
    href: "/ebike/services#custom",
    categoryIds: ["custom"],
    priceKind: "planning",
  },
] as const satisfies ReadonlyArray<{
  id: string;
  icon: HighlightIcon;
  title: string;
  text: string;
  href: string;
  categoryIds: readonly ServiceCategoryId[];
  priceKind: "labor" | "planning";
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

export function lowestStartingLabor(categoryIds: readonly string[]): number {
  const amounts = serviceCategories
    .filter((category) => categoryIds.includes(category.id))
    .flatMap((category) => category.items.map((item) => item.startingLabor));
  if (amounts.length === 0) return 0;
  return Math.min(...amounts);
}

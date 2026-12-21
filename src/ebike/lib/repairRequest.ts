import { business } from "../data/business";
import { issueCategoryLabel } from "../data/services";
import { buildEstimate, estimateDetails, type Estimate } from "./estimate";
import { oneLine } from "./format";

export type RepairForm = {
  name: string;
  contact: string;
  bike: string;
  category: string;
  details: string;
};

export type RepairRequest = {
  subject: string;
  body: string;
  copyText: string;
  mailto: string;
  tooLong: boolean;
};

const emptyForm = (): RepairForm => ({
  name: "",
  contact: "",
  bike: "",
  category: "",
  details: "",
});

export function formFromSearch(params: URLSearchParams): {
  values: RepairForm;
  fromEstimate: boolean;
  estimate: Estimate | null;
} {
  const items = params.get("items");
  if (!items) {
    return { values: emptyForm(), fromEstimate: false, estimate: null };
  }
  const estimate = buildEstimate(params.get("bike") ?? "standard", items.split(","));
  if (!estimate) {
    return { values: emptyForm(), fromEstimate: false, estimate: null };
  }
  const only = estimate.categoryIds[0];
  const category = estimate.categoryIds.length === 1 && only ? only : "multiple";
  return {
    fromEstimate: true,
    estimate,
    values: {
      ...emptyForm(),
      category,
      details: estimateDetails(estimate),
    },
  };
}

export function buildRepairRequest(form: RepairForm): RepairRequest {
  const subject = `Repair request — ${business.name}`;
  const body = [
    `Name: ${oneLine(form.name)}`,
    `Email / phone: ${oneLine(form.contact)}`,
    `Bike: ${oneLine(form.bike)}`,
    `Issue category: ${issueCategoryLabel(form.category)}`,
    "",
    "Details:",
    form.details.trim(),
    "",
    `— Sent from the ${business.name} website`,
  ].join("\n");
  const mailto = `mailto:${business.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const copyText = [`To: ${business.email}`, `Subject: ${subject}`, "", body].join("\n");
  return { subject, body, copyText, mailto, tooLong: mailto.length > 1800 };
}

export function contactError(value: string): string | null {
  const trimmed = oneLine(value);
  if (!trimmed) return "Enter an email address or a phone number.";
  if (trimmed.includes("@")) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return "That email address looks incomplete.";
    return null;
  }
  const digits = trimmed.replace(/\D/g, "");
  if (digits.length < 7) return "Enter a phone number with at least 7 digits, or an email address.";
  return null;
}

export function validateForm(form: RepairForm): Partial<Record<keyof RepairForm, string>> {
  const errors: Partial<Record<keyof RepairForm, string>> = {};
  if (oneLine(form.name).length < 2) errors.name = "Enter your name.";
  const contact = contactError(form.contact);
  if (contact) errors.contact = contact;
  if (oneLine(form.bike).length < 2) errors.bike = "Enter the brand and model, or type Not sure.";
  const known = new Set([
    "electrical",
    "battery",
    "tires",
    "brakes",
    "tuneup",
    "custom",
    "multiple",
    "unsure",
  ]);
  if (!known.has(form.category)) errors.category = "Choose an issue category.";
  if (form.details.trim().length < 12) errors.details = "Describe the problem in a sentence or two.";
  return errors;
}

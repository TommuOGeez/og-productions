import { business } from "../data/catalog";

export interface QuoteFields {
  name: string;
  business: string;
  email: string;
  notes: string;
  artworkConfirmed: boolean;
}

export function quoteIssues(fields: QuoteFields): string[] {
  const issues: string[] = [];
  if (!fields.name.trim()) issues.push("Enter your name.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
    issues.push("Enter a valid email address.");
  }
  if (!fields.notes.trim()) issues.push("Add the items, quantities, and notes.");
  if (!fields.artworkConfirmed) {
    issues.push("Confirm that you own the artwork or have permission to use it.");
  }
  return issues;
}

export function buildQuoteRequest(fields: QuoteFields): string {
  const organization = fields.business.trim() || "Not given";
  return [
    "OG Productions quote request",
    "",
    `Name: ${fields.name.trim()}`,
    `Business / organization: ${organization}`,
    `Email: ${fields.email.trim()}`,
    "Artwork: I own this artwork, or I have permission to use it.",
    "",
    "Items, quantities, and notes:",
    fields.notes.trim(),
    "",
    "Please send a free mockup before invoicing. I understand production starts after the invoice is paid.",
  ].join("\n");
}

export function mailtoHref(body: string): string {
  const params = new URLSearchParams({
    subject: "Quote request — OG Productions",
    body,
  });
  return `mailto:${business.email}?${params.toString().replace(/\+/g, "%20")}`;
}

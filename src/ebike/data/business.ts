/**
 * Public business details. Change the name, email, or phone here only.
 * Leave `phone` as "" until there is a number to publish — the site hides it when blank.
 */
export const business = {
  name: "Florence E-Bike Repair",
  owner: "Thomas Penacho",
  email: "thomas.penacho@gmail.com",
  phone: "",
  city: "Florence",
  region: "Oregon",
  regionCode: "OR",
  country: "US",
  serviceArea: "Florence, Oregon and the surrounding Oregon Coast",
  serviceMode: "Local drop-off and mobile service by appointment",
};

export function hasPhone(): boolean {
  return business.phone.trim().length > 0;
}

export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function locationLabel(): string {
  return `${business.city}, ${business.region}`;
}

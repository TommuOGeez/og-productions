export function formatMoney(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function roundToFive(amount: number): number {
  return Math.round(amount / 5) * 5;
}

export function oneLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

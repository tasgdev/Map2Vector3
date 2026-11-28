export const SCALE = "0.00018674136321195144725";

/** Decimal arithmetic keeps the supplied conversion factor exact. */
export function convertCoordinate(input: string): string | null {
  const value = input.trim();
  if (value.length > 40 || !/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(value)) {
    return null;
  }

  const negative = value.startsWith("-");
  const [whole, fraction = ""] = value.replace(/^[+-]/, "").split(".");
  const product = BigInt(`${whole || "0"}${fraction}`) * BigInt(18674136);
  const decimalPlaces = fraction.length + 11;
  const digits = product.toString().padStart(decimalPlaces + 1, "0");
  const integer = digits.slice(0, -decimalPlaces);
  const decimal = digits.slice(-decimalPlaces).replace(/0+$/, "");
  return `${negative && product !== BigInt(0) ? "-" : ""}${integer}${decimal ? `.${decimal}` : ""}`;
}

export function validPlayer(player: string): boolean {
  return /^[A-Za-z0-9_]{1,20}$/.test(player.trim());
}

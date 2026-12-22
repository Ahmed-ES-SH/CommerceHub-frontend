import * as z from "zod/mini";
import type { CartRequestLine } from "@/app/lib/global/cartTypes";
import type { AddOutcome } from "@/app/lib/global/shopperCart/shopperCartTypes";

/* The arithmetic of guest lines. Laravel has the same limits (CartLinesRequest). */

const MAX_LINES = 50;
export const MAX_LINE_QUANTITY = 10;

export type GuestLines = readonly CartRequestLine[];

const lineSchema = z.object({
  variant_id: z.int().check(z.positive()),
  quantity: z.int().check(z.gte(1), z.lte(MAX_LINE_QUANTITY)),
});

/** The usable lines of a stored value, which anyone can edit by hand. */
export function cleanLines(stored: unknown): CartRequestLine[] {
  if (!Array.isArray(stored)) return [];
  const lines = new Map<number, CartRequestLine>();
  for (const entry of stored) {
    const { data: line } = lineSchema.safeParse(entry);
    if (line && !lines.has(line.variant_id)) lines.set(line.variant_id, line);
  }
  return [...lines.values()].slice(0, MAX_LINES);
}

export function unitsIn(lines: GuestLines): number {
  return lines.reduce((units, line) => units + line.quantity, 0);
}

export function addToLines(
  lines: GuestLines,
  variantId: number,
  quantity: number,
): { lines: GuestLines; outcome: AddOutcome } {
  const current = lines.find((line) => line.variant_id === variantId);
  if (!current && lines.length >= MAX_LINES) return { lines, outcome: { kind: "cartFull" } };

  const wanted = (current?.quantity ?? 0) + quantity;
  const kept = Math.min(wanted, MAX_LINE_QUANTITY);
  return {
    lines: current
      ? withLineQuantity(lines, variantId, kept)
      : [...lines, { variant_id: variantId, quantity: kept }],
    outcome: kept === wanted ? { kind: "added" } : { kind: "limited", quantity: kept },
  };
}

/** 0 takes the line out. A line that is not there stays away. */
export function withLineQuantity(lines: GuestLines, variantId: number, quantity: number): GuestLines {
  return lines
    .map((line) => (line.variant_id === variantId ? { ...line, quantity } : line))
    .filter((line) => line.quantity > 0);
}

/** What is left of `lines` after the quantities in `sent` moved to an account. */
export function subtractLines(lines: GuestLines, sent: GuestLines): GuestLines {
  const sentQuantities = new Map(sent.map((line) => [line.variant_id, line.quantity]));
  return lines
    .map((line) => ({ ...line, quantity: line.quantity - (sentQuantities.get(line.variant_id) ?? 0) }))
    .filter((line) => line.quantity > 0);
}

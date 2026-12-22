/** How many units a bag holds, for its "2 items" label. */
export function unitsInBag(items: readonly { quantity: number }[]): number {
  return items.reduce((units, item) => units + item.quantity, 0);
}

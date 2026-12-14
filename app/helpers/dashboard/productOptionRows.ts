import {
  combinationOf,
  normalText,
  sameText,
  valueOfKind,
} from "@/app/helpers/dashboard/productOptionText";
import {
  PRODUCT_OPTIONS_MAX,
  type ProductFormVersionValues,
  type ProductOptionKind,
} from "@/app/lib/dashboard/productFormSchema";

/*
  The options of a product as a list of rows (build notes 6, Options), and the
  steps every change ends with. Nothing here changes what it is given.
*/

export type OptionRows = {
  kinds: ProductOptionKind[];
  versions: ProductFormVersionValues[];
};

export type OptionContext = {
  /** The options as they were last saved, by id. */
  saved: ReadonlyMap<string, ProductFormVersionValues>;
  makeKey: () => string;
};

export type OptionRefusal =
  | { reason: "empty" | "tooLong" | "characters" | "limit" | "lastVersion" }
  | { reason: "duplicate"; value: string };

export type OptionChange =
  | { ok: true; rows: OptionRows }
  | { ok: false; refusal: OptionRefusal };

export function refuse(refusal: OptionRefusal): OptionChange {
  return { ok: false, refusal };
}

export const isActive = (version: ProductFormVersionValues) => version.status === "active";

/** Active options follow the order of the kinds' values; archived ones come last. */
export function arrangeRows({ kinds, versions }: OptionRows): OptionRows {
  const ranks = kinds.map(
    (kind) => new Map(kind.values.map((value, index) => [normalText(value), index])),
  );
  const rankOf = (version: ProductFormVersionValues, position: number) => {
    const value = valueOfKind(version.attributes, kinds[position].key) ?? "";
    return ranks[position].get(normalText(value)) ?? -1;
  };
  const active = versions.filter(isActive).map((version) => ({
    ...version,
    attributes: kinds.flatMap((kind) =>
      version.attributes.filter((attribute) => attribute.kind === kind.key),
    ),
  }));
  active.sort((first, second) => {
    for (let position = 0; position < kinds.length; position += 1) {
      const difference = rankOf(first, position) - rankOf(second, position);
      if (difference !== 0) return difference;
    }
    return 0;
  });
  return { kinds, versions: [...active, ...versions.filter((version) => !isActive(version))] };
}

/**
  A removed option: one that was never saved is gone (null), a saved one is
  archived with its saved values, so an edit nobody sees can't block a save.
*/
export function retireRow(
  version: ProductFormVersionValues,
  { saved }: OptionContext,
): ProductFormVersionValues | null {
  if (!version.id) return null;
  const before = saved.get(version.id);
  return {
    ...version,
    sku: before?.sku ?? version.sku,
    priceCents: before ? before.priceCents : version.priceCents,
    compareAtPriceCents: before ? before.compareAtPriceCents : version.compareAtPriceCents,
    onHand: before?.onHand ?? version.onHand,
    status: "archived",
  };
}

/** An archived option with its saved combination again, cut off from the kinds in use. */
function withSavedAttributes(
  version: ProductFormVersionValues,
  { saved }: OptionContext,
): ProductFormVersionValues {
  const before = saved.get(version.id ?? "")?.attributes;
  if (!before) return version;
  return {
    ...version,
    attributes: before.map((attribute) => ({ ...attribute, kind: `${attribute.kind}-before` })),
  };
}

/*
  The API keeps a combination once per product, archived options included. So
  an active row that equals an archived one gives it its place back, and the
  row that leaves takes its saved combination again: keeping the new one would
  send the same combination twice. The same goes for two archived rows.
*/
function reviveArchivedTwins(
  versions: ProductFormVersionValues[],
  context: OptionContext,
): ProductFormVersionValues[] {
  const archived = new Map<string, ProductFormVersionValues>();
  const apart = versions.map((version) => {
    if (isActive(version)) return version;
    const combination = combinationOf(version.attributes);
    if (archived.has(combination)) return withSavedAttributes(version, context);
    archived.set(combination, version);
    return version;
  });

  const revived = new Set<string>();
  const next: ProductFormVersionValues[] = [];
  for (const version of apart) {
    const combination = combinationOf(version.attributes);
    const twin = isActive(version) ? archived.get(combination) : undefined;
    if (!twin) {
      next.push(version);
      continue;
    }
    archived.delete(combination);
    revived.add(twin.key);
    next.push({ ...twin, status: "active", attributes: version.attributes });
    const leaving = retireRow(version, context);
    if (leaving) next.push(withSavedAttributes(leaving, context));
  }
  return next.filter((version) => isActive(version) || !revived.has(version.key));
}

/** A row that takes its saved combination again can meet another one, so this looks again. */
function keepCombinationsApart(
  versions: ProductFormVersionValues[],
  context: OptionContext,
): ProductFormVersionValues[] {
  let current = versions;
  for (let round = 0; round < versions.length; round += 1) {
    const combinations = new Set(current.map((version) => combinationOf(version.attributes)));
    if (combinations.size === current.length) break;
    current = reviveArchivedTwins(current, context);
  }
  return current;
}

/** A value no active option uses any more leaves its kind. */
function dropUnusedValues({ kinds, versions }: OptionRows): ProductOptionKind[] {
  const active = versions.filter(isActive);
  return kinds.map((kind) => ({
    ...kind,
    values: kind.values.filter((value) =>
      active.some((version) => sameText(valueOfKind(version.attributes, kind.key) ?? "", value)),
    ),
  }));
}

/** What every change ends with, or its refusal when it goes against a limit. */
export function finishChange(
  before: OptionRows,
  next: OptionRows,
  context: OptionContext,
): OptionChange {
  const versions = keepCombinationsApart(next.versions, context);
  const count = versions.filter(isActive).length;
  const countBefore = before.versions.filter(isActive).length;
  if (count === 0) return refuse({ reason: "lastVersion" });
  if (count > PRODUCT_OPTIONS_MAX && count > countBefore) return refuse({ reason: "limit" });
  return {
    ok: true,
    rows: arrangeRows({ kinds: dropUnusedValues({ kinds: next.kinds, versions }), versions }),
  };
}

/** The options a change took off the shelf, with their names from before it. */
export function newlyArchived(before: OptionRows, after: OptionRows): ProductFormVersionValues[] {
  const archived = new Set(
    after.versions.filter((version) => !isActive(version)).map((version) => version.key),
  );
  return before.versions.filter((version) => isActive(version) && archived.has(version.key));
}

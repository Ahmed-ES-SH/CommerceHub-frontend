import {
  finishChange,
  isActive,
  refuse,
  retireRow,
  type OptionChange,
  type OptionContext,
  type OptionRows,
} from "@/app/helpers/dashboard/productOptionRows";
import {
  normalText,
  sameText,
  valueOfKind,
  valuesKey,
} from "@/app/helpers/dashboard/productOptionText";
import {
  optionTextProblem,
  type ProductFormVersionValues,
  type ProductOptionKind,
} from "@/app/lib/dashboard/productFormSchema";

/*
  What a seller can do to the options of a product (build notes 6, Options).
  Each function returns the new rows, or why the change is refused.
*/

const unchanged = (rows: OptionRows): OptionChange => ({ ok: true, rows });

function withValue(kinds: ProductOptionKind[], key: string, value: string): ProductOptionKind[] {
  return kinds.map((kind) =>
    kind.key === key && !kind.values.some((known) => sameText(known, value))
      ? { ...kind, values: [...kind.values, value] }
      : kind,
  );
}

/** The first value of a kind goes on every option there is, so nothing typed is lost. */
function extendRows(
  rows: OptionRows,
  kind: ProductOptionKind,
  value: string,
  context: OptionContext,
): OptionChange {
  const versions = rows.versions.map((version) =>
    isActive(version)
      ? {
          ...version,
          attributes: [...version.attributes, { kind: kind.key, name: kind.name, value }],
        }
      : version,
  );
  return finishChange(rows, { kinds: withValue(rows.kinds, kind.key, value), versions }, context);
}

/*
  One new row for each combination of the other kinds that is on sale. A
  combination the seller deleted on its own is not on sale, so it stays away.
*/
function rowsForValue(
  rows: OptionRows,
  kind: ProductOptionKind,
  value: string,
  context: OptionContext,
): ProductFormVersionValues[] {
  const active = rows.versions.filter(isActive);
  // With every option archived, the kinds come from the archived ones, and so do the rows.
  const source =
    active.length > 0
      ? active
      : rows.versions.filter((version) =>
          rows.kinds.every((each) => valueOfKind(version.attributes, each.key) !== undefined),
        );
  const taken = new Set(active.map((version) => valuesKey(version.attributes)));
  const seen = new Set<string>();

  return source.flatMap((model) => {
    const others = valuesKey(model.attributes, kind.key);
    if (seen.has(others)) return [];
    seen.add(others);
    const attributes = [
      ...model.attributes.filter((attribute) => attribute.kind !== kind.key),
      { kind: kind.key, name: kind.name, value },
    ];
    if (taken.has(valuesKey(attributes))) return [];
    return [
      {
        key: context.makeKey(),
        sku: "",
        priceCents: model.priceCents,
        // An old price that can't be read would be an error in a field that looks empty.
        compareAtPriceCents: Number.isNaN(model.compareAtPriceCents)
          ? null
          : model.compareAtPriceCents,
        onHand: 0,
        attributes,
        status: "active" as const,
      },
    ];
  });
}

export function addOptionValue(
  rows: OptionRows,
  kindKey: string,
  typed: string,
  context: OptionContext,
): OptionChange {
  const problem = optionTextProblem(typed);
  if (problem) return refuse({ reason: problem });
  const kind = rows.kinds.find((each) => each.key === kindKey);
  if (!kind) return unchanged(rows);

  const known = kind.values.find((value) => sameText(value, typed));
  const value = known ?? typed.trim();
  if (kind.values.length === 0) return extendRows(rows, kind, value, context);

  const added = rowsForValue(rows, kind, value, context);
  if (added.length === 0) return refuse({ reason: "duplicate", value });
  return finishChange(
    rows,
    {
      kinds: withValue(rows.kinds, kind.key, value),
      versions: [...rows.versions, ...added],
    },
    context,
  );
}

function removeRows(
  rows: OptionRows,
  leaves: (version: ProductFormVersionValues) => boolean,
  context: OptionContext,
): OptionChange {
  const versions = rows.versions.flatMap((version) =>
    isActive(version) && leaves(version) ? (retireRow(version, context) ?? []) : version,
  );
  return finishChange(rows, { kinds: rows.kinds, versions }, context);
}

export function removeOptionValue(
  rows: OptionRows,
  kindKey: string,
  value: string,
  context: OptionContext,
): OptionChange {
  return removeRows(
    rows,
    (version) => sameText(valueOfKind(version.attributes, kindKey) ?? "", value),
    context,
  );
}

export function removeOptionRow(
  rows: OptionRows,
  versionKey: string,
  context: OptionContext,
): OptionChange {
  return removeRows(rows, (version) => version.key === versionKey, context);
}

/** Options that only differ by the removed kind become one: a saved one when there is one. */
export function removeOptionKind(
  rows: OptionRows,
  kindKey: string,
  context: OptionContext,
): OptionChange {
  if (rows.kinds.length <= 1) return unchanged(rows);
  const kinds = rows.kinds.filter((kind) => kind.key !== kindKey);

  const kept = new Map<string, ProductFormVersionValues>();
  for (const version of rows.versions.filter(isActive)) {
    const others = valuesKey(version.attributes, kindKey);
    const current = kept.get(others);
    if (!current || (!current.id && version.id)) kept.set(others, version);
  }
  const keptKeys = new Set([...kept.values()].map((version) => version.key));
  const withoutKind = (version: ProductFormVersionValues) => ({
    ...version,
    attributes: version.attributes.filter((attribute) => attribute.kind !== kindKey),
  });

  const versions = rows.versions.flatMap((version) => {
    if (keptKeys.has(version.key)) return withoutKind(version);
    const archived = isActive(version) ? retireRow(version, context) : version;
    if (!archived) return [];
    // An archived option keeps its kinds, but not one it was never saved with:
    // that kind may not even have a name the API accepts.
    const before = context.saved.get(archived.id ?? "")?.attributes ?? [];
    return before.some((attribute) => attribute.kind === kindKey) ? archived : withoutKind(archived);
  });
  return finishChange(rows, { kinds, versions }, context);
}

const kindsInUse = (rows: OptionRows) => rows.kinds.filter((kind) => kind.values.length > 0);

/** An archived option can come back while the product still has the kinds it is made of. */
export function canBringBack(rows: OptionRows, version: ProductFormVersionValues): boolean {
  const names = kindsInUse(rows).map((kind) => normalText(kind.name));
  const own = new Set(version.attributes.map((attribute) => normalText(attribute.name)));
  return (
    !isActive(version) &&
    names.length === version.attributes.length &&
    own.size === names.length &&
    names.every((name) => own.has(name))
  );
}

export function bringOptionBack(
  rows: OptionRows,
  versionKey: string,
  context: OptionContext,
): OptionChange {
  const version = rows.versions.find((each) => each.key === versionKey);
  if (!version || !canBringBack(rows, version)) return unchanged(rows);

  const attributes = kindsInUse(rows).map((kind) => {
    const own = version.attributes.find((attribute) => sameText(attribute.name, kind.name));
    const value = own?.value ?? "";
    return {
      kind: kind.key,
      name: kind.name,
      value: kind.values.find((known) => sameText(known, value)) ?? value,
    };
  });
  const kinds = attributes.reduce(
    (current, attribute) => withValue(current, attribute.kind, attribute.value),
    rows.kinds,
  );
  const versions = rows.versions.map((each) =>
    each.key === versionKey ? { ...version, attributes, status: "active" as const } : each,
  );
  return finishChange(rows, { kinds, versions }, context);
}

export function renameOptionKind(rows: OptionRows, kindKey: string, name: string): OptionRows {
  return {
    kinds: rows.kinds.map((kind) => (kind.key === kindKey ? { ...kind, name } : kind)),
    versions: rows.versions.map((version) => ({
      ...version,
      attributes: version.attributes.map((attribute) =>
        attribute.kind === kindKey ? { ...attribute, name } : attribute,
      ),
    })),
  };
}

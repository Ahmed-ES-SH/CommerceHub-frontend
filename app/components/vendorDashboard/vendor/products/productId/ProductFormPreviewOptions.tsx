"use client";

import PillButton from "@/app/components/global/PillButton";
import { valueOfKind, sameText } from "@/app/helpers/dashboard/productOptionText";
import type {
  ProductFormVersionValues,
  ProductOptionKind,
} from "@/app/lib/dashboard/productFormSchema";

/*
  The choices a shopper gets, as pills (build notes 6). Choosing a value keeps
  the others when that option exists, and goes to the first option with the
  value when it doesn't.
*/
export default function ProductFormPreviewOptions({
  kinds,
  versions,
  chosen,
  onChoose,
}: {
  kinds: ProductOptionKind[];
  /** The options on sale. */
  versions: ProductFormVersionValues[];
  chosen: ProductFormVersionValues;
  onChoose: (key: string) => void;
}) {
  const has = (version: ProductFormVersionValues, kind: string, value: string) =>
    sameText(valueOfKind(version.attributes, kind) ?? "", value);

  function choose(kind: string, value: string) {
    const matches = versions.filter((version) => has(version, kind, value));
    const exact = matches.find((version) =>
      chosen.attributes.every(
        (attribute) =>
          attribute.kind === kind || has(version, attribute.kind, attribute.value),
      ),
    );
    const next = exact ?? matches[0];
    if (next) onChoose(next.key);
  }

  return kinds
    .filter((kind) => kind.values.length > 0)
    .map((kind) => (
      <div
        key={kind.key}
        role="group"
        aria-label={kind.name.trim() || undefined}
        className="flex flex-wrap gap-2"
      >
        {kind.values.map((value) => (
          <PillButton
            key={value}
            aria-pressed={has(chosen, kind.key, value)}
            onClick={() => choose(kind.key, value)}
            className="min-h-11 max-w-full min-w-0 shrink border-kerb-line whitespace-normal [overflow-wrap:anywhere] aria-pressed:border-night-ink aria-pressed:bg-night-ink aria-pressed:text-canvas-white"
          >
            <bdi>{value}</bdi>
          </PillButton>
        ))}
      </div>
    ));
}

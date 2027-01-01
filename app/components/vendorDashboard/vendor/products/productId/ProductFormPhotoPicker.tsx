"use client";

import { ImagePlus } from "lucide-react";
import { useState, type DragEvent } from "react";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { PRODUCT_PHOTO_TYPES } from "@/app/lib/dashboard/productFormSchema";
import { PRODUCT_PHOTO_MAX_MB } from "@/app/lib/dashboard/productPhoto";
import { cn } from "@/app/lib/global/utils";

const ACCEPT = PRODUCT_PHOTO_TYPES.join(",");

/** A photo of the list can be dragged over the square too, but holds no files. */
const holdsFiles = (event: DragEvent) => event.dataTransfer.types.includes("Files");

/* The upload square: pick one or several photos, or drop them on it. */
export default function ProductFormPhotoPicker({
  id,
  locked,
  describedBy,
  dashed = false,
  onPick,
}: {
  id: string;
  locked: boolean;
  /** The id of the line that says why no photo can be added. */
  describedBy?: string;
  /** The tile is dashed only when there are no photos yet. */
  dashed?: boolean;
  onPick: (files: File[]) => void;
}) {
  const t = useTranslation("productForm.photos");
  const [over, setOver] = useState(false);

  return (
    // The label holds its field instead of naming its id, so it always opens this form's own.
    <label
      onDragOver={(event) => {
        if (!holdsFiles(event)) return;
        // Also while locked: the browser would leave the page and open the file.
        event.preventDefault();
        event.dataTransfer.dropEffect = locked ? "none" : "copy";
        setOver(!locked);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(event) => {
        if (!holdsFiles(event)) return;
        event.preventDefault();
        setOver(false);
        if (!locked) onPick([...event.dataTransfer.files]);
      }}
      className={cn(
        "relative flex aspect-square w-full cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[14px] border-2 border-kerb-line bg-canvas-white p-3 text-center transition-colors duration-150 hover:border-night-ink sm:size-36",
        dashed && "border-dashed",
        "has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-awning-cobalt",
        over && "border-solid border-night-ink bg-pavement",
        locked && "cursor-not-allowed opacity-50",
      )}
    >
      <input
        id={id}
        type="file"
        accept={ACCEPT}
        multiple
        disabled={locked}
        aria-describedby={describedBy}
        className="sr-only"
        onChange={(event) => {
          const files = [...(event.target.files ?? [])];
          // The same file can be picked again after it was removed.
          event.target.value = "";
          if (files.length > 0) onPick(files);
        }}
      />
      <ImagePlus className="size-7 flex-none text-night-ink" aria-hidden="true" focusable="false" />
      <span className="text-[0.95rem] font-bold text-night-ink">{t.add}</span>
      <span className="text-[0.82rem] text-dusk-ink">
        {formatMessage(t.sizeLimit, { max: PRODUCT_PHOTO_MAX_MB })}
      </span>
    </label>
  );
}

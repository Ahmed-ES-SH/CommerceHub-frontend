import { Check } from "lucide-react";
import Image from "next/image";
import type { ImageResource } from "@/app/lib/global/catalogTypes";

/*
  One photo of the dialog: a radio button under the picture. Photos of one
  product share their words, so the name starts with the photo's number.
*/
export default function LandingPagePhotoOption({
  photo,
  groupName,
  label,
  checked,
  onPick,
}: {
  photo: ImageResource;
  groupName: string;
  /** Such as "Photo 3 of 24". */
  label: string;
  checked: boolean;
  onPick: () => void;
}) {
  return (
    <label className="relative block aspect-square cursor-pointer rounded-xl has-[:checked]:ring-3 has-[:checked]:ring-awning-cobalt has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-night-ink">
      <input
        type="radio"
        name={groupName}
        value={photo.id}
        checked={checked}
        onChange={onPick}
        className="absolute inset-0 z-10 m-0 size-full cursor-pointer opacity-0"
      />
      <span className="sr-only">{label} </span>
      <Image
        src={photo.url}
        alt={photo.alt_text}
        fill
        sizes="(max-width: 640px) 50vw, 11rem"
        className="rounded-xl border border-kerb-line object-cover"
      />
      {checked && (
        <span
          aria-hidden="true"
          className="absolute end-2 top-2 grid size-7 place-items-center rounded-full bg-awning-cobalt text-canvas-white"
        >
          <Check className="size-4" focusable="false" />
        </span>
      )}
    </label>
  );
}

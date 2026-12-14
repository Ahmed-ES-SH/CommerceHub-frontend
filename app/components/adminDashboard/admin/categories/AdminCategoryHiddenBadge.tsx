import { EyeOff } from "lucide-react";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/* The status badge's shape (build notes 04). A category has no status of its own there. */
export default function AdminCategoryHiddenBadge() {
  const t = useTranslation("categories.list");

  return (
    <span className="inline-flex h-7 flex-none items-center gap-1.5 rounded-full border-[1.5px] border-dusk-ink bg-canvas-white px-2.5 text-[0.85rem] font-semibold whitespace-nowrap text-dusk-ink">
      <EyeOff className="size-3.5 flex-none" aria-hidden="true" focusable="false" />
      {t.hidden}
    </span>
  );
}

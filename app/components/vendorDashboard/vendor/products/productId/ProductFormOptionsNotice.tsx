"use client";

import FieldError from "@/app/components/global/form/FieldError";
import type { OptionsNotice } from "@/app/hooks/dashboard/useProductFormOptions";

/*
  What the last change did to the options, or why it was refused. The region
  stays on the page while it is empty, so screen readers hear each message.
*/
export default function ProductFormOptionsNotice({
  notice,
  error,
}: {
  notice: OptionsNotice | null;
  error?: string;
}) {
  return (
    <div role="status" className="flex flex-col gap-2 empty:sr-only">
      {error && notice?.text !== error && <FieldError>{error}</FieldError>}
      {notice?.tone === "error" && <FieldError>{notice.text}</FieldError>}
      {notice?.tone === "status" && <p className="m-0 text-[0.95rem]">{notice.text}</p>}
    </div>
  );
}

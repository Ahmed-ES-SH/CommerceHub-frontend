"use client";

import { Plus } from "lucide-react";
import { useState, type FocusEvent, type KeyboardEvent } from "react";
import FieldError from "@/app/components/global/form/FieldError";
import FieldWrapper, {
  FIELD_CONTROL_CLASS,
} from "@/app/components/global/form/FieldWrapper";
import PillButton from "@/app/components/global/PillButton";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { PRODUCT_OPTION_TEXT_MAX } from "@/app/lib/dashboard/productFormSchema";
import { cn } from "@/app/lib/global/utils";

/*
  "Add value", and the field it opens in its place. The field stays open and
  focused after each value, so several can be typed in a row. The button and
  the field share one id, which is where the summary and the focus go.
*/
export default function ProductFormAddValue({
  id,
  kindLabel,
  error,
  onAdd,
  onFocusRequest,
}: {
  id: string;
  kindLabel: string;
  error?: string;
  /** Gives back why the value is refused, or null. */
  onAdd: (value: string) => string | null;
  onFocusRequest: (ids: string[]) => void;
}) {
  const t = useTranslation("productForm.options");
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [refusal, setRefusal] = useState<string | null>(null);
  const errorId = `${id}-error`;

  function add() {
    const refused = onAdd(text);
    setRefusal(refused);
    if (!refused) setText("");
  }

  function addAndStay() {
    add();
    onFocusRequest([id]);
  }

  /*
    A value typed but not added would be missing from the product without a
    word, so leaving the field adds it. Switching to another window doesn't
    count: the field is still the active one, and its word may be half typed.
  */
  function handleBlur(event: FocusEvent<HTMLDivElement>) {
    if (event.currentTarget.contains(event.relatedTarget)) return;
    if (document.activeElement === event.target) return;
    if (text.trim()) add();
  }

  function close() {
    setOpen(false);
    setText("");
    setRefusal(null);
    onFocusRequest([id]);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    // Enter and Escape also finish a word in some keyboards.
    if (event.nativeEvent.isComposing) return;
    if (event.key === "Enter") {
      // This field sits in the product form, which Enter would save.
      event.preventDefault();
      addAndStay();
    } else if (event.key === "Escape") {
      event.preventDefault();
      close();
    }
  }

  if (!open) {
    return (
      <div className="flex flex-col gap-2">
        <button
          type="button"
          id={id}
          aria-label={formatMessage(t.fieldOf, { field: t.addValue, option: kindLabel })}
          aria-describedby={error ? errorId : undefined}
          onClick={() => {
            setOpen(true);
            onFocusRequest([id]);
          }}
          className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 self-start rounded-full border-[1.5px] border-dashed border-dusk-ink px-4 text-[0.9rem] font-semibold transition-colors duration-150 hover:border-night-ink"
        >
          <Plus className="size-4" aria-hidden="true" focusable="false" />
          {t.addValue}
        </button>
        {error && <FieldError id={errorId}>{error}</FieldError>}
      </div>
    );
  }

  return (
    <FieldWrapper id={id} label={t.newValue} error={refusal ?? error}>
      {(controlProps) => (
        <div onBlur={handleBlur} className="col-span-2 flex items-center gap-2">
          <input
            {...controlProps}
            type="text"
            dir="auto"
            autoComplete="off"
            aria-label={formatMessage(t.fieldOf, { field: t.newValue, option: kindLabel })}
            maxLength={PRODUCT_OPTION_TEXT_MAX}
            value={text}
            onChange={(event) => {
              setText(event.target.value);
              setRefusal(null);
            }}
            onKeyDown={handleKeyDown}
            className={cn(FIELD_CONTROL_CLASS, "h-12 min-w-0 flex-1")}
          />
          <PillButton
            // Some browsers don't focus a clicked button, so the field keeps the focus.
            onMouseDown={(event) => event.preventDefault()}
            onClick={addAndStay}
            className="min-h-11"
          >
            {t.add}
          </PillButton>
        </div>
      )}
    </FieldWrapper>
  );
}

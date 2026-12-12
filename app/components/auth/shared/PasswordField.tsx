"use client";

import { useState } from "react";
import AuthField, { type AuthFieldProps } from "@/app/components/auth/shared/AuthField";
import { useTranslation } from "@/app/hooks/global/useTranslations";

type PasswordFieldProps = Omit<AuthFieldProps, "type" | "labelAction" | "dir">;

/*
  A password field with a "Show" / "Hide" text control in the label row, not
  inside the input, so it never collides with the left-to-right password in
  an Arabic page. The password itself always runs left to right.
*/
export default function PasswordField({ id, ...props }: PasswordFieldProps) {
  const t = useTranslation("auth.fields");
  const [shown, setShown] = useState(false);

  return (
    <AuthField
      id={id}
      type={shown ? "text" : "password"}
      dir="ltr"
      autoCapitalize="none"
      autoCorrect="off"
      spellCheck={false}
      labelAction={
        <button
          type="button"
          aria-controls={id}
          aria-label={shown ? t.hideLabel : t.showLabel}
          onClick={() => setShown((value) => !value)}
          className="-my-1 cursor-pointer rounded-sm px-1 py-1 text-[0.88rem] font-bold underline underline-offset-4 hover:text-awning-cobalt-deep pointer-coarse:min-h-11"
        >
          {shown ? t.hide : t.show}
        </button>
      }
      {...props}
    />
  );
}

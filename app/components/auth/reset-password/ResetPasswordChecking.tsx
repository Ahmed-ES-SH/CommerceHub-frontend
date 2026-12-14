"use client";

import { LoaderCircle } from "lucide-react";
import AuthCardTitle from "@/app/components/auth/shared/AuthCardTitle";

type ResetPasswordCheckingProps = { label: string };

/*
  The card while the link is being checked. It says what is happening and
  holds no field, so nothing can be typed into a link that may not work.
*/
export default function ResetPasswordChecking({ label }: ResetPasswordCheckingProps) {
  return (
    <div className="grid gap-5" role="status">
      <span
        className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-pavement text-awning-cobalt"
        aria-hidden="true"
      >
        <LoaderCircle className="size-6 animate-spin" />
      </span>
      <AuthCardTitle>{label}</AuthCardTitle>
    </div>
  );
}

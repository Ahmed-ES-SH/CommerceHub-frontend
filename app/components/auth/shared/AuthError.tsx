import type { ReactNode } from "react";
import FieldError from "@/app/components/global/form/FieldError";

type AuthErrorProps = { id?: string; className?: string; children: ReactNode };

export default function AuthError(props: AuthErrorProps) {
  return <FieldError {...props} />;
}

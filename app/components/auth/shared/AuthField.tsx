import type { ComponentProps, ReactNode } from "react";
import TextField from "@/app/components/global/form/TextField";
import { cn } from "@/app/lib/global/utils";

export type AuthFieldProps = Omit<ComponentProps<typeof TextField>, "id"> & {
  id: string;
  label: ReactNode;
};

export default function AuthField(props: AuthFieldProps) {
  return (
    <TextField
      {...props}
      className={cn("placeholder:text-dusk-ink disabled:cursor-auto disabled:opacity-100", props.className)}
    />
  );
}

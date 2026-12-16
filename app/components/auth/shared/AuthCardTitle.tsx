import type { ComponentProps } from "react";
import { cn } from "@/app/lib/global/utils";

/*
  The one heading of an auth card, and the page's only h1. A state that
  replaces the form passes a ref and tabIndex={-1} so focus can land on it; it
  draws no outline because the focus move is announced, not clicked.
*/
export default function AuthCardTitle({ className, ...props }: ComponentProps<"h1">) {
  return (
    <h1
      className={cn(
        "m-0 font-heading text-[1.7rem] leading-[1.1] font-[850] outline-none [font-stretch:120%] [&:lang(ar)]:leading-snug",
        className,
      )}
      {...props}
    />
  );
}

import type { ReactNode } from "react";
import { cn } from "@/app/lib/global/utils";

/* The title of a section or a panel. It can take the focus when a pressed button is gone. */
export default function AdminFeaturedTitle({
  as: Heading,
  id,
  children,
}: {
  as: "h2" | "h3";
  id: string;
  children: ReactNode;
}) {
  return (
    <Heading
      id={id}
      tabIndex={-1}
      className={cn(
        "scroll-mt-40 font-heading leading-tight font-extrabold [font-stretch:120%]",
        Heading === "h2" ? "text-[1.45rem]" : "text-[1.25rem]",
      )}
    >
      {children}
    </Heading>
  );
}

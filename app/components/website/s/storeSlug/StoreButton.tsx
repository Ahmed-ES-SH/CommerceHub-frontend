import Link from "next/link";
import type { ReactNode } from "react";
import { pillButton } from "@/app/lib/global/pillButton";
import { cn } from "@/app/lib/global/utils";

type StoreButtonProps = {
  href: string;
  /** "solid" sits on a light ground; "outline" sits on the store's own fill. */
  variant?: "solid" | "outline";
  className?: string;
  children: ReactNode;
};

/*
  The vendor's call to action, in the store's own colors (DESIGN.md, The Two
  Layers Rule): a filled pill of the store's fill and on-color on a light
  ground, or an outlined pill on a store-colored panel. It borrows the
  platform pill's shape and size and swaps only the colors.
*/
export default function StoreButton({ href, variant = "solid", className, children }: StoreButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        pillButton({ variant: "accent" }),
        variant === "solid"
          ? // The store's own hover; it replaces the accent variant's marigold one.
            "border-transparent bg-store text-store-on hover:bg-store hover:opacity-90"
          : // On the store's own fill the platform's cobalt ring is too dark, and
            // marigold is too light on a pale fill, so the ring takes the store's
            // own on colour: it always reads on that fill (DESIGN.md, Contrast
            // Pair Rule).
            "border-store-on bg-transparent text-store-on hover:bg-store-on hover:text-store focus-visible:outline-store-on",
        className,
      )}
    >
      <span>{children}</span>
    </Link>
  );
}

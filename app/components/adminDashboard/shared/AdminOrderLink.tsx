import Link from "next/link";
import { cn } from "@/app/lib/global/utils";

/** The one order-number link of the admin lists and record pages. */
export default function AdminOrderLink({
  href,
  number,
  onDark = false,
  className,
}: {
  href: string;
  number: string;
  onDark?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-11 items-center font-semibold hover:underline",
        onDark ? "text-canvas-white" : "text-awning-cobalt",
        className,
      )}
    >
      <bdi dir="ltr" className="tnum">{number}</bdi>
    </Link>
  );
}

import { cn } from "@/app/lib/global/utils";

/* An order's number, left to right and in one piece: a line could otherwise end after its hyphen. */
export default function OrderNumber({ number, className }: { number: string; className?: string }) {
  return (
    <bdi dir="ltr" className={cn("whitespace-nowrap", className)}>
      {number}
    </bdi>
  );
}

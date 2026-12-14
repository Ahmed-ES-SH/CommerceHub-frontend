import type { ReactNode, Ref } from "react";
import { cn } from "@/app/lib/global/utils";

/* One titled panel of the store page. The caller sets its ground and its place in the grid. */
export default function AdminStorePanel({
  id,
  title,
  titleRef,
  className,
  children,
}: {
  id: string;
  title: ReactNode;
  /** Given when focus has to be able to land on the title. */
  titleRef?: Ref<HTMLHeadingElement>;
  className: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className={cn("flex min-w-0 flex-col gap-5 rounded-2xl p-6 max-sm:p-4", className)}
    >
      <h2
        id={id}
        ref={titleRef}
        tabIndex={titleRef ? -1 : undefined}
        className="scroll-mt-32 font-heading text-[1.35rem] leading-tight font-extrabold wrap-anywhere [font-stretch:120%]"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

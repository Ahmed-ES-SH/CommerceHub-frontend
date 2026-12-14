import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

type AccountPanelHeadingProps = {
  id: string;
  icon?: LucideIcon;
  children: ReactNode;
};

/* The title of a panel, with its icon drawn in the page's own line style. */
export default function AccountPanelHeading({ id, icon: Icon, children }: AccountPanelHeadingProps) {
  return (
    <div className="flex items-center gap-3.5">
      {Icon && <Icon className="size-9 shrink-0" strokeWidth={1.75} aria-hidden="true" focusable="false" />}
      <h2 id={id} className="font-heading text-[1.9rem] leading-tight font-extrabold max-sm:text-[1.6rem]">
        {children}
      </h2>
    </div>
  );
}

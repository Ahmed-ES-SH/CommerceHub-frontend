import type { ReactNode } from "react";

type EmptyPanelProps = {
  title: ReactNode;
  body: ReactNode;
  action?: ReactNode;
  titleId?: string;
};

export default function EmptyPanel({ title, body, action, titleId }: EmptyPanelProps) {
  return (
    <div className="rounded-xl border-2 border-dashed border-kerb-line p-7 max-sm:p-5">
      <h2 id={titleId} className="mb-1 text-[1.25rem] font-bold wrap-anywhere">
        {title}
      </h2>
      <p className="text-dusk-ink">{body}</p>
      {action}
    </div>
  );
}

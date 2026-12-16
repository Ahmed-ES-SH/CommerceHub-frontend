import type { ReactNode } from "react";

type AuthAccountChipProps = {
  /** The mark before the words, drawn at 22px. */
  icon: ReactNode;
  /** What the address is to the person: "For the account", "Sent to". */
  label: string;
  email: string;
};

/*
  The chip that names an address on an auth card. The address is isolated
  left-to-right data inside the sentence, so it keeps its order in Arabic.
*/
export default function AuthAccountChip({ icon, label, email }: AuthAccountChipProps) {
  return (
    <div className="flex items-center gap-3 rounded-[10px] bg-pavement px-4 py-3.5">
      <span className="shrink-0 text-dusk-ink" aria-hidden="true">
        {icon}
      </span>
      <p className="m-0 text-[0.98rem] text-night-ink">
        {label}{" "}
        <bdi dir="ltr" className="font-semibold [overflow-wrap:anywhere]">
          {email}
        </bdi>
      </p>
    </div>
  );
}

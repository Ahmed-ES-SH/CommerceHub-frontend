import type { ReactNode, RefObject } from "react";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { UnsubscribeView } from "@/app/hooks/website/useUnsubscribePage";

type UnsubscribeAwningProps = {
  kind: UnsubscribeView["kind"];
  /** The store's name, when the link can be trusted and the store still exists. */
  storeName: string | null;
  headingRef: RefObject<HTMLHeadingElement | null>;
};

type UnsubscribeAwningTexts = ReturnType<typeof useTranslation<"unsubscribe.awning">>;

function awningHeading(
  kind: UnsubscribeView["kind"],
  storeName: string | null,
  t: UnsubscribeAwningTexts,
): ReactNode {
  if (kind === "wrongLink") return t.invalidTitle;
  if (kind === "done") return t.doneTitle;
  if (kind === "question") return richMessage(t.question, { store: <bdi>{storeName}</bdi> });
  return t.uncheckedTitle;
}

function awningLede(
  kind: UnsubscribeView["kind"],
  storeName: string | null,
  t: UnsubscribeAwningTexts,
): ReactNode {
  if (kind === "wrongLink") return t.invalidLede;
  if (kind === "question") return t.lede;
  if (kind === "done" && storeName) return richMessage(t.doneLede, { store: <bdi>{storeName}</bdi> });
  return null;
}

/* The awning says what the page is about; a failure or a result changes its words. */
export default function UnsubscribeAwning({ kind, storeName, headingRef }: UnsubscribeAwningProps) {
  const t = useTranslation("unsubscribe.awning");
  const heading = awningHeading(kind, storeName, t);
  const lede = awningLede(kind, storeName, t);

  return (
    <header className="awning-compact focus-on-dark z-2">
      <div className="site-wrap flex flex-col gap-2">
        <h1 ref={headingRef} tabIndex={-1} className="text-tool-title">
          {heading}
        </h1>
        {lede && <p className="max-w-[52ch] text-lg text-awning-mist max-sm:text-base">{lede}</p>}
      </div>
    </header>
  );
}

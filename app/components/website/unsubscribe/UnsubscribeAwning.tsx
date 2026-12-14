import type { ReactNode, RefObject } from "react";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { UnsubscribeView } from "@/app/hooks/website/useUnsubscribePage";

type UnsubscribeAwningProps = {
  view: UnsubscribeView;
  /** The store's name, when the link can be trusted and the store still exists. */
  storeName: string | null;
  headingRef: RefObject<HTMLHeadingElement | null>;
};

type UnsubscribeAwningTexts = ReturnType<typeof useTranslation<"unsubscribe.awning">>;

function awningHeading(
  view: UnsubscribeView,
  storeName: string | null,
  t: UnsubscribeAwningTexts,
): ReactNode {
  if (view === "invalid") return t.invalidTitle;
  if (view === "done") return t.doneTitle;
  return richMessage(t.question, { store: <bdi>{storeName}</bdi> });
}

function awningLede(
  view: UnsubscribeView,
  storeName: string | null,
  t: UnsubscribeAwningTexts,
): ReactNode {
  if (view === "invalid") return t.invalidLede;
  if (view === "done") return storeName ? richMessage(t.doneLede, { store: <bdi>{storeName}</bdi> }) : null;
  return t.lede;
}

/* The awning says what the page is about; a failure or a result changes its words. */
export default function UnsubscribeAwning({ view, storeName, headingRef }: UnsubscribeAwningProps) {
  const t = useTranslation("unsubscribe.awning");
  const heading = awningHeading(view, storeName, t);
  const lede = awningLede(view, storeName, t);

  return (
    <header className="awning focus-on-dark z-2 py-10 max-sm:py-7">
      <div className="site-wrap flex flex-col gap-2">
        <h1 ref={headingRef} tabIndex={-1} className="text-display">
          {heading}
        </h1>
        {lede && <p className="max-w-[52ch] text-lg text-awning-mist max-sm:text-base">{lede}</p>}
      </div>
    </header>
  );
}

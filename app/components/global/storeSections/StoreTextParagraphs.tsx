type StoreTextParagraphsProps = {
  paragraphs: string[];
};

/*
  The seller's body as plain text: one paragraph per line break, never
  HTML. Vendor text, so every paragraph sits in <bdi> and keeps the
  direction it was written in.
*/
export default function StoreTextParagraphs({ paragraphs }: StoreTextParagraphsProps) {
  return (
    <div className="max-w-[62ch] min-w-0 space-y-4 text-[1.06rem] max-sm:text-base">
      {paragraphs.map((paragraph, index) => (
        <p key={index} className="wrap-anywhere">
          <bdi>{paragraph}</bdi>
        </p>
      ))}
    </div>
  );
}

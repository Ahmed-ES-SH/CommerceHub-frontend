/*
  An address, one line each. The block keeps the page's direction, so every
  line starts at the page's start side; the <bdi> gives the line its own
  reading order.
*/
export default function AddressLines({ lines }: { lines: string[] }) {
  return lines.map((line, index) => (
    <span key={`${index}:${line}`} className="block">
      <bdi>{line}</bdi>
    </span>
  ));
}

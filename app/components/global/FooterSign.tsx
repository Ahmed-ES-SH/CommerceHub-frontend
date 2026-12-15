import Image from "next/image";
import Link from "next/link";

type FooterSignProps = { href: string; label: string };

/*
  The footer's shop sign (DESIGN.md, Footer): the whole logo with its tagline
  on a white board that hangs from the footer's top edge. The board is what
  lets the cobalt logo stand on Night Ink.
*/
export default function FooterSign({ href, label }: FooterSignProps) {
  return (
    <div className="w-fit">
      <div className="mx-10 flex justify-between" aria-hidden="true">
        <span className="h-8 w-[3px] bg-ink-line" />
        <span className="h-8 w-[3px] bg-ink-line" />
      </div>
      <Link href={href} aria-label={label} className="block rounded-lg bg-canvas-white px-5 py-4">
        <Image src="/logo.png" alt="" width={638} height={264} className="h-auto w-[216px]" />
      </Link>
    </div>
  );
}

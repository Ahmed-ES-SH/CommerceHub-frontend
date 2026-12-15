import Link from "next/link";

type SiteLogoProps = { href: string; label: string };

/*
  The logo of the top bars (DESIGN.md, Logo). Phones get the mark alone,
  wider screens the full logo. The browser downloads only the one it shows.
  The logo is cobalt, so the bar under it is always white. At this size the
  tagline would be 4px tall, so the clip leaves out the lower end corner that
  holds it; the footer's sign shows the whole logo.
*/
export default function SiteLogo({ href, label }: SiteLogoProps) {
  return (
    <Link href={href} aria-label={label} className="block shrink-0">
      <picture>
        <source media="(min-width: 35rem)" srcSet="/logo.png" width={638} height={264} />
        <img
          src="/small-logo.png"
          alt=""
          width={302}
          height={285}
          className="h-12 w-auto max-w-none sm:h-13 sm:[clip-path:polygon(0_0,100%_0,100%_73%,47%_73%,47%_100%,0_100%)]"
        />
      </picture>
    </Link>
  );
}

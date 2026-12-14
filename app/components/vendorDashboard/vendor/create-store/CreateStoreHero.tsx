import CreateStorePaintedFronts from "@/app/components/vendorDashboard/vendor/create-store/CreateStorePaintedFronts";
import type { PaintedFront } from "@/app/helpers/dashboard/createStorePageData";

type CreateStoreHeroProps = {
  title: string;
  lede: string;
  fronts: PaintedFront[];
};

/*
  The awning of the page: the title, the line under it and the painted
  fronts of the shops around it (DESIGN.md, The Awning).
*/
export default function CreateStoreHero({ title, lede, fronts }: CreateStoreHeroProps) {
  return (
    <section aria-label={title} className="awning focus-on-dark z-2 pt-10 pb-[38px]">
      <div className="site-wrap flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex max-w-xl flex-col gap-3">
          <h1 className="text-headline">{title}</h1>
          <p className="text-[1.1rem] text-awning-mist">{lede}</p>
        </div>
        <CreateStorePaintedFronts fronts={fronts} />
      </div>
    </section>
  );
}

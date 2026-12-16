/* The compact awning of the page, with its title on one line (DESIGN.md, The Awning). */
export default function CreateStoreHero({ title }: { title: string }) {
  return (
    <div className="awning-compact focus-on-dark z-2">
      <div className="site-wrap">
        <h1 className="text-tool-title">{title}</h1>
      </div>
    </div>
  );
}

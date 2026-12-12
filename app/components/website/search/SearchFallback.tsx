/*
  The search page's static shell while `?q=` is read: the awning's stripes
  (its scallops unroll once, with the real awning) and room for the street,
  so nothing jumps when the results stream in.
*/
export default function SearchFallback() {
  return (
    <div aria-busy="true">
      <div className="awning h-[232px] after:hidden max-lg:h-[330px]" />
      <div className="site-wrap mt-[46px] h-[440px] max-md:h-[480px]" />
    </div>
  );
}

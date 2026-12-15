/* The code as a small ticket. It always reads left to right, also in Arabic. */
export default function VendorCouponCode({ code }: { code: string }) {
  return (
    <bdi
      dir="ltr"
      className="inline-block rounded-md bg-awning-mist px-3 py-1.5 font-heading text-[1rem] font-extrabold break-all text-night-ink"
    >
      {code}
    </bdi>
  );
}

"use client";

import RegisterStorefrontPreview from "@/app/components/auth/register/RegisterStorefrontPreview";
import type { RegisterFormState } from "@/app/hooks/global/useRegisterForm";
import { useTranslation } from "@/app/hooks/global/useTranslations";

type RegisterVendorAsideProps = { form: RegisterFormState };

/*
  The vendor's side column: the heading, the front as it will look with the
  name, the color and the typeface that were chosen, and three facts about
  selling on the street. Below 1080px the front moves above the store fields
  in the form, so the column keeps only the heading and the facts.
*/
export default function RegisterVendorAside({ form }: RegisterVendorAsideProps) {
  const t = useTranslation("register");

  return (
    <aside className="flex flex-col gap-6 lg:pt-2" aria-labelledby="register-vendor-title">
      <h2 id="register-vendor-title" className="m-0 text-xl font-semibold">
        {t.vendorAside.title}
      </h2>
      <div className="flex flex-col gap-5 rounded-2xl bg-night-ink p-6 text-canvas-white sm:p-8">
        <div className="hidden justify-center rounded-xl bg-ink-raised p-6 lg:flex">
          <RegisterStorefrontPreview
            name={form.storeName.trim() || t.vendorAside.defaultName}
            color={form.storeColor}
            face={form.storeFace}
            openingSoon={t.vendorAside.openingSoon}
          />
        </div>
        <ul className="m-0 flex list-none flex-col gap-3 p-0 text-[0.95rem] text-ink-light">
          {Object.values(t.vendorAside.facts).map((fact) => (
            <li
              key={fact}
              className="relative ps-[22px] before:absolute before:start-0 before:top-[0.62em] before:h-0.5 before:w-2.5 before:bg-marigold"
            >
              {fact}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

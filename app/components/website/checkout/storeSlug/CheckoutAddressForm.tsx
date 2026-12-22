"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import SelectField from "@/app/components/global/form/SelectField";
import TextField from "@/app/components/global/form/TextField";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";
import {
  createShippingAddressSchema,
  type ShippingAddress,
} from "@/app/lib/website/shippingAddressSchema";

type Props = {
  /** The starting values: empty for a shopper, the sample for a review state. */
  defaults: ShippingAddress;
  /** The review state that shows the empty street and city with their errors. */
  missingFields: boolean;
  locked: boolean;
  className?: string;
};

export default function CheckoutAddressForm({
  defaults,
  missingFields,
  locked,
  className,
}: Props) {
  const t = useTranslation("checkout");
  const schema = createShippingAddressSchema(t.validation);
  const form = useForm<ShippingAddress>({
    resolver: zodResolver(schema),
    defaultValues: defaults,
    mode: "onChange",
  });
  const { errors } = form.formState;

  // The review state arrives after the first render, so the form takes its
  // starting values again when they change. What the shopper has typed stays.
  useEffect(() => {
    form.reset(defaults, { keepDirtyValues: true });
  }, [defaults, form]);

  useEffect(() => {
    if (!missingFields) return;
    void form.trigger(["line1", "city"]);
    form.setFocus("line1");
  }, [form, missingFields]);

  return (
    <section aria-labelledby="checkout-shipping-heading" className={cn("min-w-0", className)}>
      <h2 id="checkout-shipping-heading" className="text-xl font-semibold text-night-ink">
        {t.shippingAddress}
      </h2>
      {/* Paying is off until plan 04: Enter in a field must neither order nor reload the page. */}
      <form
        id="checkout-address-form"
        className="mt-5 flex flex-col gap-5"
        noValidate
        onSubmit={(event) => event.preventDefault()}
      >
        <fieldset disabled={locked} className="flex min-w-0 flex-col gap-5">
          <TextField
            id="recipient-name"
            label={t.recipientName}
            autoComplete="name"
            error={errors.recipient_name?.message}
            {...form.register("recipient_name")}
          />
          <TextField
            id="street-address"
            label={t.address}
            autoComplete="address-line1"
            error={errors.line1?.message}
            {...form.register("line1")}
          />
          <TextField
            id="address-line2"
            label={t.apartment}
            autoComplete="address-line2"
            {...form.register("line2")}
          />
          <div className="grid grid-cols-2 gap-4">
            <TextField
              id="city"
              label={t.city}
              autoComplete="address-level2"
              error={errors.city?.message}
              {...form.register("city")}
            />
            <TextField
              id="postal-code"
              label={t.postalCode}
              autoComplete="postal-code"
              inputMode="text"
              dir="ltr"
              error={errors.postal_code?.message}
              {...form.register("postal_code")}
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <TextField
              id="state-region"
              label={t.state}
              autoComplete="address-level1"
              {...form.register("state")}
            />
            <SelectField
              id="country"
              label={t.country}
              autoComplete="country"
              error={errors.country?.message}
              {...form.register("country")}
            >
              <option value="" disabled>{t.chooseCountry}</option>
              <option value="EG">{t.countries.egypt}</option>
              <option value="AE">{t.countries.uae}</option>
              <option value="SA">{t.countries.saudiArabia}</option>
              <option value="GB">{t.countries.uk}</option>
              <option value="US">{t.countries.us}</option>
            </SelectField>
          </div>
          <TextField
            id="phone"
            type="tel"
            label={t.phone}
            placeholder={t.phonePlaceholder}
            autoComplete="tel"
            dir="ltr"
            {...form.register("phone")}
          />
        </fieldset>
      </form>
    </section>
  );
}

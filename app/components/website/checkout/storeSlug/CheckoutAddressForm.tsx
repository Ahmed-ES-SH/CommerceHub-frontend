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
  SHIPPING_ADDRESS_MAX_LENGTHS,
  type ShippingAddress,
  type ShippingAddressField,
  type ShippingAddressInput,
} from "@/app/lib/website/shippingAddressSchema";

type Props = {
  /** Unique in the document: the payment buttons stand outside the form and name it. */
  formId: string;
  /** The starting values: empty for a shopper, the sample for a review state. */
  defaults: ShippingAddressInput;
  /** The review state that shows the empty street and city with their errors. */
  missingFields: boolean;
  /** The fields Laravel refused in the last try, the first one first. */
  refusedFields: readonly ShippingAddressField[];
  locked: boolean;
  onPay: (address: ShippingAddress) => void;
  className?: string;
};

export default function CheckoutAddressForm({
  formId,
  defaults,
  missingFields,
  refusedFields,
  locked,
  onPay,
  className,
}: Props) {
  const t = useTranslation("checkout");
  const schema = createShippingAddressSchema(t.validation);
  const form = useForm<ShippingAddressInput, unknown, ShippingAddress>({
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

  // After the render that unlocks the fields: a locked one can't take the focus.
  useEffect(() => {
    if (refusedFields.length === 0) return;
    for (const field of refusedFields) {
      const message = field === "country" ? t.validation.countryInvalid : t.validation.refused;
      form.setError(field, { type: "server", message });
    }
    form.setFocus(refusedFields[0]);
  }, [form, refusedFields, t]);

  return (
    <section aria-labelledby="checkout-shipping-heading" className={cn("min-w-0", className)}>
      <h2 id="checkout-shipping-heading" className="text-xl font-semibold text-night-ink">
        {t.shippingAddress}
      </h2>
      <form
        id={formId}
        className="mt-5 flex flex-col gap-5"
        noValidate
        onSubmit={form.handleSubmit(onPay)}
      >
        <fieldset disabled={locked} className="flex min-w-0 flex-col gap-5">
          <TextField
            id={`${formId}-recipient-name`}
            label={t.recipientName}
            autoComplete="name"
            error={errors.recipient_name?.message}
            maxLength={SHIPPING_ADDRESS_MAX_LENGTHS.recipient_name}
            {...form.register("recipient_name")}
          />
          <TextField
            id={`${formId}-street-address`}
            label={t.address}
            autoComplete="address-line1"
            error={errors.line1?.message}
            maxLength={SHIPPING_ADDRESS_MAX_LENGTHS.line1}
            {...form.register("line1")}
          />
          <TextField
            id={`${formId}-address-line2`}
            label={t.apartment}
            autoComplete="address-line2"
            error={errors.line2?.message}
            maxLength={SHIPPING_ADDRESS_MAX_LENGTHS.line2}
            {...form.register("line2")}
          />
          <div className="grid grid-cols-2 gap-4">
            <TextField
              id={`${formId}-city`}
              label={t.city}
              autoComplete="address-level2"
              error={errors.city?.message}
              maxLength={SHIPPING_ADDRESS_MAX_LENGTHS.city}
              {...form.register("city")}
            />
            <TextField
              id={`${formId}-postal-code`}
              label={t.postalCode}
              autoComplete="postal-code"
              inputMode="text"
              dir="ltr"
              error={errors.postal_code?.message}
              maxLength={SHIPPING_ADDRESS_MAX_LENGTHS.postal_code}
              {...form.register("postal_code")}
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <TextField
              id={`${formId}-state-region`}
              label={t.state}
              autoComplete="address-level1"
              error={errors.state?.message}
              maxLength={SHIPPING_ADDRESS_MAX_LENGTHS.state}
              {...form.register("state")}
            />
            <SelectField
              id={`${formId}-country`}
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
            id={`${formId}-phone`}
            type="tel"
            label={t.phone}
            placeholder={t.phonePlaceholder}
            autoComplete="tel"
            dir="ltr"
            error={errors.phone?.message}
            maxLength={SHIPPING_ADDRESS_MAX_LENGTHS.phone}
            {...form.register("phone")}
          />
        </fieldset>
      </form>
    </section>
  );
}

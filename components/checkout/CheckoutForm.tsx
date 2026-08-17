"use client";

import { Field, Form, Formik } from "formik";
import { FaTruck } from "react-icons/fa";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import {
  checkoutInitialValues,
  checkoutSchema,
  type CheckoutValues,
} from "@/components/checkout/checkoutSchema";

export interface CheckoutFormProps {
  onSubmit: (values: CheckoutValues) => void | Promise<void>;
  submitLabel?: string;
}

export const EGYPT_GOVERNORATES = [
  "Cairo",
  "Giza",
  "Alexandria",
  "Qalyubia",
  "Dakahlia",
  "Sharqia",
  "Gharbia",
  "Monufia",
  "Beheira",
  "Kafr El Sheikh",
  "Damietta",
  "Port Said",
  "Ismailia",
  "Suez",
  "Red Sea",
  "South Sinai",
  "North Sinai",
  "Asyut",
  "Sohag",
  "Qena",
  "Luxor",
  "Aswan",
  "New Valley",
  "Matrouh",
  "Faiyum",
  "Beni Suef",
  "Minya",
] as const;

export function CheckoutForm({
  onSubmit,
  submitLabel = "Place Order",
}: CheckoutFormProps) {
  return (
    <Formik<CheckoutValues>
      initialValues={checkoutInitialValues}
      validationSchema={checkoutSchema}
      onSubmit={async (values, { setSubmitting }) => {
        await onSubmit(values);
        setSubmitting(false);
      }}
    >
      {({ errors, touched, isSubmitting, handleSubmit }) => (
        <Form onSubmit={handleSubmit} noValidate>
          <div className="flex flex-col gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                as={Input}
                name="fullName"
                label="Full Name"
                placeholder="e.g. Ahmed Mohamed"
                autoComplete="name"
                error={touched.fullName ? errors.fullName : undefined}
                disabled={isSubmitting}
              />
              <Field
                as={Input}
                name="phone"
                label="Mobile Number"
                placeholder="01xxxxxxxxx"
                inputMode="tel"
                autoComplete="tel"
                dir="ltr"
                error={touched.phone ? errors.phone : undefined}
                disabled={isSubmitting}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                as={Select}
                name="governorate"
                label="Governorate"
                placeholder="Select governorate"
                error={touched.governorate ? errors.governorate : undefined}
                disabled={isSubmitting}
              >
                {EGYPT_GOVERNORATES.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </Field>
              <Field
                as={Input}
                name="city"
                label="City / District"
                placeholder="e.g. Nasr City"
                error={touched.city ? errors.city : undefined}
                disabled={isSubmitting}
              />
            </div>

            <Field
              as={Textarea}
              name="address"
              label="Full Address"
              placeholder="Street name, building number, apartment, nearest landmark"
              error={touched.address ? errors.address : undefined}
              disabled={isSubmitting}
            />

            <Field
              as={Textarea}
              name="notes"
              label="Additional Notes (optional)"
              placeholder="Any notes about your order or delivery times"
              disabled={isSubmitting}
            />

            <div className="flex items-center gap-2 rounded-lg bg-secondary px-4 py-3 text-sm text-secondary-foreground">
              <FaTruck aria-hidden="true" className="shrink-0 text-accent" />
              Cash on Delivery — your order details will be confirmed by phone
              before shipping.
            </div>

            <Button
              type="submit"
              fullWidth
              size="lg"
              isLoading={isSubmitting}
              disabled={isSubmitting}
            >
              {submitLabel}
            </Button>
          </div>
        </Form>
      )}
    </Formik>
  );
}
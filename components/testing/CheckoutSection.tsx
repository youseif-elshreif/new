"use client";

import { Group, Section } from "@/components/testing/Section";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { useToast } from "@/components/ui/Toast";

export function CheckoutSection() {
  const { toast } = useToast();

  return (
    <Section title="Checkout">
      <Group
        title="CheckoutForm"
        description="Formik + Yup — name/mobile/governorate/city/address/notes fields with validation"
        column
      >
        <div className="w-full max-w-2xl">
          <CheckoutForm
            onSubmit={async (values) => {
              await new Promise((resolve) => window.setTimeout(resolve, 800));
              toast({
                type: "success",
                title: "Order confirmed (demo)",
                message: `${values.fullName} — ${values.city}, ${values.governorate}`,
              });
            }}
          />
        </div>
      </Group>
    </Section>
  );
}
"use client";

import { Field, Form, Formik } from "formik";
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaWhatsapp,
} from "react-icons/fa";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { useContact } from "@/hooks/useContact";
import { STORE } from "@/constants/store";
import {
  contactInitialValues,
  contactSchema,
  type ContactValues,
} from "@/components/contact/contactSchema";

export function ContactPageClient() {
  const { toast } = useToast();
  const { submit } = useContact();

  const handleSubmit = async (
    values: ContactValues,
    resetForm: () => void,
  ) => {
    const ok = await submit({
      ...values,
      phone: values.phone || undefined,
      subject: values.subject || undefined,
    });
    if (ok) {
      toast({
        type: "success",
        title: "Message sent",
        message: "We'll get back to you soon.",
      });
      resetForm();
    } else {
      toast({
        type: "error",
        title: "Failed to send",
        message: "Please try again in a moment.",
      });
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 px-4 py-8 sm:px-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold text-foreground">Contact Us</h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Have a question about an order, delivery or a product? Send us a
          message and we&apos;ll get back to you as soon as possible.
        </p>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[1fr_360px]">
        <Formik<ContactValues>
          initialValues={contactInitialValues}
          validationSchema={contactSchema}
          onSubmit={async (values, { setSubmitting, resetForm }) => {
            await handleSubmit(values, resetForm);
            setSubmitting(false);
          }}
        >
          {({ errors, touched, isSubmitting, handleSubmit }) => (
            <Form
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col gap-5 rounded-xl border border-border bg-surface p-5 sm:p-6"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  as={Input}
                  name="name"
                  label="Full Name"
                  placeholder="Your name"
                  error={touched.name ? errors.name : undefined}
                  disabled={isSubmitting}
                />
                <Field
                  as={Input}
                  name="email"
                  label="Email"
                  type="email"
                  placeholder="you@example.com"
                  error={touched.email ? errors.email : undefined}
                  disabled={isSubmitting}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  as={Input}
                  name="phone"
                  label="Phone (optional)"
                  placeholder="01xxxxxxxxx"
                  inputMode="tel"
                  dir="ltr"
                  error={touched.phone ? errors.phone : undefined}
                  disabled={isSubmitting}
                />
                <Field
                  as={Input}
                  name="subject"
                  label="Subject (optional)"
                  placeholder="Order / shipping / product"
                  error={touched.subject ? errors.subject : undefined}
                  disabled={isSubmitting}
                />
              </div>

              <Field
                as={Textarea}
                name="message"
                label="Message"
                placeholder="How can we help?"
                rows={5}
                error={touched.message ? errors.message : undefined}
                disabled={isSubmitting}
              />

              <div>
                <Button
                  type="submit"
                  size="lg"
                  isLoading={isSubmitting}
                  disabled={isSubmitting}
                >
                  Send Message
                </Button>
              </div>
            </Form>
          )}
        </Formik>

        <aside className="flex flex-col gap-5">
          <div className="flex flex-col gap-4 rounded-xl border border-border bg-surface p-5">
            <h2 className="text-base font-semibold text-foreground">
              Contact Details
            </h2>
            <ul className="flex flex-col gap-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2.5">
                <FaPhoneAlt aria-hidden="true" className="shrink-0 text-accent" />
                <span dir="ltr">{STORE.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <FaEnvelope aria-hidden="true" className="shrink-0 text-accent" />
                <span dir="ltr">{STORE.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <FaMapMarkerAlt
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-accent"
                />
                <span>{STORE.address}</span>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-3 rounded-xl bg-secondary p-5">
            <h2 className="text-base font-semibold text-secondary-foreground">
              Prefer to reach us directly?
            </h2>
            <a
              href={`https://wa.me/${STORE.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-whatsapp px-4 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              <FaWhatsapp aria-hidden="true" className="size-4" />
              Chat on WhatsApp
            </a>
            <a
              href={`mailto:${STORE.email}`}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-border bg-surface px-4 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
            >
              <FaEnvelope aria-hidden="true" className="size-4 text-accent" />
              Email us directly
            </a>
          </div>

          <div className="rounded-xl bg-muted p-5 text-sm text-muted-foreground">
            <h2 className="mb-1 text-base font-semibold text-foreground">
              Need help with an order?
            </h2>
            <p>
              For questions about an existing order, mention your order number
              in the message so we can help you faster.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
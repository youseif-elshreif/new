"use client";

import { FieldArray, Form, Formik } from "formik";
import * as Yup from "yup";
import { FaCheck, FaPlus, FaTrashAlt, FaTimes } from "react-icons/fa";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import type { HeroSlide } from "@/types/heroSlide";
import { cn } from "@/lib/utils/cn";

export interface HeroSlideFormRow {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  ctaLabel: string;
  ctaHref: string;
  isActive: boolean;
}

export interface HeroSlideFormValues {
  slides: HeroSlideFormRow[];
}

export interface HeroSlideFormProps {
  initialSlides?: HeroSlide[];
  onSubmit: (values: HeroSlideFormValues) => void | Promise<void>;
}

const heroSlideSchema = Yup.object({
  slides: Yup.array()
    .of(
      Yup.object({
        title: Yup.string().required("Title is required"),
        subtitle: Yup.string(),
        imageUrl: Yup.string().required("Image URL is required"),
        ctaLabel: Yup.string().required("Button label is required"),
        ctaHref: Yup.string().required("Button link is required"),
        isActive: Yup.boolean(),
      }),
    )
    .min(1, "Add at least one slide"),
});

function makeId(): string {
  return `slide-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function toFormRows(items?: HeroSlide[]): HeroSlideFormRow[] {
  if (!items || items.length === 0) {
    return [{ id: makeId(), title: "", subtitle: "", imageUrl: "", ctaLabel: "", ctaHref: "", isActive: true }];
  }
  return items.map((slide) => ({
    id: slide.id,
    title: slide.title,
    subtitle: slide.subtitle,
    imageUrl: slide.imageUrl,
    ctaLabel: slide.ctaLabel,
    ctaHref: slide.ctaHref,
    isActive: slide.isActive,
  }));
}

export function HeroSlideForm({
  initialSlides,
  onSubmit,
}: HeroSlideFormProps) {
  return (
    <Formik<HeroSlideFormValues>
      initialValues={{ slides: toFormRows(initialSlides) }}
      validationSchema={heroSlideSchema}
      onSubmit={async (values, { setSubmitting }) => {
        await onSubmit(values);
        setSubmitting(false);
      }}
    >
      {({ values, errors, touched, handleSubmit, isSubmitting }) => (
        <Form onSubmit={handleSubmit} noValidate>
          <div className="flex flex-col gap-4">
            <FieldArray
              name="slides"
              render={(arrayHelpers) => (
                <div className="flex flex-col gap-4">
                  {values.slides.map((row, index) => {
                    const rowError =
                      touched.slides?.[index] && errors.slides?.[index];
                    return (
                      <div
                        key={row.id}
                        className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-4"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-semibold">
                            Slide {index + 1}
                          </span>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                arrayHelpers.replace(index, {
                                  ...row,
                                  isActive: !row.isActive,
                                })
                              }
                              aria-pressed={row.isActive}
                              aria-label={row.isActive ? "Deactivate slide" : "Activate slide"}
                              className={cn(
                                "flex h-10 cursor-pointer items-center gap-2 rounded-lg border px-3 text-xs font-medium transition-colors",
                                row.isActive
                                  ? "border-success/30 bg-success/10 text-success"
                                  : "border-border text-muted-foreground",
                              )}
                            >
                              {row.isActive ? (
                                <>
                                  <FaCheck aria-hidden="true" /> Active
                                </>
                              ) : (
                                <>
                                  <FaTimes aria-hidden="true" /> Inactive
                                </>
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => arrayHelpers.remove(index)}
                              aria-label="Delete slide"
                              className="flex size-10 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-error/10 hover:text-error"
                            >
                              <FaTrashAlt aria-hidden="true" />
                            </button>
                          </div>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2">
                          <Input
                            name={`slides.${index}.title`}
                            label="Title"
                            placeholder="Slide title"
                            disabled={isSubmitting}
                          />
                          <Input
                            name={`slides.${index}.subtitle`}
                            label="Subtitle"
                            placeholder="Short description"
                            disabled={isSubmitting}
                          />
                        </div>
                        <Input
                          name={`slides.${index}.imageUrl`}
                          label="Image URL"
                          placeholder="/placeholders/hero-1.svg"
                          dir="ltr"
                          disabled={isSubmitting}
                        />
                        <div className="grid gap-3 sm:grid-cols-2">
                          <Input
                            name={`slides.${index}.ctaLabel`}
                            label="Button label"
                            placeholder="Shop now"
                            disabled={isSubmitting}
                          />
                          <Input
                            name={`slides.${index}.ctaHref`}
                            label="Button link"
                            placeholder="/products"
                            dir="ltr"
                            disabled={isSubmitting}
                          />
                        </div>

                        {rowError && (
                          <p role="alert" className="text-sm text-error">
                            {typeof rowError === "object" &&
                              "title" in rowError &&
                              rowError.title
                              ? (rowError.title as string)
                              : "Check this slide's data"}
                          </p>
                        )}
                      </div>
                    );
                  })}

                  {errors.slides && typeof errors.slides === "string" && (
                    <p role="alert" className="text-sm text-error">
                      {errors.slides}
                    </p>
                  )}

                  <div>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() =>
                        arrayHelpers.push({
                          id: makeId(),
                          title: "",
                          subtitle: "",
                          imageUrl: "",
                          ctaLabel: "",
                          ctaHref: "",
                          isActive: true,
                        })
                      }
                    >
                      <FaPlus aria-hidden="true" />
                      Add Slide
                    </Button>
                  </div>
                </div>
              )}
            />

            <div className="flex justify-end">
              <Button
                type="submit"
                size="lg"
                isLoading={isSubmitting}
                disabled={isSubmitting}
              >
                Save Slides
              </Button>
            </div>
          </div>
        </Form>
      )}
    </Formik>
  );
}
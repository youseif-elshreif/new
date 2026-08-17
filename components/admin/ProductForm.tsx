"use client";

import { Form, Formik } from "formik";
import * as Yup from "yup";
import { FaCheck, FaTimes } from "react-icons/fa";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import {
  ClothingSection,
  PerfumeSizesSection,
} from "@/components/admin/ProductFormSections";
import { CATEGORY, CATEGORY_LABELS } from "@/constants/categories";
import type { Category } from "@/types/category";
import { cn } from "@/lib/utils/cn";

export interface ProductSizeRow {
  label: string;
  sku: string;
  price: string;
}

export interface ProductColorRow {
  name: string;
  hex: string;
  sku: string;
}

export interface ProductFormValues {
  name: string;
  description: string;
  price: string;
  compareAtPrice: string;
  category: Category;
  imageUrl: string;
  isNew: boolean;
  isBestSeller: boolean;
  perfumeSizes: ProductSizeRow[];
  clothingSizes: string[];
  clothingColors: ProductColorRow[];
}

export interface ProductFormProps {
  initialValues?: Partial<ProductFormValues>;
  onSubmit: (values: ProductFormValues) => void | Promise<void>;
}

const productSchema = Yup.object({
  name: Yup.string().required("Product name is required"),
  description: Yup.string(),
  price: Yup.number()
    .typeError("Enter a valid number")
    .positive("Price must be greater than zero")
    .required("Price is required"),
  compareAtPrice: Yup.number()
    .typeError("Enter a valid number")
    .min(0, "Invalid value"),
  category: Yup.string()
    .oneOf([CATEGORY.PERFUMES, CATEGORY.CLOTHING], "Select a category")
    .required("Category is required"),
  imageUrl: Yup.string(),
  perfumeSizes: Yup.array()
    .of(
      Yup.object({
        label: Yup.string().required("Size is required"),
        sku: Yup.string(),
        price: Yup.number()
          .typeError("Enter a valid number")
          .positive("Price must be greater than zero")
          .required("Price is required"),
      }),
    )
    .when("category", {
      is: CATEGORY.PERFUMES,
      then: (schema) => schema.min(1, "Add at least one size"),
    }),
  clothingSizes: Yup.array()
    .of(Yup.string())
    .when("category", {
      is: CATEGORY.CLOTHING,
      then: (schema) => schema.min(1, "Add at least one size"),
    }),
  clothingColors: Yup.array()
    .of(
      Yup.object({
        name: Yup.string().required("Color name is required"),
        hex: Yup.string().required("Color code is required"),
        sku: Yup.string(),
      }),
    )
    .when("category", {
      is: CATEGORY.CLOTHING,
      then: (schema) => schema.min(1, "Add at least one color"),
    }),
});

const defaultValues: ProductFormValues = {
  name: "",
  description: "",
  price: "",
  compareAtPrice: "",
  category: CATEGORY.PERFUMES,
  imageUrl: "",
  isNew: false,
  isBestSeller: false,
  perfumeSizes: [{ label: "50 ml", sku: "", price: "" }],
  clothingSizes: [""],
  clothingColors: [{ name: "", hex: "#FFFFFF", sku: "" }],
};

function mergeInitial(initial?: Partial<ProductFormValues>): ProductFormValues {
  return { ...defaultValues, ...initial };
}

function Toggle({
  label,
  checked,
  onChange,
  disabled,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
  disabled: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onChange}
      disabled={disabled}
      className={cn(
        "flex h-11 cursor-pointer items-center gap-2 rounded-lg border px-3.5 text-sm font-medium transition-colors",
        checked
          ? "border-accent/40 bg-accent/10 text-foreground"
          : "border-border text-muted-foreground",
      )}
    >
      {checked ? <FaCheck aria-hidden="true" className="text-accent" /> : <FaTimes aria-hidden="true" />}
      {label}
    </button>
  );
}

export function ProductForm({ initialValues, onSubmit }: ProductFormProps) {
  return (
    <Formik<ProductFormValues>
      initialValues={mergeInitial(initialValues)}
      validationSchema={productSchema}
      onSubmit={async (values, { setSubmitting }) => {
        await onSubmit(values);
        setSubmitting(false);
      }}
    >
      {({ values, errors, touched, handleSubmit, setFieldValue, isSubmitting }) => {
        const isPerfume = values.category === CATEGORY.PERFUMES;
        return (
          <Form onSubmit={handleSubmit} noValidate>
            <div className="flex flex-col gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Input
                  name="name"
                  label="Product Name"
                  placeholder="e.g. Royal Oud"
                  error={touched.name ? errors.name : undefined}
                  disabled={isSubmitting}
                />
                <Select
                  name="category"
                  label="Category"
                  error={touched.category ? errors.category : undefined}
                  disabled={isSubmitting}
                >
                  <option value={CATEGORY.PERFUMES}>
                    {CATEGORY_LABELS[CATEGORY.PERFUMES]}
                  </option>
                  <option value={CATEGORY.CLOTHING}>
                    {CATEGORY_LABELS[CATEGORY.CLOTHING]}
                  </option>
                </Select>
              </div>

              <Textarea
                name="description"
                label="Description"
                placeholder="Detailed product description"
                disabled={isSubmitting}
              />

              <div className="grid gap-5 sm:grid-cols-3">
                <Input
                  name="price"
                  label="Price"
                  type="number"
                  inputMode="decimal"
                  placeholder="350"
                  error={touched.price ? errors.price : undefined}
                  disabled={isSubmitting}
                />
                <Input
                  name="compareAtPrice"
                  label="Compare-at price (optional)"
                  type="number"
                  inputMode="decimal"
                  placeholder="450"
                  error={touched.compareAtPrice ? errors.compareAtPrice : undefined}
                  disabled={isSubmitting}
                />
                <Input
                  name="imageUrl"
                  label="Image URL"
                  placeholder="/placeholders/perfume-a.svg"
                  dir="ltr"
                  error={touched.imageUrl ? errors.imageUrl : undefined}
                  disabled={isSubmitting}
                />
              </div>

              <div className="flex flex-wrap gap-3">
                <Toggle
                  label="New"
                  checked={values.isNew}
                  disabled={isSubmitting}
                  onChange={() => setFieldValue("isNew", !values.isNew)}
                />
                <Toggle
                  label="Best Seller"
                  checked={values.isBestSeller}
                  disabled={isSubmitting}
                  onChange={() => setFieldValue("isBestSeller", !values.isBestSeller)}
                />
              </div>

              {isPerfume ? <PerfumeSizesSection /> : <ClothingSection />}

              <div className="flex justify-end">
                <Button
                  type="submit"
                  size="lg"
                  isLoading={isSubmitting}
                  disabled={isSubmitting}
                >
                  Save Product
                </Button>
              </div>
            </div>
          </Form>
        );
      }}
    </Formik>
  );
}
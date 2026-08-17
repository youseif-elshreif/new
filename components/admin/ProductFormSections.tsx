"use client";

import { FieldArray, useFormikContext } from "formik";
import { FaPlus, FaTrashAlt } from "react-icons/fa";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import type { ProductFormValues } from "@/components/admin/ProductForm";

function ColorPreview({ hex }: { hex: string }) {
  return (
    <span
      aria-hidden="true"
      className="mt-1 inline-block h-8 w-8 shrink-0 rounded-full border border-border"
      style={{
        backgroundColor:
          /^#[0-9a-fA-F]{3}([0-9a-fA-F]{3})?$/.test(hex) ? hex : "transparent",
      }}
    />
  );
}

export function PerfumeSizesSection() {
  const { values, errors, touched, isSubmitting } =
    useFormikContext<ProductFormValues>();

  return (
    <FieldArray
      name="perfumeSizes"
      render={(arrayHelpers) => (
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-semibold">Sizes (Perfume)</h4>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                arrayHelpers.push({ label: "", sku: "", price: "" })
              }
            >
              <FaPlus aria-hidden="true" />
              Add Size
            </Button>
          </div>
          {values.perfumeSizes.map((row, index) => {
            const sizeError =
              touched.perfumeSizes?.[index] && errors.perfumeSizes?.[index];
            return (
              <div
                key={index}
                className="grid grid-cols-[1fr_1fr_1fr_auto] items-start gap-3"
              >
                <Input
                  name={`perfumeSizes.${index}.label`}
                  label="Size"
                  placeholder="50 ml"
                  disabled={isSubmitting}
                />
                <Input
                  name={`perfumeSizes.${index}.sku`}
                  label="SKU"
                  placeholder="PERF-1-50"
                  dir="ltr"
                  disabled={isSubmitting}
                />
                <Input
                  name={`perfumeSizes.${index}.price`}
                  label="Price"
                  type="number"
                  inputMode="decimal"
                  placeholder="350"
                  disabled={isSubmitting}
                />
                <button
                  type="button"
                  onClick={() => arrayHelpers.remove(index)}
                  aria-label={`Delete size ${index + 1}`}
                  className="mt-6 flex size-11 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-error/10 hover:text-error"
                >
                  <FaTrashAlt aria-hidden="true" />
                </button>
                {sizeError && (
                  <p
                    role="alert"
                    className="col-span-4 -mt-2 text-sm text-error"
                  >
                    {typeof sizeError === "object" && "label" in sizeError
                      ? (sizeError.label as string)
                      : "Check this size's data"}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    />
  );
}

export function ClothingSection() {
  const { values, errors, touched, isSubmitting } =
    useFormikContext<ProductFormValues>();

  return (
    <div className="flex flex-col gap-6">
      <FieldArray
        name="clothingSizes"
        render={(arrayHelpers) => (
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-semibold">Sizes (Clothing)</h4>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => arrayHelpers.push("")}
              >
                <FaPlus aria-hidden="true" />
                Add Size
              </Button>
            </div>
            <div className="flex flex-wrap items-start gap-3">
              {values.clothingSizes.map((size, index) => (
                <div key={index} className="flex items-start gap-1">
                  <Input
                    name={`clothingSizes.${index}`}
                    aria-label={`Size ${index + 1}`}
                    placeholder="M"
                    className="w-24"
                    disabled={isSubmitting}
                  />
                  <button
                    type="button"
                    onClick={() => arrayHelpers.remove(index)}
                    aria-label={`Delete size ${index + 1}`}
                    className="flex size-11 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-error/10 hover:text-error"
                  >
                    <FaTrashAlt aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
            {typeof errors.clothingSizes === "string" && (
              <p role="alert" className="text-sm text-error">
                {errors.clothingSizes}
              </p>
            )}
          </div>
        )}
      />

      <FieldArray
        name="clothingColors"
        render={(arrayHelpers) => (
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-semibold">Colors (Clothing)</h4>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  arrayHelpers.push({ name: "", hex: "#FFFFFF", sku: "" })
                }
              >
                <FaPlus aria-hidden="true" />
                Add Color
              </Button>
            </div>
            {values.clothingColors.map((color, index) => {
              const colorError =
                touched.clothingColors?.[index] && errors.clothingColors?.[index];
              return (
                <div
                  key={index}
                  className="flex flex-wrap items-end gap-3"
                >
                  <div className="flex items-center gap-2">
                    <ColorPreview hex={color.hex} />
                    <Input
                      name={`clothingColors.${index}.hex`}
                      aria-label="Color code"
                      placeholder="#FFFFFF"
                      dir="ltr"
                      className="w-32"
                      disabled={isSubmitting}
                    />
                  </div>
                  <Input
                    name={`clothingColors.${index}.name`}
                    aria-label="Color name"
                    placeholder="White"
                    className="w-32"
                    disabled={isSubmitting}
                  />
                  <Input
                    name={`clothingColors.${index}.sku`}
                    aria-label="Color SKU"
                    placeholder="CLOTH-1-W"
                    dir="ltr"
                    className="w-40"
                    disabled={isSubmitting}
                  />
                  <button
                    type="button"
                    onClick={() => arrayHelpers.remove(index)}
                    aria-label={`Delete color ${index + 1}`}
                    className="flex size-11 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-error/10 hover:text-error"
                  >
                    <FaTrashAlt aria-hidden="true" />
                  </button>
                  {colorError && (
                    <p role="alert" className="w-full text-sm text-error">
                      {typeof colorError === "object" && "name" in colorError
                        ? (colorError.name as string)
                        : "Check this color's data"}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      />
    </div>
  );
}
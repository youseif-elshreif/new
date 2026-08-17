"use client";

import { Field, FieldArray, Form, Formik } from "formik";
import * as Yup from "yup";
import { FaCheck, FaPlus, FaTrashAlt, FaTimes } from "react-icons/fa";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import type { AnnouncementBarItem } from "@/types/announcementBar";
import { cn } from "@/lib/utils/cn";

export interface AnnouncementFormRow {
  id: string;
  message: string;
  link: string;
  isActive: boolean;
}

export interface AnnouncementFormValues {
  messages: AnnouncementFormRow[];
}

export interface AnnouncementBarFormProps {
  initialMessages?: AnnouncementBarItem[];
  onSubmit: (values: AnnouncementFormValues) => void | Promise<void>;
}

const announcementSchema = Yup.object({
  messages: Yup.array()
    .of(
      Yup.object({
        message: Yup.string().required("Message text is required"),
        link: Yup.string(),
        isActive: Yup.boolean(),
      }),
    )
    .min(1, "Add at least one message"),
});

function makeId(): string {
  return `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function toFormRows(items?: AnnouncementBarItem[]): AnnouncementFormRow[] {
  if (!items || items.length === 0) {
    return [{ id: makeId(), message: "", link: "", isActive: true }];
  }
  return items.map((item) => ({
    id: item.id,
    message: item.message,
    link: item.link ?? "",
    isActive: item.isActive,
  }));
}

export function AnnouncementBarForm({
  initialMessages,
  onSubmit,
}: AnnouncementBarFormProps) {
  return (
    <Formik<AnnouncementFormValues>
      initialValues={{ messages: toFormRows(initialMessages) }}
      validationSchema={announcementSchema}
      onSubmit={async (values, { setSubmitting }) => {
        await onSubmit(values);
        setSubmitting(false);
      }}
    >
      {({ values, errors, touched, handleSubmit, isSubmitting }) => (
        <Form onSubmit={handleSubmit} noValidate>
          <div className="flex flex-col gap-4">
            <FieldArray
              name="messages"
              render={(arrayHelpers) => (
                <div className="flex flex-col gap-4">
                  {values.messages.map((row, index) => {
                    const rowError =
                      touched.messages?.[index] && errors.messages?.[index];
                    return (
                      <div
                        key={row.id}
                        className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-4"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-semibold">
                            Message {index + 1}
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
                              aria-label={
                                row.isActive ? "Deactivate message" : "Activate message"
                              }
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
                              aria-label="Delete message"
                              className="flex size-10 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-error/10 hover:text-error"
                            >
                              <FaTrashAlt aria-hidden="true" />
                            </button>
                          </div>
                        </div>

                        <Field
                          as={Input}
                          name={`messages.${index}.message`}
                          label="Message text"
                          placeholder="e.g. Free shipping over EGP 1,500"
                          disabled={isSubmitting}
                        />
                        <Field
                          as={Input}
                          name={`messages.${index}.link`}
                          label="Link (optional)"
                          placeholder="/products"
                          dir="ltr"
                          disabled={isSubmitting}
                        />
                        {rowError && (
                          <p role="alert" className="text-sm text-error">
                            {typeof rowError === "object" &&
                              "message" in rowError &&
                              rowError.message
                              ? rowError.message
                              : "Check this message's data"}
                          </p>
                        )}
                      </div>
                    );
                  })}

                  {errors.messages && typeof errors.messages === "string" && (
                    <p role="alert" className="text-sm text-error">
                      {errors.messages}
                    </p>
                  )}

                  <div>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() =>
                        arrayHelpers.push({
                          id: makeId(),
                          message: "",
                          link: "",
                          isActive: true,
                        })
                      }
                    >
                      <FaPlus aria-hidden="true" />
                      Add Message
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
                Save Bar
              </Button>
            </div>
          </div>
        </Form>
      )}
    </Formik>
  );
}
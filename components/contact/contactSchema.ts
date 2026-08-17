import * as Yup from "yup";

export const contactSchema = Yup.object({
  name: Yup.string().required("Name is required"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  phone: Yup.string(),
  subject: Yup.string(),
  message: Yup.string()
    .min(10, "Message must be at least 10 characters")
    .required("Message is required"),
});

export interface ContactValues {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export const contactInitialValues: ContactValues = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};
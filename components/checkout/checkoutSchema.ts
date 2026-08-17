import * as Yup from "yup";

export const checkoutSchema = Yup.object({
  fullName: Yup.string().required("Full name is required"),
  phone: Yup.string()
    .matches(/^01[0-2,5]{1}[0-9]{8}$/, "Invalid mobile number")
    .required("Mobile number is required"),
  governorate: Yup.string().required("Governorate is required"),
  city: Yup.string().required("City is required"),
  address: Yup.string().required("Full address is required"),
  notes: Yup.string(),
});

export interface CheckoutValues {
  fullName: string;
  phone: string;
  governorate: string;
  city: string;
  address: string;
  notes: string;
}

export const checkoutInitialValues: CheckoutValues = {
  fullName: "",
  phone: "",
  governorate: "",
  city: "",
  address: "",
  notes: "",
};
import type { Metadata } from "next";
import { ContactPageClient } from "@/components/contact/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact Us | Pilot Store",
  description:
    "Get in touch with Pilot Store — questions about orders, delivery or products.",
};

export default function ContactPage() {
  return <ContactPageClient />;
}
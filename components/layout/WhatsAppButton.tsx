import { FaWhatsapp } from "react-icons/fa";
import { STORE } from "@/constants/store";

export function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${STORE.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat with us on WhatsApp"
      className="fixed bottom-5 end-5 z-50 flex size-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-popover transition-transform hover:scale-105"
    >
      <FaWhatsapp aria-hidden="true" className="size-7" />
    </a>
  );
}
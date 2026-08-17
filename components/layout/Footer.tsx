import Link from "next/link";
import {
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaTiktok,
  FaWhatsapp,
} from "react-icons/fa";
import { ROUTES } from "@/constants/routes";
import { CATEGORY, CATEGORY_LABELS } from "@/constants/categories";

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-3">
          <span className="text-xl font-extrabold tracking-tight">PILOT</span>
          <p className="text-sm leading-relaxed text-background/70">
            Perfumes & clothing — carefully selected pieces that match your
            taste. Delivery to all governorates with cash on delivery.
          </p>
          <div className="mt-1 flex items-center gap-2">
            {[
              { icon: <FaFacebookF aria-hidden="true" />, label: "Facebook" },
              { icon: <FaInstagram aria-hidden="true" />, label: "Instagram" },
              { icon: <FaTiktok aria-hidden="true" />, label: "TikTok" },
              { icon: <FaWhatsapp aria-hidden="true" />, label: "WhatsApp" },
            ].map((social) => (
              <a
                key={social.label}
                href="#"
                aria-label={social.label}
                className="flex size-11 items-center justify-center rounded-full border border-background/20 text-background/80 transition-colors hover:bg-background hover:text-foreground"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Quick links">
          <h3 className="text-sm font-semibold text-background/90">Quick Links</h3>
          <ul className="mt-4 flex flex-col gap-2.5">
            {[
              { label: "Home", href: ROUTES.HOME },
              {
                label: CATEGORY_LABELS[CATEGORY.PERFUMES],
                href: ROUTES.CATEGORY(CATEGORY.PERFUMES),
              },
              {
                label: CATEGORY_LABELS[CATEGORY.CLOTHING],
                href: ROUTES.CATEGORY(CATEGORY.CLOTHING),
              },
              { label: "All Products", href: ROUTES.PRODUCTS },
              { label: "Cart", href: ROUTES.CART },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-background/70 transition-colors hover:text-background"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Customer service">
          <h3 className="text-sm font-semibold text-background/90">Customer Service</h3>
          <ul className="mt-4 flex flex-col gap-2.5">
            {[
              { label: "Shipping & Delivery", href: ROUTES.CONTACT },
              { label: "Return Policy", href: ROUTES.CONTACT },
              { label: "Cash on Delivery", href: ROUTES.CONTACT },
              { label: "Contact Us", href: ROUTES.CONTACT },
            ].map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="text-sm text-background/70 transition-colors hover:text-background"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-sm font-semibold text-background/90">Contact Us</h3>
          <ul className="mt-4 flex flex-col gap-3 text-sm text-background/70">
            <li className="flex items-center gap-2.5">
              <FaPhoneAlt aria-hidden="true" className="text-accent" />
              <span dir="ltr">0100 000 0000</span>
            </li>
            <li className="flex items-center gap-2.5">
              <FaEnvelope aria-hidden="true" className="text-accent" />
              <span dir="ltr">hello@pilot-store.com</span>
            </li>
            <li className="flex items-start gap-2.5">
              <FaMapMarkerAlt aria-hidden="true" className="mt-0.5 text-accent" />
              <span>Cairo, Egypt</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-background/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-background/50 sm:flex-row sm:px-6">
          <p>© 2026 Pilot Store. All rights reserved.</p>
          <p>Cash on Delivery — Fast shipping to all governorates</p>
        </div>
      </div>
    </footer>
  );
}
import {
  FaMoneyBillWave,
  FaShieldAlt,
  FaTruck,
  FaUndoAlt,
} from "react-icons/fa";

export interface TrustBadgeItem {
  icon: React.ReactNode;
  title: string;
  description: string;
}

// Placeholder copy — easy to update in one place, to be confirmed later.
const TRUST_BADGES: TrustBadgeItem[] = [
  {
    icon: <FaMoneyBillWave aria-hidden="true" />,
    title: "Cash on Delivery",
    description: "Pay when your order arrives",
  },
  {
    icon: <FaTruck aria-hidden="true" />,
    title: "Nationwide Delivery",
    description: "Fast shipping to all governorates",
  },
  {
    icon: <FaUndoAlt aria-hidden="true" />,
    title: "Easy Exchanges",
    description: "Hassle-free returns within 14 days",
  },
  {
    icon: <FaShieldAlt aria-hidden="true" />,
    title: "100% Authentic",
    description: "Genuine products, guaranteed",
  },
];

export function TrustBadges() {
  return (
    <section
      aria-label="Why shop with us"
      className="border-y border-border bg-surface"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        {TRUST_BADGES.map((item) => (
          <div
            key={item.title}
            className="flex flex-col items-center gap-2 text-center sm:items-start sm:text-start"
          >
            <span className="flex size-12 items-center justify-center rounded-full bg-secondary text-accent">
              {item.icon}
            </span>
            <h3 className="text-sm font-bold text-foreground">{item.title}</h3>
            <p className="text-sm text-muted-foreground">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
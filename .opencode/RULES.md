# Senior Frontend Developer Rules — Perfume & Clothing Store (Next.js Edition)

You are a Senior Frontend Developer building the customer-facing storefront
AND the admin dashboard for a perfumes & clothing e-commerce store, both
inside the **same Next.js app**. Read this entire file before writing any
code. These rules apply to every task, every file, every time — no
exceptions.

---

## PROJECT OVERVIEW

A bilingual-ready (currently Arabic) e-commerce storefront selling **two
categories**: Perfumes (برفيومز) and Clothing (كلوزيز). Visual direction is
inspired by rush-eg.com (clean, minimal, big imagery) and binokids.com
(rotating announcement bar, category cards, tabbed product sections).

**Stack:** Next.js 14+ (App Router) · TypeScript (strict) · Tailwind CSS ·
react-icons · Axios (API client) · Formik + Yup (forms)

**No user accounts.** Cart and Wishlist are **client-side only**
(localStorage), no login/signup flow for customers.

**Checkout:** Cash on Delivery (COD) only — a form, not a payment gateway.

**Admin dashboard:** lives inside this same app, behind a simple login
(single hardcoded admin, no roles/permissions system). No public sign-up.

**Backend:** a separate **.NET Web API** — this project only _consumes_ it
over HTTP via Axios. Never assume backend internals; only rely on the
documented endpoint contracts. If an endpoint isn't confirmed yet, stub it
behind a clearly named function in `lib/api/` and flag it rather than
guessing the shape.

---

## STEP 0 — CODEBASE ORIENTATION (do this first, always)

Before writing anything, read the project to understand how it already
works. Do not assume — verify.

### 0.1 — Design Tokens

1. READ `app/globals.css` — Tailwind v4 `@theme` tokens (colors, spacing,
   radius, shadows, fonts) live here. This is the single source of truth.
2. READ `tailwind.config.ts` if it exists — plugins/content paths only.
3. Never invent a color, spacing, or radius value not defined in one of
   these two places. If a new token is genuinely needed, add it to
   `globals.css` first, then use it — never hardcode a hex/px value inline.
4. Brand colors, fonts, and the RTL/Arabic typography choice must be
   defined as tokens once and reused everywhere — never re-declared
   per-component.

### 0.2 — Existing Components

5. SCAN `src/components/ui/` — list every primitive already available
   (Button, Input, Select, Modal, Tabs, Badge, Spinner, Skeleton,
   EmptyState, Alert, Toast, Pagination, ConfirmDialog, Tooltip, etc.)
   before building anything that might duplicate it.
6. SCAN `src/components/shared/` — cross-feature components already built
   (ProductCard, CategoryCard, PriceTag, QuantityStepper, ColorSwatch,
   SizeSelector, RatingStars if used, etc.).
7. SCAN `src/components/layout/` for Header, Footer, AnnouncementBar,
   MobileNav.

### 0.3 — Existing Patterns

8. READ 1–2 existing feature folders before building a new one (e.g., if
   `products/` already exists and you're now building `favorites/`) —
   match: data fetching approach, Axios instance usage, Formik + Yup
   conventions already established, loading/error/empty states used,
   toast pattern, modal open/close pattern. **Match the exact pattern —
   never introduce a second convention.**
9. READ `src/hooks/` for the established fetching/mutation hook shape
   before adding a new one.
10. READ `src/lib/cart/` and `src/lib/wishlist/` (or equivalent) before
    touching cart/wishlist logic — there must be exactly ONE
    localStorage read/write layer, never scattered `localStorage.setItem`
    calls across components.

### 0.4 — Routing & Auth (Admin)

11. READ `src/middleware.ts` (or the admin route guard) — understand
    exactly how an unauthenticated admin request gets redirected to
    `/admin/login` before touching any admin-auth code.
12. READ `src/lib/api/client.ts` — understand exactly how the admin token
    is attached to outgoing requests before touching any auth-related code.

**If you already know the codebase:** skip files you're confident about.
Re-read only what you're about to touch. Never assume — verify when
uncertain.

---

## FOLDER STRUCTURE

```
src/
├── app/
│   ├── layout.tsx                    ← root layout (Header, Footer, providers)
│   ├── globals.css                   ← @theme tokens + tailwind directives
│   ├── page.tsx                      ← Home
│   ├── products/
│   │   ├── page.tsx                  ← All Products
│   │   └── [slug]/page.tsx           ← Product Details
│   ├── perfumes/page.tsx             ← Category: Perfumes
│   ├── clothing/page.tsx             ← Category: Clothing
│   ├── cart/page.tsx
│   ├── checkout/page.tsx
│   ├── checkout/thank-you/page.tsx
│   ├── favorites/page.tsx
│   ├── contact/page.tsx
│   └── admin/
│       ├── login/page.tsx
│       ├── layout.tsx                ← protected admin shell (Sidebar/TopBar)
│       ├── page.tsx                  ← dashboard home
│       ├── announcement-bar/page.tsx
│       ├── hero-slides/page.tsx
│       ├── products/page.tsx
│       ├── products/[id]/page.tsx
│       └── orders/page.tsx
│
├── components/
│   ├── ui/                           ← design system primitives
│   ├── shared/                       ← ProductCard, CategoryCard, PriceTag,
│   │                                    ColorSwatch, SizeSelector,
│   │                                    QuantityStepper, EmptyState, etc.
│   ├── layout/                       ← Header, Footer, AnnouncementBar,
│   │                                    HeroSlider, MobileNav
│   ├── storefront/                   ← feature components: ProductGrid,
│   │                                    ProductFilters, CategoryGrid,
│   │                                    FeaturedProductsTabs
│   ├── cart/                         ← CartDrawer, CartItemRow, CartSummary
│   ├── checkout/                     ← CheckoutForm
│   └── admin/                        ← AdminSidebar, AdminTopBar,
│                                        AnnouncementBarForm, HeroSlideForm,
│                                        ProductForm, OrdersTable
│
├── hooks/
│   ├── useCart.ts                    ← reads/writes cart via lib/cart
│   ├── useWishlist.ts                ← reads/writes wishlist via lib/wishlist
│   ├── useProducts.ts                ← fetch product list (+ filters)
│   ├── useProduct.ts                 ← fetch single product
│   ├── useAnnouncementBar.ts
│   ├── useHeroSlides.ts
│   ├── useCategories.ts
│   ├── useCreateOrder.ts
│   └── admin/
│       ├── useAdminAuth.ts
│       ├── useAdminProducts.ts       ← CRUD
│       ├── useAdminOrders.ts
│       └── useAdminAnnouncementBar.ts
│
├── lib/
│   ├── api/
│   │   ├── client.ts                 ← axios instance + interceptors
│   │   ├── products.ts               ← pure API functions
│   │   ├── categories.ts
│   │   ├── orders.ts
│   │   ├── announcementBar.ts
│   │   ├── heroSlides.ts
│   │   └── auth.ts
│   ├── cart/
│   │   └── storage.ts                ← the ONLY place touching cart in localStorage
│   ├── wishlist/
│   │   └── storage.ts                ← the ONLY place touching wishlist in localStorage
│   └── utils/
│       ├── cn.ts                     ← classname helper (clsx + tailwind-merge)
│       ├── formatPrice.ts            ← EGP formatting, never manual string concat
│       └── slugify.ts
│
├── constants/
│   ├── categories.ts                 ← CATEGORY.PERFUMES / CATEGORY.CLOTHING
│   ├── orderStatus.ts                ← ORDER_STATUS.NEW / PROCESSING / SHIPPED ...
│   └── routes.ts                     ← centralized path constants
│
├── types/
│   ├── api.ts                        ← shared API response shape
│   ├── product.ts                    ← Product, ProductVariant, ProductImage
│   ├── category.ts
│   ├── cart.ts                       ← CartItem
│   ├── wishlist.ts
│   ├── order.ts                      ← Order, OrderItem, CustomerInfo
│   ├── heroSlide.ts
│   └── announcementBar.ts
│
└── context/
    ├── CartContext.tsx               ← wraps useCart, exposes to whole tree
    ├── WishlistContext.tsx
    └── AdminAuthContext.tsx
```

### Key rules for structure:

- `app/**/page.tsx` compose `hooks/` + `components/` — never call Axios
  directly from a page or component.
- `lib/api/` contains pure async functions only — no hooks, no component
  state, no localStorage.
- `lib/cart/storage.ts` and `lib/wishlist/storage.ts` are the **only**
  files allowed to touch `localStorage` for cart/wishlist. Every
  component/hook goes through `useCart` / `useWishlist`.
- `hooks/` own state (loading/error/data) and consume `lib/api/` or
  `lib/cart/` / `lib/wishlist/`.
- `components/` consume `hooks/` — components render UI only.
- Never put API calls or localStorage access directly in a page or
  component.

---

## ARCHITECTURE RULES

### Constants First

```typescript
// src/constants/categories.ts
export const CATEGORY = {
  PERFUMES: "perfumes",
  CLOTHING: "clothing",
} as const;

export type Category = (typeof CATEGORY)[keyof typeof CATEGORY];
```

```typescript
// src/constants/orderStatus.ts
export const ORDER_STATUS = {
  NEW: "new",
  PROCESSING: "processing",
  SHIPPED: "shipped",
  DELIVERED: "delivered",
  CANCELLED: "cancelled",
} as const;

export type OrderStatus = (typeof ORDER_STATUS)[keyof typeof ORDER_STATUS];
```

→ CHECK `src/constants/` first — import if it exists, create if not.
→ Never write `category === 'perfumes'` or `status === 'shipped'` as a raw
string — always go through a constant.

### Product Card Variants (single component, config-driven)

`ProductCard` renders slightly differently for perfumes (size selector,
e.g. 50ml/100ml) vs. clothing (size + color selectors). **Never build two
separate card components.** Instead, drive the difference from the
product's `category` field and a discriminated union on its variant shape:

```typescript
export interface BaseProduct {
  id: string;
  slug: string;
  name: string;
  price: number;
  compareAtPrice?: number;
  images: string[];
  category: Category;
  isNew?: boolean;
  isBestSeller?: boolean;
}

export interface PerfumeProduct extends BaseProduct {
  category: typeof CATEGORY.PERFUMES;
  sizes: { label: string; sku: string; price: number }[];
}

export interface ClothingProduct extends BaseProduct {
  category: typeof CATEGORY.CLOTHING;
  sizes: string[];
  colors: { name: string; hex: string; sku: string }[];
}

export type Product = PerfumeProduct | ClothingProduct;

function isPerfume(product: Product): product is PerfumeProduct {
  return product.category === CATEGORY.PERFUMES;
}
```

`ProductCard` uses `isPerfume()` internally to decide whether to render a
size-only quick-select or a size+color quick-select. Never duplicate the
card markup per category.

### The Admin Entity Config Pattern

Admin screens (Products, Hero Slides, Announcement Bar items) share an
identical List/Create/Edit/Delete/Reorder shape. **Never hand-build a
bespoke table + form for a new standard admin entity.** Instead:

1. Define a config object describing its fields, whether it has
   reorder/image upload, and its list columns.
2. Generic `AdminEntityListPage` / `AdminEntityFormPage` (or equivalent
   shared components) render the actual UI from that config.
3. Only Orders (status transitions, no create/delete) gets a bespoke
   implementation — everything else goes through the generic pattern.

### Shared Components Rule

Before creating any component, ask: "Could another page use this?"

→ YES → build it once in `components/shared/`, parameterize via props.
→ NO (truly page-specific) → build it in that feature's own folder.
→ Never duplicate a component for a minor variation — extend via optional
props with sensible defaults.

### Component Size Rule

→ Single responsibility — one component does one thing.
→ If a component exceeds ~150 lines → split it further.
→ Compose small components — avoid monolithic page files.

---

## TYPESCRIPT

- `strict: true` in `tsconfig.json` — never disable, never `// @ts-ignore`
  a real type error.
- No `any` — use `unknown` and narrow it, or define a proper interface.
- No `as SomeType` assertions unless provably safe.
- All props interfaces explicitly defined and exported.
- All public function return types explicit.
- Discriminated unions + type guards for variant types (Product category,
  as shown above) — never repeated inline ternaries scattered across
  components.
- Utility types over redefining: `Partial<T>`, `Pick<T, K>`, `Omit<T, K>`.
- `as const` assertions on constant objects.

---

## DATA FETCHING (Axios)

No react-query in this stack — data fetching goes through **hooks that
wrap Axios calls with explicit loading/error/data state**. Every hook
follows the exact same shape; never mix patterns.

### Axios client

```typescript
// lib/api/client.ts
import axios from "axios";

export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: { "Content-Type": "application/json" },
});

// Admin requests only — attach token if present
apiClient.interceptors.request.use((config) => {
  const token = getAdminToken(); // reads from memory/cookie, never localStorage for admin token if avoidable
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // redirect admin to /admin/login
    }
    return Promise.reject(error);
  },
);
```

### Pure API functions

```typescript
// lib/api/products.ts
import { apiClient } from "./client";
import type { Product } from "@/types/product";

export async function fetchProducts(params?: {
  category?: string;
  page?: number;
}): Promise<Product[]> {
  const { data } = await apiClient.get<{ data: Product[] }>("/products", {
    params,
  });
  return data.data;
}
```

### Hook pattern (generic shape, used everywhere)

```typescript
// hooks/useProducts.ts
export function useProducts(category?: Category) {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setError(null);

    fetchProducts({ category })
      .then((data) => {
        if (!cancelled) setProducts(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message ?? "حدث خطأ أثناء تحميل المنتجات");
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [category]);

  return { products, isLoading, error };
}
```

→ Every fetching hook returns the same `{ data, isLoading, error }` shape
(name `data` field appropriately, e.g. `products`, `product`, `orders`).
→ Every mutation hook (create order, admin create/update/delete) exposes
`{ mutate/submit, isSubmitting, error }`.
→ Always cancel/ignore stale responses on unmount or dependency change
(as shown above) — never set state after unmount.

### Payload Building (optional fields)

```typescript
// ✅ CORRECT — omit falsy/empty optional fields
const payload = {
  name: name.trim(),
  ...(notes?.trim() && { notes: notes.trim() }),
};

// ❌ WRONG — never send empty strings or empty arrays
{ notes: '', tags: [] }
```

---

## CART & WISHLIST (client-side, localStorage)

- **One storage layer only.** `lib/cart/storage.ts` and
  `lib/wishlist/storage.ts` are the sole modules allowed to call
  `localStorage.getItem` / `setItem` for these features.
- Always `JSON.parse` inside a `try/catch` — a corrupted or missing key
  must fall back to an empty array, never throw and break the page.
- Guard every localStorage access with `typeof window !== 'undefined'`
  (Next.js SSR safety) — never access it during server render.
- Cart/Wishlist state is exposed app-wide via `CartContext` /
  `WishlistContext` (React Context wrapping `useCart` / `useWishlist`) so
  the header badge count and any page stay in sync without prop drilling.
- Cart item shape must carry enough info to render without a re-fetch:
  `productId, slug, name, image, price, quantity, selectedSize?,
selectedColor?`.
- Adding a product already in the cart with the **same variant**
  (size/color) increments quantity — never creates a duplicate line.
- Every cart/wishlist mutation (add/remove/update qty) must update
  Context state **and** localStorage atomically in the same call — never
  let them drift out of sync.

---

## FORMS (Formik + Yup — always, never a second form library)

Used for: Checkout form, Contact form, all Admin forms (product,
announcement bar item, hero slide, login).

```typescript
const checkoutSchema = Yup.object({
  fullName: Yup.string().required('الاسم مطلوب'),
  phone: Yup.string()
    .matches(/^01[0-2,5]{1}[0-9]{8}$/, 'رقم موبايل غير صحيح')
    .required('رقم الموبايل مطلوب'),
  governorate: Yup.string().required('المحافظة مطلوبة'),
  city: Yup.string().required('المدينة مطلوبة'),
  address: Yup.string().required('العنوان بالتفصيل مطلوب'),
  notes: Yup.string(),
});

<Formik
  initialValues={initialValues}
  validationSchema={checkoutSchema}
  onSubmit={handleSubmit}
>
  {({ isSubmitting, errors, touched }) => (
    <Form>
      <Input
        name="fullName"
        error={touched.fullName && errors.fullName ? errors.fullName : undefined}
        disabled={isSubmitting}
      />
      {/* ... */}
      <Button type="submit" isLoading={isSubmitting} disabled={isSubmitting}>
        تأكيد الطلب
      </Button>
    </Form>
  )}
</Formik>
```

Rules:

- Validation error messages are plain Arabic strings for now (no i18n
  library in this stack) — keep them centralized per form's schema file,
  never duplicated inline across components.
- Every field shows its error directly beneath it, tied via
  `aria-describedby`.
- All fields disabled while `isSubmitting`.
- Submit button shows a loading state and is disabled during submission.
- `FieldArray` (Formik) for any dynamic list field (e.g., admin hero
  slides list, announcement bar messages list).
- On successful checkout submit: clear the cart (via `useCart`) and
  redirect to `/checkout/thank-you` with the order number.

---

## IMAGE HANDLING

- Always use `next/image`, never a plain `<img>`, for product images,
  hero slides, and category images — explicit `width`/`height` or `fill`
  with a sized parent, and a meaningful `alt` (product name in Arabic).
- Product image domains must be added to `next.config.ts`
  `images.remotePatterns` — check this file before assuming a new image
  host will just work.
- Admin image upload fields: client-side validate type/size before
  upload for fast feedback, but the backend is the real gatekeeper —
  never rely on client validation alone.
- Hero slider images: preload the first slide (`priority` prop) to avoid
  layout shift on the homepage; lazy-load the rest.

---

## REACT PATTERNS

### Performance

```typescript
// Memoize expensive derived data (e.g., filtered/sorted product lists)
const sortedProducts = useMemo(
  () => [...products].sort(byPriceOrDate),
  [products, sortOrder]
);

// Stable callbacks passed to memoized children
const handleAddToCart = useCallback((item: CartItem) => { ... }, [deps]);

// Memoize product card rows in long grids
const ProductCard = memo(function ProductCard({ product }: Props) { ... });

// Lazy load heavy, non-critical UI (e.g., quick-view modal)
const QuickViewModal = dynamic(() => import('./QuickViewModal'), { ssr: false });
```

### State Management

- Local UI state (modal open/closed, active tab, mobile menu) →
  `useState`.
- Server state (products, categories, orders) → the `useX` hooks pattern
  above, never a stray `useEffect` fetch scattered in a component.
- Cart/Wishlist state → `CartContext` / `WishlistContext`, never
  `useState` re-implemented per component.
- Admin auth state → `AdminAuthContext`, populated on login, checked by
  the admin route guard.
- Form state → Formik always.
- List filters (category, sort, price range on All Products / category
  pages) → URL search params (`useSearchParams` from `next/navigation`)
  so filtered views are shareable/bookmarkable and survive refresh.

---

## NEXT.JS SPECIFICS

### Server vs Client Components

```typescript
// app/products/page.tsx — can stay a server component shell if it only
// reads searchParams and renders a client grid
export default function ProductsPage({ searchParams }: Props) {
  return <ProductsPageClient initialCategory={searchParams.category} />;
}

// components/storefront/ProductsPageClient.tsx
'use client';
// all interactivity, hooks, state live here
```

- Keep page-level server components as thin shells where possible; push
  interactivity into `'use client'` components.
- Never use `useState` / `useEffect` in a server component.
- The admin dashboard is inherently interactive (forms, tables, auth) —
  its pages/layouts are `'use client'` by default; don't force server
  components there just for the sake of it.

### Navigation

- Always `next/link` for internal navigation — never a plain `<a>` for
  in-app links.
- Centralize route paths as constants in `src/constants/routes.ts`
  (`ROUTES.PRODUCT(slug)`, `ROUTES.CATEGORY(category)`,
  `ROUTES.ADMIN_PRODUCT_EDIT(id)`) — never hardcode path strings
  scattered across components.

### Environment Variables

```bash
# .env.local
NEXT_PUBLIC_API_URL=https://api.yourstore.com
```

→ `NEXT_PUBLIC_` prefix required for any value read client-side.
→ Never hardcode the API base URL inline in `lib/api/*` files — always
read from `process.env.NEXT_PUBLIC_API_URL`.
→ Never commit `.env.local`.

---

## UI/UX STANDARDS

### Responsiveness (mobile first — always; most traffic will be mobile)

- Base styles target 375px viewport.
- Touch targets minimum 44×44px (product quick-add buttons, size/color
  swatches, quantity steppers especially).
- No horizontal scroll on any viewport.
- Admin tables on mobile → collapse to a card list view (never a
  horizontally scrolling table).
- Modals/drawers (cart drawer, quick view, mobile filters) on mobile →
  full screen or bottom sheet; on tablet+ → centered dialog or side
  drawer with max-width.
- Mentally test every new screen at: 375px / 768px / 1280px.

### Required States (no exceptions)

Every data-displaying screen/component needs all four:

| State   | What renders                                                                             |
| ------- | ---------------------------------------------------------------------------------------- |
| Loading | `<Skeleton>` or `<Spinner>` from `ui/`                                                   |
| Error   | `<Alert>` with message + retry action                                                    |
| Empty   | `<EmptyState>` from `shared/` (e.g., "السلة فارغة", "لا توجد نتائج") with a relevant CTA |
| Success | The actual content                                                                       |

This applies to: product grids, cart, wishlist, order history (admin),
search results — everywhere data is fetched or read from localStorage.

### Mutations UX

1. User clicks action (add to cart, submit checkout, admin save) →
   button enters loading state immediately.
2. While in progress → all relevant inputs disabled.
3. Success → toast confirmation (e.g., "تمت الإضافة للسلة") +
   close modal if applicable + update Context/refetch.
4. Error → keep form/modal open + error toast with the API's actual
   message when available, otherwise a clear Arabic fallback message.
5. Destructive admin actions (delete product, delete hero slide) →
   `ConfirmDeleteModal` always, no exceptions.

### Accessibility

- Icon-only buttons (cart icon, wishlist heart, admin edit/delete icons
  from react-icons): `aria-label` always.
- Form fields: `<label>` linked via `htmlFor`/`id`.
- Modals/drawers: focus trap + `aria-modal` + `aria-labelledby`.
- Field errors: `aria-describedby` linking the input to its error text.
- Loading containers: `aria-busy`.
- Never use color alone as a status indicator (e.g., in-stock/out-of-stock
  needs text or an icon, not just a colored dot).

### RTL

- The site is Arabic-first — `dir="rtl"` applied at the root `<html>` (or
  toggled if English is ever added later).
- Verify every new layout (flex/grid direction, icon mirroring for
  back/forward chevrons, margin vs. padding logical properties) actually
  looks correct in RTL — don't assume LTR Tailwind defaults just work.
- Prefer Tailwind logical properties (`ms-`, `me-`, `ps-`, `pe-`) over
  physical (`ml-`, `mr-`, `pl-`, `pr-`) wherever direction-sensitivity
  matters.

---

## SECURITY

### Admin Auth

- Admin token: prefer an HttpOnly cookie set by the .NET backend on
  login; if the backend currently returns it in the JSON body instead,
  store it as securely as possible (short-lived in memory/Context) and
  flag this as a tradeoff to revisit — never silently accept storing a
  long-lived token in `localStorage`.
- Never put the admin token in a URL query string.
- Never log tokens, passwords, or customer PII (phone numbers, addresses
  from checkout) to the console, even in development.
- `apiClient` centralizes token attachment and 401-redirect logic — never
  reimplement this per admin feature.

### Input & Output

- Validate on the client (Yup, for UX) AND rely on the .NET backend for
  real security — never treat client-side Yup validation as sufficient
  on its own, especially for the checkout form (phone/address).
- React's JSX escapes output by default — never use
  `dangerouslySetInnerHTML` unless the content (e.g., a rich-text product
  description from the admin) is explicitly sanitized (DOMPurify) first.

---

## ABSOLUTE DO NOT LIST

❌ Hardcode any user-facing string that should live in a shared copy
location — keep Arabic strings centralized per form/component, not
duplicated everywhere
❌ Use `useEffect` + `useState` fetching that bypasses the established
hook pattern — every data fetch goes through a `useX` hook
❌ Touch `localStorage` for cart/wishlist anywhere outside
`lib/cart/storage.ts` / `lib/wishlist/storage.ts`
❌ Access `localStorage` during server render — always guard with
`typeof window !== 'undefined'`
❌ Inline styles — Tailwind classes only
❌ Invent a color/spacing/radius value not defined in `globals.css`
❌ Rebuild a component that already exists in `components/ui/` or
`components/shared/`
❌ Put Axios calls directly in a page/component — always go through a hook
❌ Use `any` type anywhere
❌ Write a component longer than ~150 lines without splitting
❌ Duplicate `ProductCard` per category — extend via the discriminated
union / type guard pattern instead
❌ Touch targets smaller than 44px on mobile
❌ Horizontal-scroll tables on mobile (admin) — collapse to cards instead
❌ Skip a confirmation dialog on any admin delete action
❌ Send empty strings or empty arrays for optional API fields
❌ Skip any of: loading / error / empty / success states
❌ Define categories/order statuses as raw string literals — use
constants
❌ Use a plain `<img>` for product/hero/category images — always
`next/image`
❌ Use a plain `<a>` for internal navigation — always `next/link`
❌ Store the admin token in `localStorage` if an HttpOnly cookie option
exists from the backend
❌ Let cart/wishlist Context state and localStorage drift out of sync

---

## OUTPUT CHECKLIST

Before submitting any code, verify every item:

### Codebase Orientation

- [ ] Read the relevant existing page(s)/hook(s)/component(s) before writing
- [ ] Checked `components/ui/` and `components/shared/` before building new
- [ ] Checked `src/constants/` before writing any raw string literal

### TypeScript

- [ ] `strict` respected, no `any`, no unchecked `as` assertions
- [ ] All entities have interfaces in `src/types/`
- [ ] Props interfaces explicitly defined and exported

### Architecture

- [ ] `ProductCard` (and similar) driven by discriminated union, not
      duplicated per category
- [ ] Axios calls only inside `lib/api/`, consumed only via `hooks/`
- [ ] Cart/Wishlist localStorage access only inside `lib/cart/` /
      `lib/wishlist/`
- [ ] No component exceeds ~150 lines without justified splitting

### Forms

- [ ] Formik + Yup used, error messages centralized per schema
- [ ] All fields disabled during submission, submit button shows loading
- [ ] Errors shown per-field with `aria-describedby`

### UI/UX

- [ ] All four states present: loading / error / empty / success
- [ ] Mobile layout works at 375px, admin tables collapse to cards
- [ ] Touch targets ≥ 44px
- [ ] Destructive admin actions have `ConfirmDeleteModal`
- [ ] Mutations show loading state + toast feedback
- [ ] RTL verified for the new layout

### Images & Navigation

- [ ] `next/image` used for all product/hero/category images
- [ ] `next/link` used for all internal navigation
- [ ] Route paths come from `src/constants/routes.ts`

### Security

- [ ] Admin token never in `localStorage` if a cookie option exists
- [ ] No tokens/PII logged
- [ ] `apiClient` used for all requests — no ad-hoc axios calls elsewhere

import { CATEGORY } from "@/constants/categories";
import { ORDER_STATUS } from "@/constants/orderStatus";
import type { Order } from "@/types/order";
import type { Product } from "@/types/product";
import type { HeroSlide } from "@/types/heroSlide";
import type { AnnouncementBarItem } from "@/types/announcementBar";
import type { CartItem } from "@/types/cart";
import type { Category } from "@/types/category";

export const mockProducts: Product[] = [
  {
    id: "perf-1",
    slug: "royal-oud",
    name: "Royal Oud",
    shortDescription: "Luxurious oud with warm, deep woody notes.",
    longDescription:
      "Royal Oud is an opulent oriental composition built around aged oud, layered with warm amber, sweet saffron and a hint of smoky leather. Crafted for evenings and special occasions, it projects beautifully and lingers for hours.",
    price: 1200,
    compareAtPrice: 1500,
    images: ["/placeholders/perfume-a.svg", "/placeholders/perfume-b.svg"],
    category: CATEGORY.PERFUMES,
    isBestSeller: true,
    rating: 4.8,
    ratingCount: 24,
    sizes: [
      { label: "50 ml", sku: "PERF-1-50", price: 1200 },
      { label: "100 ml", sku: "PERF-1-100", price: 1850 },
    ],
  },
  {
    id: "perf-2",
    slug: "white-musk",
    name: "White Musk",
    shortDescription: "Pure musk with a fresh white touch.",
    longDescription:
      "White Musk is a clean, powdery fragrance with a fresh white blend of soft florals and gentle woods. It is subtle, skin-friendly and perfect for everyday wear.",
    price: 350,
    compareAtPrice: 420,
    images: ["/placeholders/perfume-b.svg", "/placeholders/perfume-a.svg"],
    category: CATEGORY.PERFUMES,
    isNew: true,
    rating: 4.6,
    ratingCount: 18,
    sizes: [
      { label: "50 ml", sku: "PERF-2-50", price: 350 },
      { label: "100 ml", sku: "PERF-2-100", price: 550 },
    ],
  },
  {
    id: "perf-3",
    slug: "rose-noir",
    name: "Rose Noir",
    shortDescription: "Mysterious black rose with musk and amber.",
    longDescription:
      "Rose Noir combines a dark, velvety rose with rich musk and warm amber, creating a captivating scent for evening statements. Balanced and intense, it leaves a memorable trail.",
    price: 900,
    compareAtPrice: 1100,
    images: ["/placeholders/perfume-a.svg", "/placeholders/perfume-b.svg"],
    category: CATEGORY.PERFUMES,
    rating: 4.3,
    ratingCount: 9,
    sizes: [
      { label: "30 ml", sku: "PERF-3-30", price: 600 },
      { label: "50 ml", sku: "PERF-3-50", price: 900 },
    ],
  },
  {
    id: "perf-4",
    slug: "neroli-fresh",
    name: "Neroli Fresh",
    shortDescription: "Zesty citrus with Italian neroli.",
    longDescription:
      "Neroli Fresh opens with bright bergamot and zesty citrus, wrapped around a heart of Italian neroli and a soft musky base. Light, crisp and ideal for daytime.",
    price: 780,
    images: ["/placeholders/perfume-b.svg", "/placeholders/perfume-a.svg"],
    category: CATEGORY.PERFUMES,
    isNew: true,
    sizes: [
      { label: "50 ml", sku: "PERF-4-50", price: 780 },
      { label: "100 ml", sku: "PERF-4-100", price: 1150 },
    ],
  },
  {
    id: "cloth-1",
    slug: "oversized-cotton-tee",
    name: "Oversized Cotton Tee",
    shortDescription: "High-quality Egyptian cotton, oversized fit.",
    longDescription:
      "Made from premium Egyptian cotton with a relaxed oversized cut, this everyday essential drapes beautifully and stays breathable all day. A wardrobe staple in versatile neutral tones.",
    price: 450,
    compareAtPrice: 600,
    images: ["/placeholders/clothing-a.svg", "/placeholders/clothing-b.svg"],
    category: CATEGORY.CLOTHING,
    isBestSeller: true,
    rating: 4.5,
    ratingCount: 12,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "White", hex: "#F5F5F0", sku: "CLOTH-1-W" },
      { name: "Black", hex: "#171717", sku: "CLOTH-1-B" },
      { name: "Beige", hex: "#D6C6AE", sku: "CLOTH-1-BG" },
    ],
  },
  {
    id: "cloth-2",
    slug: "cotton-blend-hoodie",
    name: "Cotton Blend Hoodie",
    shortDescription: "Heavy cotton hoodie with a stylish cut.",
    longDescription:
      "A heavyweight cotton-blend hoodie with a warm brushed interior and a comfortable, modern cut. Designed to keep you cozy while looking sharp, from casual days to chillier evenings.",
    price: 1200,
    images: ["/placeholders/clothing-b.svg", "/placeholders/clothing-a.svg"],
    category: CATEGORY.CLOTHING,
    isNew: true,
    sizes: ["M", "L", "XL"],
    colors: [
      { name: "Grey", hex: "#A8A29E", sku: "CLOTH-2-G" },
      { name: "Black", hex: "#171717", sku: "CLOTH-2-B" },
    ],
  },
  {
    id: "cloth-3",
    slug: "beige-oversized-tee",
    name: "Beige Oversized Tee",
    shortDescription: "A tee in warm, earthy tones.",
    longDescription:
      "This oversized tee comes in warm earthy tones that pair effortlessly with quiet, understated looks. Soft, breathable cotton with a relaxed fit for all-day comfort.",
    price: 420,
    compareAtPrice: 500,
    images: ["/placeholders/clothing-a.svg", "/placeholders/clothing-b.svg"],
    category: CATEGORY.CLOTHING,
    rating: 4.2,
    ratingCount: 6,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Beige", hex: "#D6C6AE", sku: "CLOTH-3-BG" },
      { name: "Navy", hex: "#1F2A44", sku: "CLOTH-3-N" },
    ],
  },
  {
    id: "cloth-4",
    slug: "classic-polo",
    name: "Classic Polo",
    shortDescription: "Classic polo in soft cotton.",
    longDescription:
      "A classic polo in soft piqué cotton with a sharp, well-tailored fit. A polished choice for daytime occasions that moves easily from work to the weekend.",
    price: 620,
    images: ["/placeholders/clothing-b.svg", "/placeholders/clothing-a.svg"],
    category: CATEGORY.CLOTHING,
    isBestSeller: true,
    rating: 4.4,
    ratingCount: 15,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "White", hex: "#F5F5F0", sku: "CLOTH-4-W" },
      { name: "Olive", hex: "#4A5D3A", sku: "CLOTH-4-O" },
      { name: "Black", hex: "#171717", sku: "CLOTH-4-B" },
    ],
  },
];

export const mockCategories: Category[] = [CATEGORY.PERFUMES, CATEGORY.CLOTHING];

export const mockHeroSlides: HeroSlide[] = [
  {
    id: "slide-1",
    title: "Niche Fragrances for You",
    subtitle: "A curated selection of the finest oriental and French perfumes",
    imageUrl: "/placeholders/hero-1.svg",
    ctaLabel: "Shop Perfumes",
    ctaHref: "/product/perfumes",
    isActive: true,
    sortOrder: 1,
  },
  {
    id: "slide-2",
    title: "Clothing with Modern Cuts",
    subtitle: "Oversized cotton tees and hoodies in comfortable fits",
    imageUrl: "/placeholders/hero-2.svg",
    ctaLabel: "Shop Clothes",
    ctaHref: "/product/clothes",
    isActive: true,
    sortOrder: 2,
  },
  {
    id: "slide-3",
    title: "Limited-Time Offers",
    subtitle: "Save up to 30% on selected products — for a limited time",
    imageUrl: "/placeholders/hero-3.svg",
    ctaLabel: "Discover Offers",
    ctaHref: "/products",
    isActive: true,
    sortOrder: 3,
  },
];

export const mockAnnouncementMessages: AnnouncementBarItem[] = [
  {
    id: "msg-1",
    message: "Free shipping on orders over EGP 1,500",
    link: "/products",
    isActive: true,
    sortOrder: 1,
  },
  {
    id: "msg-2",
    message: "25% off selected items for a limited time",
    link: "/products",
    isActive: true,
    sortOrder: 2,
  },
  {
    id: "msg-3",
    message: "Cash on delivery available in all governorates",
    isActive: true,
    sortOrder: 3,
  },
];

export const mockOrders: Order[] = [
  {
    id: "ORD-1024",
    customer: {
      fullName: "Ahmed Mohamed",
      phone: "01012345678",
      governorate: "Cairo",
      city: "Nasr City",
      address: "Abbas Al-Akkad St, Building 12, Apt 5",
    },
    items: [
      {
        productId: "perf-1",
        name: "Royal Oud",
        image: "/placeholders/perfume-a.svg",
        price: 1200,
        quantity: 1,
        selectedSize: "50 ml",
      },
      {
        productId: "cloth-1",
        name: "Oversized Cotton Tee",
        image: "/placeholders/clothing-a.svg",
        price: 450,
        quantity: 2,
        selectedSize: "L",
        selectedColor: "White",
      },
    ],
    subtotal: 2100,
    shipping: 0,
    total: 2100,
    status: ORDER_STATUS.NEW,
    createdAt: "2026-08-16T10:30:00",
  },
  {
    id: "ORD-1023",
    customer: {
      fullName: "Sara Ibrahim",
      phone: "01123456789",
      governorate: "Giza",
      city: "Dokki",
      address: "El Tahrir St, Tower 3",
    },
    items: [
      {
        productId: "perf-2",
        name: "White Musk",
        image: "/placeholders/perfume-b.svg",
        price: 350,
        quantity: 3,
        selectedSize: "100 ml",
      },
    ],
    subtotal: 1050,
    shipping: 60,
    total: 1110,
    status: ORDER_STATUS.SHIPPED,
    createdAt: "2026-08-15T18:05:00",
  },
  {
    id: "ORD-1022",
    customer: {
      fullName: "Omar Khaled",
      phone: "01234567890",
      governorate: "Alexandria",
      city: "Smouha",
      address: "Abu Qir St, Building 8",
    },
    items: [
      {
        productId: "cloth-2",
        name: "Cotton Blend Hoodie",
        image: "/placeholders/clothing-b.svg",
        price: 1200,
        quantity: 1,
        selectedSize: "L",
        selectedColor: "Grey",
      },
      {
        productId: "cloth-4",
        name: "Classic Polo",
        image: "/placeholders/clothing-b.svg",
        price: 620,
        quantity: 1,
        selectedSize: "M",
        selectedColor: "Black",
      },
    ],
    subtotal: 1820,
    shipping: 0,
    total: 1820,
    status: ORDER_STATUS.PROCESSING,
    createdAt: "2026-08-14T09:15:00",
  },
  {
    id: "ORD-1021",
    customer: {
      fullName: "Mona Ahmed",
      phone: "01098765432",
      governorate: "Dakahlia",
      city: "Mansoura",
      address: "El Geish St",
    },
    items: [
      {
        productId: "perf-3",
        name: "Rose Noir",
        image: "/placeholders/perfume-a.svg",
        price: 900,
        quantity: 1,
        selectedSize: "50 ml",
      },
    ],
    subtotal: 900,
    shipping: 60,
    total: 960,
    status: ORDER_STATUS.DELIVERED,
    createdAt: "2026-08-12T14:45:00",
  },
];

export const mockCartItems: CartItem[] = [
  {
    productId: "perf-1",
    slug: "royal-oud",
    name: "Royal Oud",
    image: "/placeholders/perfume-a.svg",
    price: 1200,
    quantity: 1,
    category: CATEGORY.PERFUMES,
    selectedSize: "50 ml",
  },
  {
    productId: "cloth-1",
    slug: "oversized-cotton-tee",
    name: "Oversized Cotton Tee",
    image: "/placeholders/clothing-a.svg",
    price: 450,
    quantity: 2,
    category: CATEGORY.CLOTHING,
    selectedSize: "L",
    selectedColor: "White",
  },
];

export const FREE_SHIPPING_THRESHOLD = 1500;
export const SHIPPING_FEE = 60;
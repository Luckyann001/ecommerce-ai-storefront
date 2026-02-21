import { Product } from "@/lib/store/types";

export const products: Product[] = [
  {
    id: "p-aurora-hoodie",
    slug: "aurora-performance-hoodie",
    name: "Aurora Performance Hoodie",
    category: "apparel",
    description:
      "Breathable all-season hoodie with moisture-wicking knit and hidden zip pocket.",
    price: 78,
    rating: 4.7,
    tags: ["athleisure", "lightweight", "best-seller"],
    specs: [
      { label: "Material", value: "76% recycled polyester / 24% cotton" },
      { label: "Fit", value: "Athletic fit" },
      { label: "Care", value: "Machine wash cold" }
    ],
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    id: "p-nova-pack",
    slug: "nova-travel-pack-24l",
    name: "Nova Travel Pack 24L",
    category: "accessories",
    description:
      "Daily carry backpack with laptop sleeve, anti-theft pocket, and modular straps.",
    price: 112,
    rating: 4.8,
    tags: ["travel", "carry-on", "water-resistant"],
    specs: [
      { label: "Capacity", value: "24L" },
      { label: "Laptop Sleeve", value: "Fits up to 16 inches" },
      { label: "Shell", value: "Water-resistant ripstop nylon" }
    ],
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    id: "p-lumen-lamp",
    slug: "lumen-desk-lamp",
    name: "Lumen Desk Lamp",
    category: "home",
    description:
      "Adaptive LED desk lamp with touch dimmer, warm/cool modes, and USB-C power.",
    price: 64,
    rating: 4.5,
    tags: ["workspace", "led", "minimal"],
    specs: [
      { label: "Brightness", value: "900 lumens" },
      { label: "Modes", value: "4 color temperatures" },
      { label: "Power", value: "USB-C PD" }
    ],
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    id: "p-pulse-buds",
    slug: "pulse-wireless-earbuds",
    name: "Pulse Wireless Earbuds",
    category: "tech",
    description:
      "Noise-cancelling earbuds with spatial audio and 28-hour battery case.",
    price: 139,
    rating: 4.6,
    tags: ["audio", "wireless", "commute"],
    specs: [
      { label: "Battery", value: "8h + 20h case" },
      { label: "Connectivity", value: "Bluetooth 5.3" },
      { label: "Water Resistance", value: "IPX4" }
    ],
    images: [
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1545127398-14699f92334b?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    id: "p-orbit-stand",
    slug: "orbit-magnetic-phone-stand",
    name: "Orbit Magnetic Phone Stand",
    category: "accessories",
    description:
      "Foldable magnetic stand for desk and travel with dual-angle hinge.",
    price: 39,
    rating: 4.4,
    tags: ["desk", "mobile", "compact"],
    specs: [
      { label: "Material", value: "Anodized aluminum" },
      { label: "Compatibility", value: "MagSafe + magnetic cases" },
      { label: "Weight", value: "94g" }
    ],
    images: [
      "https://images.unsplash.com/photo-1512499617640-c2f999098c01?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    id: "p-cascade-bottle",
    slug: "cascade-insulated-bottle",
    name: "Cascade Insulated Bottle",
    category: "home",
    description:
      "Double-wall insulated bottle with leakproof cap and soft-touch coating.",
    price: 29,
    rating: 4.3,
    tags: ["hydration", "outdoor", "eco"],
    specs: [
      { label: "Capacity", value: "24oz" },
      { label: "Temperature", value: "Cold 24h / Hot 12h" },
      { label: "Build", value: "BPA-free stainless steel" }
    ],
    images: [
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=1200&q=80"
    ]
  }
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

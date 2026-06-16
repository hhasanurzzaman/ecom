import { Category, Product } from "./types";

export const categories: Category[] = [
  {
    id: "1",
    name: "Women's Fashion",
    slug: "womens-fashion",
    icon: "👗",
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&h=400&fit=crop",
  },
  {
    id: "2",
    name: "Men's Fashion",
    slug: "mens-fashion",
    icon: "👔",
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400&h=400&fit=crop",
  },
  {
    id: "3",
    name: "Electronics",
    slug: "electronics",
    icon: "📱",
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=400&fit=crop",
  },
  {
    id: "4",
    name: "Home & Living",
    slug: "home-living",
    icon: "🏠",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop",
  },
  {
    id: "5",
    name: "Beauty & Personal Care",
    slug: "beauty",
    icon: "💄",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop",
  },
  {
    id: "6",
    name: "Jewelry & Accessories",
    slug: "accessories",
    icon: "💍",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop",
  },
  {
    id: "7",
    name: "Sports & Outdoor",
    slug: "sports",
    icon: "⚽",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
  },
  {
    id: "8",
    name: "Toys & Games",
    slug: "toys",
    icon: "🎮",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",
  },
  {
    id: "9",
    name: "Food & Beverages",
    slug: "food",
    icon: "🍎",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=400&fit=crop",
  },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Women's Tote Bag",
    slug: "womens-tote-bag",
    description:
      "Elegant leather tote bag perfect for everyday use. Features spacious interior with multiple compartments and premium craftsmanship.",
    price: 89.99,
    originalPrice: 112.49,
    category: "Women's Fashion",
    categorySlug: "womens-fashion",
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600&h=600&fit=crop",
    ],
    rating: 4.8,
    reviewCount: 124,
    badge: "New",
    discount: 20,
    inStock: true,
    isNew: true,
  },
  {
    id: "2",
    name: "Smart Watch Series 8",
    slug: "smart-watch-series-8",
    description:
      "Advanced smartwatch with health tracking, GPS, and always-on display. Water resistant and compatible with iOS and Android.",
    price: 299.99,
    originalPrice: 352.93,
    category: "Electronics",
    categorySlug: "electronics",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600&h=600&fit=crop",
    ],
    rating: 4.9,
    reviewCount: 256,
    badge: "Sale",
    discount: 15,
    inStock: true,
  },
  {
    id: "3",
    name: "Wireless Headphones Pro",
    slug: "wireless-headphones-pro",
    description:
      "Premium noise-cancelling wireless headphones with 30-hour battery life and crystal-clear audio quality.",
    price: 149.99,
    category: "Electronics",
    categorySlug: "electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop",
    ],
    rating: 4.7,
    reviewCount: 189,
    badge: "New",
    inStock: true,
    isNew: true,
  },
  {
    id: "4",
    name: "Classic Leather Jacket",
    slug: "classic-leather-jacket",
    description:
      "Timeless leather jacket with modern fit. Made from genuine leather with soft lining for comfort.",
    price: 249.99,
    originalPrice: 312.49,
    category: "Men's Fashion",
    categorySlug: "mens-fashion",
    image: "https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1520975916090-3105956dac38?w=600&h=600&fit=crop",
    ],
    rating: 4.6,
    reviewCount: 98,
    badge: "Sale",
    discount: 20,
    inStock: true,
  },
  {
    id: "5",
    name: "Ceramic Vase Set",
    slug: "ceramic-vase-set",
    description:
      "Beautiful handcrafted ceramic vase set in soft pastel tones. Perfect for home decoration.",
    price: 45.99,
    category: "Home & Living",
    categorySlug: "home-living",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=600&fit=crop",
    ],
    rating: 4.5,
    reviewCount: 67,
    badge: "New",
    inStock: true,
    isNew: true,
  },
  {
    id: "6",
    name: "Mid-Century Armchair",
    slug: "mid-century-armchair",
    description:
      "Stylish mid-century modern armchair with green velvet upholstery. Solid wood legs and ergonomic design.",
    price: 449.99,
    originalPrice: 899.99,
    category: "Home & Living",
    categorySlug: "home-living",
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&h=600&fit=crop",
    ],
    rating: 4.9,
    reviewCount: 45,
    badge: "Sale",
    discount: 50,
    inStock: true,
  },
  {
    id: "7",
    name: "Skincare Essentials Kit",
    slug: "skincare-essentials-kit",
    description:
      "Complete skincare routine kit with cleanser, toner, serum, and moisturizer. Suitable for all skin types.",
    price: 79.99,
    category: "Beauty & Personal Care",
    categorySlug: "beauty",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&h=600&fit=crop",
    ],
    rating: 4.8,
    reviewCount: 312,
    inStock: true,
  },
  {
    id: "8",
    name: "Gold Pendant Necklace",
    slug: "gold-pendant-necklace",
    description:
      "Elegant 18k gold-plated pendant necklace with delicate chain. Perfect for everyday wear or special occasions.",
    price: 129.99,
    originalPrice: 162.49,
    category: "Jewelry & Accessories",
    categorySlug: "accessories",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=600&fit=crop",
    ],
    rating: 4.7,
    reviewCount: 156,
    badge: "Sale",
    discount: 20,
    inStock: true,
  },
  {
    id: "9",
    name: "Running Shoes Ultra",
    slug: "running-shoes-ultra",
    description:
      "Lightweight running shoes with responsive cushioning and breathable mesh upper. Built for performance.",
    price: 119.99,
    category: "Sports & Outdoor",
    categorySlug: "sports",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop",
    ],
    rating: 4.6,
    reviewCount: 234,
    badge: "New",
    inStock: true,
    isNew: true,
  },
  {
    id: "10",
    name: "Floral Summer Dress",
    slug: "floral-summer-dress",
    description:
      "Light and breezy floral print dress perfect for summer. Features adjustable straps and flattering A-line silhouette.",
    price: 69.99,
    originalPrice: 87.49,
    category: "Women's Fashion",
    categorySlug: "womens-fashion",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&h=600&fit=crop",
    ],
    rating: 4.5,
    reviewCount: 89,
    badge: "Sale",
    discount: 20,
    inStock: true,
  },
  {
    id: "11",
    name: "Bluetooth Speaker Mini",
    slug: "bluetooth-speaker-mini",
    description:
      "Compact portable Bluetooth speaker with 360° sound and 12-hour battery. IPX7 waterproof rating.",
    price: 59.99,
    category: "Electronics",
    categorySlug: "electronics",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&h=600&fit=crop",
    ],
    rating: 4.4,
    reviewCount: 178,
    inStock: true,
  },
  {
    id: "12",
    name: "Organic Cotton T-Shirt",
    slug: "organic-cotton-tshirt",
    description:
      "Soft organic cotton t-shirt in classic fit. Available in multiple colors. Sustainably sourced materials.",
    price: 34.99,
    category: "Men's Fashion",
    categorySlug: "mens-fashion",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop",
    ],
    rating: 4.3,
    reviewCount: 145,
    inStock: true,
  },
];

export const heroSlides = [
  {
    id: 1,
    tag: "NEW COLLECTION",
    title: "Discover Style That Speaks",
    subtitle: "Explore the latest trends in fashion, accessories and more.",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&h=600&fit=crop",
    cta: "Shop Now",
    link: "/shop",
  },
  {
    id: 2,
    tag: "SUMMER SALE",
    title: "Up to 50% Off Everything",
    subtitle: "Limited time offer on selected items across all categories.",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop",
    cta: "Shop Deals",
    link: "/shop?deals=true",
  },
  {
    id: 3,
    tag: "NEW ARRIVALS",
    title: "Fresh Styles Just Landed",
    subtitle: "Be the first to shop our newest collection of premium products.",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&h=600&fit=crop",
    cta: "View Collection",
    link: "/shop?new=true",
  },
  {
    id: 4,
    tag: "HOME & LIVING",
    title: "Transform Your Space",
    subtitle: "Curated furniture and decor to make your house a home.",
    image: "https://images.unsplash.com/photo-1618220179428-22790b461013?w=800&h=600&fit=crop",
    cta: "Explore Home",
    link: "/shop?category=home-living",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.categorySlug === categorySlug);
}

export function getNewArrivals(): Product[] {
  return products.filter((p) => p.isNew || p.badge === "New");
}

export function getDealProducts(): Product[] {
  return products.filter((p) => p.discount && p.discount >= 15);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
}

export const FREE_SHIPPING_THRESHOLD = 50;
export const SHIPPING_COST = 9.99;
export const TAX_RATE = 0.08;

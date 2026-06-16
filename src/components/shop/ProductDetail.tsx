"use client";

import { useState } from "react";
import Link from "next/link";
import { ProductImage } from "@/components/ui/ProductImage";
import {
  Star,
  Heart,
  ShoppingBag,
  Minus,
  Plus,
  Truck,
  RotateCcw,
  Shield,
} from "lucide-react";
import { products, formatPrice } from "@/lib/data";
import { Product } from "@/lib/types";
import { useStore } from "@/lib/store";
import { ProductCard } from "@/components/shop/ProductCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type ProductDetailProps = {
  product: Product;
};

export function ProductDetail({ product }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const { addToCart, toggleWishlist, isInWishlist } = useStore();

  const inWishlist = isInWishlist(product.id);
  const relatedProducts = products
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Shop", href: "/shop" },
          { name: product.category, href: `/shop?category=${product.categorySlug}` },
          { name: product.name },
        ]}
      />

      <div className="grid md:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 mb-12 sm:mb-16">
        <div>
          <div className="relative aspect-square bg-gray-light rounded-lg overflow-hidden mb-4">
            <ProductImage
              key={`${product.id}-main-${selectedImage}`}
              src={product.images[selectedImage] || product.image}
              alt={product.name}
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            {product.badge && (
              <span
                className={cn(
                  "absolute top-4 left-4 px-3 py-1 text-xs font-medium rounded",
                  product.badge === "New" ? "bg-black text-white" : "bg-red-500 text-white"
                )}
              >
                {product.badge === "Sale" && product.discount
                  ? `-${product.discount}%`
                  : product.badge}
              </span>
            )}
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={cn(
                    "relative w-20 h-20 rounded-md overflow-hidden border-2 transition-colors",
                    selectedImage === i ? "border-black" : "border-transparent"
                  )}
                >
                  <ProductImage
                    key={`${product.id}-thumb-${i}`}
                    src={img}
                    alt={`${product.name} view ${i + 1}`}
                    className="object-cover"
                    sizes="80px"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3">{product.name}</h1>

          <div className="flex items-center gap-2 mb-4">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    "w-4 h-4",
                    i < Math.floor(product.rating)
                      ? "text-yellow-400 fill-yellow-400"
                      : "text-gray-300"
                  )}
                />
              ))}
            </div>
            <span className="text-sm text-gray-text">
              {product.rating} ({product.reviewCount} reviews)
            </span>
          </div>

          <div className="flex items-center gap-3 mb-6">
            <span className="text-2xl font-bold">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="text-lg text-gray-text line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          <p className="text-gray-text leading-relaxed mb-8">{product.description}</p>

          <div className="flex items-center gap-4 mb-6">
            <span className="text-sm font-medium">Quantity:</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-9 h-9 rounded-md border border-gray-border flex items-center justify-center hover:bg-gray-light"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-10 text-center font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-9 h-9 rounded-md border border-gray-border flex items-center justify-center hover:bg-gray-light"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <Button
              size="lg"
              className="flex-1"
              onClick={() => addToCart(product, quantity)}
            >
              <ShoppingBag className="w-4 h-4" />
              Add to Cart
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => toggleWishlist(product)}
              className={inWishlist ? "text-red-500 border-red-200" : ""}
            >
              <Heart className="w-4 h-4" fill={inWishlist ? "currentColor" : "none"} />
              {inWishlist ? "In Wishlist" : "Add to Wishlist"}
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-border">
            {[
              { icon: Truck, text: "Free shipping over $50" },
              { icon: RotateCcw, text: "30-day returns" },
              { icon: Shield, text: "Secure checkout" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex flex-col items-center text-center gap-2">
                <Icon className="w-5 h-5 text-gray-text" />
                <span className="text-xs text-gray-text">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section>
          <h2 className="text-xl font-bold mb-6">Related Products</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

"use client";

import Link from "next/link";
import { ProductImage } from "@/components/ui/ProductImage";
import { Heart, Star } from "lucide-react";
import { Product } from "@/lib/types";
import { formatPrice } from "@/lib/data";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

type ProductCardProps = {
  product: Product;
  className?: string;
};

export function ProductCard({ product, className }: ProductCardProps) {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const inWishlist = isInWishlist(product.id);

  return (
    <div
      className={cn(
        "group relative flex flex-col bg-white rounded-lg overflow-hidden",
        className
      )}
    >
      <div className="relative aspect-square bg-gray-light overflow-hidden">
        <Link href={`/product/${product.slug}`}>
          <ProductImage
            src={product.image}
            alt={product.name}
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 50vw, 20vw"
          />
        </Link>

        {product.badge && (
          <span
            className={cn(
              "absolute top-3 left-3 px-2 py-0.5 text-xs font-medium rounded",
              product.badge === "New"
                ? "bg-black text-white"
                : "bg-red-500 text-white"
            )}
          >
            {product.badge === "Sale" && product.discount
              ? `-${product.discount}%`
              : product.badge}
          </span>
        )}

        <button
          onClick={() => toggleWishlist(product)}
          className={cn(
            "absolute top-3 right-3 w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm transition-colors",
            inWishlist ? "text-red-500" : "text-gray-text hover:text-red-500"
          )}
          aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart
            className="w-4 h-4"
            fill={inWishlist ? "currentColor" : "none"}
          />
        </button>

        <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full group-hover:translate-y-0 sm:group-hover:translate-y-0 transition-transform duration-300 max-sm:translate-y-0">
          <button
            onClick={() => addToCart(product)}
            className="w-full py-2 bg-black text-white text-sm font-medium rounded-md hover:bg-gray-800 transition-colors"
          >
            Add to Cart
          </button>
        </div>
      </div>

      <div className="p-4 flex flex-col gap-1">
        <Link
          href={`/product/${product.slug}`}
          className="text-sm font-medium text-black hover:underline line-clamp-1"
        >
          {product.name}
        </Link>
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold">{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="text-sm text-gray-text line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1">
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={cn(
                  "w-3 h-3",
                  i < Math.floor(product.rating)
                    ? "text-yellow-400 fill-yellow-400"
                    : "text-gray-300"
                )}
              />
            ))}
          </div>
          <span className="text-xs text-gray-text">({product.reviewCount})</span>
        </div>
      </div>
    </div>
  );
}

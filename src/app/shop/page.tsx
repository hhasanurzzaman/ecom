import { Suspense } from "react";
import ShopContent from "./ShopContent";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Shop",
  description:
    "Browse our full collection of fashion, electronics, home decor and accessories. Filter by category, price, rating and more.",
  path: "/shop",
});

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div>
          <div className="bg-beige border-b border-gray-border h-32 animate-pulse" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="aspect-square bg-gray-light rounded-lg animate-pulse" />
              ))}
            </div>
          </div>
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}

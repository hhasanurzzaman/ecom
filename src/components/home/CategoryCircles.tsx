import Link from "next/link";
import Image from "next/image";
import { categories } from "@/lib/data";

export function CategoryCircles() {
  const displayCategories = categories.slice(0, 8);
  const shortLabels: Record<string, string> = {
    "womens-fashion": "Women",
    "mens-fashion": "Men",
    electronics: "Electronics",
    "home-living": "Home",
    beauty: "Beauty",
    accessories: "Accessories",
    sports: "Sports",
    toys: "Toys",
  };

  return (
    <section aria-labelledby="categories-heading" className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="flex items-center justify-between mb-6 sm:mb-8">
        <h2 id="categories-heading" className="text-lg sm:text-xl md:text-2xl font-bold">Shop by Category</h2>
        <Link
          href="/shop"
          className="text-sm font-medium text-green-dark hover:underline"
        >
          View All
        </Link>
      </div>
      <div className="grid grid-cols-4 md:grid-cols-8 gap-4 md:gap-6">
        {displayCategories.map((cat) => (
          <Link
            key={cat.id}
            href={`/shop?category=${cat.slug}`}
            className="flex flex-col items-center gap-3 group"
          >
            <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden border-2 border-transparent group-hover:border-black transition-colors">
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-300"
                sizes="80px"
              />
            </div>
            <span className="text-[11px] sm:text-xs md:text-sm text-center font-medium group-hover:underline line-clamp-1">
              {shortLabels[cat.slug] || cat.name}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

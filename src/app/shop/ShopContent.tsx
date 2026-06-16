"use client";

import { useMemo, useState, useCallback } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import {
  SlidersHorizontal,
  X,
  LayoutGrid,
  List,
  Star,
  Search,
} from "lucide-react";
import { ProductCard } from "@/components/shop/ProductCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { products, categories, formatPrice } from "@/lib/data";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { ProductImage } from "@/components/ui/ProductImage";
import Link from "next/link";

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
  { value: "newest", label: "Newest" },
];

const pricePresets = [
  { label: "All", min: 0, max: 500 },
  { label: "Under $50", min: 0, max: 50 },
  { label: "$50 – $150", min: 50, max: 150 },
  { label: "$150 – $300", min: 150, max: 300 },
  { label: "Over $300", min: 300, max: 500 },
];

type ViewMode = "grid" | "list";

export default function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const categoryFilter = searchParams.get("category");
  const dealsFilter = searchParams.get("deals") === "true";
  const newFilter = searchParams.get("new") === "true";
  const searchQuery = searchParams.get("q")?.toLowerCase() ?? "";

  const [sort, setSort] = useState("featured");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [minRating, setMinRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [localSearch, setLocalSearch] = useState(searchQuery);
  const { addToCart } = useStore();

  const updateParams = useCallback(
    (updates: Record<string, string | null>) => {
      const params = new URLSearchParams(searchParams.toString());
      Object.entries(updates).forEach(([key, value]) => {
        if (value === null || value === "") params.delete(key);
        else params.set(key, value);
      });
      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [searchParams, router, pathname]
  );

  const clearAllFilters = () => {
    setPriceRange([0, 500]);
    setMinRating(0);
    setInStockOnly(false);
    setSort("featured");
    router.push("/shop");
  };

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (categoryFilter) {
      result = result.filter((p) => p.categorySlug === categoryFilter);
    }
    if (dealsFilter) {
      result = result.filter((p) => p.discount && p.discount >= 15);
    }
    if (newFilter) {
      result = result.filter((p) => p.isNew || p.badge === "New");
    }
    if (searchQuery) {
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery) ||
          p.category.toLowerCase().includes(searchQuery) ||
          p.description.toLowerCase().includes(searchQuery)
      );
    }
    if (inStockOnly) {
      result = result.filter((p) => p.inStock);
    }
    if (minRating > 0) {
      result = result.filter((p) => p.rating >= minRating);
    }

    result = result.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    switch (sort) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
    }

    return result;
  }, [categoryFilter, dealsFilter, newFilter, searchQuery, sort, priceRange, minRating, inStockOnly]);

  const activeCategory = categories.find((c) => c.slug === categoryFilter);

  const pageTitle = searchQuery
    ? `Search: "${searchQuery}"`
    : dealsFilter
      ? "Deals"
      : newFilter
        ? "New Arrivals"
        : activeCategory
          ? activeCategory.name
          : "Shop All Products";

  const activeFilterCount =
    (categoryFilter ? 1 : 0) +
    (dealsFilter ? 1 : 0) +
    (newFilter ? 1 : 0) +
    (searchQuery ? 1 : 0) +
    (inStockOnly ? 1 : 0) +
    (minRating > 0 ? 1 : 0) +
    (priceRange[0] > 0 || priceRange[1] < 500 ? 1 : 0);

  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/shop" },
    ...(activeCategory ? [{ name: activeCategory.name }] : dealsFilter ? [{ name: "Deals" }] : newFilter ? [{ name: "New Arrivals" }] : searchQuery ? [{ name: `Search` }] : []),
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    updateParams({ q: localSearch.trim() || null });
  };

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbItems.filter((i) => i.href).map((i) => ({ name: i.name, href: i.href! }))} />

      {/* Shop hero */}
      <section className="bg-beige border-b border-gray-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
          <Breadcrumbs items={breadcrumbItems} />
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2">{pageTitle}</h1>
          <p className="text-sm sm:text-base text-gray-text max-w-xl">
            Browse our curated collection of premium products. Free shipping on orders over $50.
          </p>
        </div>
      </section>

      {/* Category pills - mobile scroll */}
      <div className="border-b border-gray-border bg-white sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 overflow-x-auto scrollbar-hide">
          <div className="flex gap-2 min-w-max sm:min-w-0 sm:flex-wrap">
            <Link
              href="/shop"
              className={cn(
                "px-4 py-1.5 text-sm rounded-full border transition-colors whitespace-nowrap",
                !categoryFilter && !dealsFilter && !newFilter
                  ? "bg-black text-white border-black"
                  : "border-gray-border hover:bg-gray-light"
              )}
            >
              All
            </Link>
            <Link
              href="/shop?deals=true"
              className={cn(
                "px-4 py-1.5 text-sm rounded-full border transition-colors whitespace-nowrap",
                dealsFilter ? "bg-black text-white border-black" : "border-gray-border hover:bg-gray-light"
              )}
            >
              Deals
            </Link>
            <Link
              href="/shop?new=true"
              className={cn(
                "px-4 py-1.5 text-sm rounded-full border transition-colors whitespace-nowrap",
                newFilter ? "bg-black text-white border-black" : "border-gray-border hover:bg-gray-light"
              )}
            >
              New Arrivals
            </Link>
            {categories.slice(0, 6).map((cat) => (
              <Link
                key={cat.id}
                href={`/shop?category=${cat.slug}`}
                className={cn(
                  "px-4 py-1.5 text-sm rounded-full border transition-colors whitespace-nowrap",
                  categoryFilter === cat.slug
                    ? "bg-black text-white border-black"
                    : "border-gray-border hover:bg-gray-light"
                )}
              >
                {cat.name.split(" ")[0]}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Search bar */}
        <form onSubmit={handleSearch} className="mb-6 flex gap-2">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-text" aria-hidden="true" />
            <label htmlFor="shop-search" className="sr-only">Search products</label>
            <input
              id="shop-search"
              type="search"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-2.5 border border-gray-border rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-dark/30"
            />
          </div>
          <button type="submit" className="px-5 py-2.5 bg-black text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors">
            Search
          </button>
        </form>

        <div className="flex gap-6 lg:gap-8">
          {/* Sidebar filters - desktop */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-36 space-y-6 border border-gray-border rounded-xl p-5 bg-white">
              <div className="flex items-center justify-between">
                <h2 className="font-semibold text-sm">Filters</h2>
                {activeFilterCount > 0 && (
                  <button onClick={clearAllFilters} className="text-xs text-green-dark hover:underline">
                    Clear all
                  </button>
                )}
              </div>

              <div>
                <h3 className="text-sm font-semibold mb-3">Categories</h3>
                <ul className="space-y-0.5 max-h-48 overflow-y-auto">
                  <li>
                    <Link
                      href="/shop"
                      className={cn(
                        "block px-3 py-2 text-sm rounded-lg transition-colors",
                        !categoryFilter ? "bg-beige font-medium" : "hover:bg-gray-light"
                      )}
                    >
                      All Products
                    </Link>
                  </li>
                  {categories.map((cat) => (
                    <li key={cat.id}>
                      <Link
                        href={`/shop?category=${cat.slug}`}
                        className={cn(
                          "block px-3 py-2 text-sm rounded-lg transition-colors",
                          categoryFilter === cat.slug ? "bg-beige font-medium" : "hover:bg-gray-light"
                        )}
                      >
                        {cat.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-semibold mb-3">Price</h3>
                <div className="flex flex-wrap gap-2">
                  {pricePresets.map((preset) => (
                    <button
                      key={preset.label}
                      onClick={() => setPriceRange([preset.min, preset.max])}
                      className={cn(
                        "px-3 py-1.5 text-xs rounded-full border transition-colors",
                        priceRange[0] === preset.min && priceRange[1] === preset.max
                          ? "bg-black text-white border-black"
                          : "border-gray-border hover:bg-gray-light"
                      )}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
                <input
                  type="range"
                  min={0}
                  max={500}
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                  className="w-full accent-black mt-3"
                  aria-label="Maximum price"
                />
                <div className="flex justify-between text-xs text-gray-text mt-1">
                  <span>{formatPrice(priceRange[0])}</span>
                  <span>{formatPrice(priceRange[1])}</span>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold mb-3">Minimum Rating</h3>
                <div className="flex gap-1">
                  {[4, 3, 2, 0].map((rating) => (
                    <button
                      key={rating}
                      onClick={() => setMinRating(rating)}
                      className={cn(
                        "flex items-center gap-1 px-2.5 py-1.5 text-xs rounded-lg border transition-colors",
                        minRating === rating ? "bg-beige border-beige-dark font-medium" : "border-gray-border hover:bg-gray-light"
                      )}
                    >
                      {rating > 0 ? (
                        <>
                          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                          {rating}+
                        </>
                      ) : (
                        "All"
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="w-4 h-4 accent-black rounded"
                />
                <span className="text-sm">In stock only</span>
              </label>
            </div>
          </aside>

          {/* Mobile filter drawer */}
          {filtersOpen && (
            <div className="fixed inset-0 z-50 lg:hidden">
              <div className="absolute inset-0 bg-black/40" onClick={() => setFiltersOpen(false)} />
              <div className="absolute right-0 top-0 h-full w-full max-w-sm bg-white shadow-xl overflow-y-auto">
                <div className="flex items-center justify-between p-4 border-b border-gray-border sticky top-0 bg-white z-10">
                  <h2 className="font-semibold">Filters</h2>
                  <button onClick={() => setFiltersOpen(false)} aria-label="Close filters">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="p-4 space-y-6">
                  <div>
                    <h3 className="text-sm font-semibold mb-3">Categories</h3>
                    <ul className="space-y-1">
                      {categories.map((cat) => (
                        <li key={cat.id}>
                          <Link
                            href={`/shop?category=${cat.slug}`}
                            onClick={() => setFiltersOpen(false)}
                            className={cn(
                              "block px-3 py-2.5 text-sm rounded-lg",
                              categoryFilter === cat.slug ? "bg-beige font-medium" : "hover:bg-gray-light"
                            )}
                          >
                            {cat.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold mb-3">Price</h3>
                    <div className="flex flex-wrap gap-2">
                      {pricePresets.map((preset) => (
                        <button
                          key={preset.label}
                          onClick={() => setPriceRange([preset.min, preset.max])}
                          className={cn(
                            "px-3 py-1.5 text-xs rounded-full border",
                            priceRange[0] === preset.min && priceRange[1] === preset.max
                              ? "bg-black text-white border-black"
                              : "border-gray-border"
                          )}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" checked={inStockOnly} onChange={(e) => setInStockOnly(e.target.checked)} className="w-4 h-4 accent-black" />
                    <span className="text-sm">In stock only</span>
                  </label>
                  <button onClick={clearAllFilters} className="w-full py-2.5 text-sm border border-gray-border rounded-lg hover:bg-gray-light">
                    Clear all filters
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-5 border-b border-gray-border">
              <p className="text-sm text-gray-text">
                <span className="font-medium text-black">{filteredProducts.length}</span> product{filteredProducts.length !== 1 ? "s" : ""}
              </p>

              <div className="flex items-center gap-2 sm:gap-3 ml-auto">
                <button
                  onClick={() => setFiltersOpen(true)}
                  className="lg:hidden flex items-center gap-2 px-3 py-2 border border-gray-border rounded-lg text-sm hover:bg-gray-light"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  Filters
                  {activeFilterCount > 0 && (
                    <span className="w-5 h-5 bg-black text-white text-[10px] rounded-full flex items-center justify-center">
                      {activeFilterCount}
                    </span>
                  )}
                </button>

                <div className="hidden sm:flex items-center border border-gray-border rounded-lg overflow-hidden">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={cn("p-2 transition-colors", viewMode === "grid" ? "bg-beige" : "hover:bg-gray-light")}
                    aria-label="Grid view"
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={cn("p-2 transition-colors", viewMode === "list" ? "bg-beige" : "hover:bg-gray-light")}
                    aria-label="List view"
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>

                <label htmlFor="sort-select" className="sr-only">Sort products</label>
                <select
                  id="sort-select"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="px-3 py-2 border border-gray-border rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-dark/30"
                >
                  {sortOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Active filter chips */}
            {activeFilterCount > 0 && (
              <div className="flex flex-wrap gap-2 mb-5">
                {categoryFilter && activeCategory && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-beige text-xs rounded-full">
                    {activeCategory.name}
                    <Link href="/shop"><X className="w-3 h-3" /></Link>
                  </span>
                )}
                {dealsFilter && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-beige text-xs rounded-full">
                    On Sale
                    <Link href="/shop"><X className="w-3 h-3" /></Link>
                  </span>
                )}
                {newFilter && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-beige text-xs rounded-full">
                    New Arrivals
                    <Link href="/shop"><X className="w-3 h-3" /></Link>
                  </span>
                )}
                {searchQuery && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-beige text-xs rounded-full">
                    &quot;{searchQuery}&quot;
                    <button onClick={() => { setLocalSearch(""); updateParams({ q: null }); }}><X className="w-3 h-3" /></button>
                  </span>
                )}
                {inStockOnly && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-beige text-xs rounded-full">
                    In Stock
                    <button onClick={() => setInStockOnly(false)}><X className="w-3 h-3" /></button>
                  </span>
                )}
              </div>
            )}

            {filteredProducts.length === 0 ? (
              <div className="text-center py-16 sm:py-20 bg-gray-light rounded-xl">
                <p className="text-lg font-medium mb-2">No products found</p>
                <p className="text-sm text-gray-text mb-6">Try adjusting your filters or search query.</p>
                <button onClick={clearAllFilters} className="px-6 py-2.5 bg-black text-white text-sm rounded-lg hover:bg-gray-800">
                  View All Products
                </button>
              </div>
            ) : viewMode === "grid" ? (
              <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredProducts.map((product) => (
                  <article key={product.id} className="flex gap-4 sm:gap-6 p-4 border border-gray-border rounded-xl hover:shadow-sm transition-shadow bg-white">
                    <Link href={`/product/${product.slug}`} className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-lg overflow-hidden bg-gray-light shrink-0">
                      <ProductImage
                        src={product.image}
                        alt={product.name}
                        className="object-cover"
                        sizes="128px"
                      />
                    </Link>
                    <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <div>
                        <Link href={`/product/${product.slug}`} className="font-medium hover:underline line-clamp-2">{product.name}</Link>
                        <p className="text-xs text-gray-text mt-1">{product.category}</p>
                        <div className="flex items-center gap-1 mt-1">
                          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                          <span className="text-xs text-gray-text">{product.rating} ({product.reviewCount})</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 sm:flex-col sm:items-end">
                        <div>
                          <span className="font-semibold">{formatPrice(product.price)}</span>
                          {product.originalPrice && (
                            <span className="text-sm text-gray-text line-through ml-2">{formatPrice(product.originalPrice)}</span>
                          )}
                        </div>
                        <button
                          onClick={() => addToCart(product)}
                          className="px-4 py-2 bg-black text-white text-xs sm:text-sm rounded-lg hover:bg-gray-800 whitespace-nowrap"
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  User,
  Heart,
  ShoppingBag,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { categories } from "@/lib/data";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Shop", href: "/shop" },
  { name: "Categories", href: "/shop", hasDropdown: true },
  { name: "Deals", href: "/shop?deals=true" },
  { name: "New Arrivals", href: "/shop?new=true" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const { getCartCount, getWishlistCount, openCart } = useStore();
  const cartCount = getCartCount();
  const wishlistCount = getWishlistCount();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-xl font-bold tracking-tight shrink-0">
            Shopify
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <div key={link.name} className="relative group">
                <Link
                  href={link.href}
                  className={cn(
                    "flex items-center gap-1 text-sm font-medium transition-colors hover:text-gray-text",
                    pathname === link.href && "underline underline-offset-4"
                  )}
                >
                  {link.name}
                  {link.hasDropdown && <ChevronDown className="w-3.5 h-3.5" />}
                </Link>
                {link.name === "Categories" && (
                  <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                    <div className="bg-white border border-gray-border rounded-lg shadow-lg py-2 min-w-[220px]">
                      {categories.slice(0, 8).map((cat) => (
                        <Link
                          key={cat.id}
                          href={`/shop?category=${cat.slug}`}
                          className="block px-4 py-2 text-sm hover:bg-gray-light transition-colors"
                        >
                          {cat.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-4">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 hover:bg-gray-light rounded-full transition-colors"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>
            <Link
              href="/account"
              className="hidden sm:flex p-2 hover:bg-gray-light rounded-full transition-colors"
              aria-label="Account"
            >
              <User className="w-5 h-5" />
            </Link>
            <Link
              href="/wishlist"
              className="relative p-2 hover:bg-gray-light rounded-full transition-colors"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-black text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <button
              onClick={openCart}
              className="relative p-2 hover:bg-gray-light rounded-full transition-colors"
              aria-label="Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-black text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 hover:bg-gray-light rounded-full transition-colors"
              aria-label="Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="pb-4 animate-fade-in">
            <form action="/shop" method="get" className="flex gap-2">
              <input
                type="search"
                name="q"
                placeholder="Search products..."
                className="flex-1 px-4 py-2 border border-gray-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-black/10"
                autoFocus
              />
              <button
                type="submit"
                className="px-4 py-2 bg-black text-white text-sm rounded-md hover:bg-gray-800"
              >
                Search
              </button>
            </form>
          </div>
        )}
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-gray-border bg-white animate-fade-in">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 text-sm font-medium hover:bg-gray-light rounded-md"
              >
                {link.name}
              </Link>
            ))}
            <button
              onClick={() => setCategoriesOpen(!categoriesOpen)}
              className="px-3 py-2.5 text-sm font-medium hover:bg-gray-light rounded-md text-left flex items-center justify-between"
            >
              All Categories
              <ChevronDown
                className={cn(
                  "w-4 h-4 transition-transform",
                  categoriesOpen && "rotate-180"
                )}
              />
            </button>
            {categoriesOpen &&
              categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/shop?category=${cat.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="px-6 py-2 text-sm text-gray-text hover:text-black"
                >
                  {cat.name}
                </Link>
              ))}
          </nav>
        </div>
      )}
    </header>
  );
}

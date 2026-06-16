"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { categories } from "@/lib/data";

export function CategorySidebar() {
  return (
    <aside className="w-full lg:w-64 shrink-0 bg-white border border-gray-border rounded-lg overflow-hidden">
      <div className="px-4 py-3 border-b border-gray-border bg-gray-light">
        <h3 className="text-sm font-semibold">Shop by Categories</h3>
      </div>
      <nav className="py-1">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            href={`/shop?category=${cat.slug}`}
            className="flex items-center justify-between px-4 py-2.5 text-sm hover:bg-beige transition-colors group"
          >
            <span className="flex items-center gap-3">
              <span className="text-base">{cat.icon}</span>
              <span className="group-hover:font-medium">{cat.name}</span>
            </span>
            <ChevronRight className="w-4 h-4 text-gray-text opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>
        ))}
      </nav>
      <div className="px-4 py-3 border-t border-gray-border">
        <Link
          href="/shop"
          className="text-sm font-medium text-green-dark hover:underline"
        >
          View All Categories
        </Link>
      </div>
    </aside>
  );
}

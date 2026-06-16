import type { Metadata } from "next";
import Link from "next/link";
import { Home, Search, ShoppingBag, BookOpen } from "lucide-react";
import { EmptyState } from "@/components/ui/PageHero";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Page Not Found",
  description: "The page you are looking for could not be found.",
  noIndex: true,
});

export default function NotFound() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      <EmptyState
        icon={Search}
        title="404 — Page Not Found"
        description="Sorry, the page you're looking for doesn't exist or has been moved. Let's get you back on track."
        action={{ label: "Back to Home", href: "/" }}
      />

      <div className="max-w-md mx-auto pb-16 sm:pb-20">
        <p className="text-center text-sm text-gray-text mb-6">Or try one of these:</p>
        <div className="grid grid-cols-3 gap-3">
          <Link
            href="/"
            className="flex flex-col items-center gap-2 p-4 border border-gray-border rounded-xl hover:bg-gray-light transition-colors text-center"
          >
            <Home className="w-5 h-5" aria-hidden="true" />
            <span className="text-xs font-medium">Home</span>
          </Link>
          <Link
            href="/shop"
            className="flex flex-col items-center gap-2 p-4 border border-gray-border rounded-xl hover:bg-gray-light transition-colors text-center"
          >
            <ShoppingBag className="w-5 h-5" aria-hidden="true" />
            <span className="text-xs font-medium">Shop</span>
          </Link>
          <Link
            href="/blog"
            className="flex flex-col items-center gap-2 p-4 border border-gray-border rounded-xl hover:bg-gray-light transition-colors text-center"
          >
            <BookOpen className="w-5 h-5" aria-hidden="true" />
            <span className="text-xs font-medium">Blog</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

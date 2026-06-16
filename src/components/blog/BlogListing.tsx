"use client";

import { useMemo, useState } from "react";
import { blogPosts, blogCategories, getFeaturedPost } from "@/lib/blog";
import { BlogCard } from "@/components/blog/BlogCard";
import { PageHero } from "@/components/ui/PageHero";
import { cn } from "@/lib/utils";
import { Search } from "lucide-react";

export function BlogListing() {
  const [category, setCategory] = useState<string>("All");
  const [search, setSearch] = useState("");

  const featured = getFeaturedPost();

  const filtered = useMemo(() => {
    let posts = blogPosts.filter((p) => !p.featured || p.slug !== featured?.slug);

    if (category !== "All") {
      posts = posts.filter((p) => p.category === category);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      posts = posts.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    return posts;
  }, [category, search, featured?.slug]);

  const showFeatured = category === "All" && !search.trim() && featured;

  return (
    <>
      <PageHero
        title="Our Blog"
        description="Style tips, shopping guides, and lifestyle inspiration to help you shop smarter and live better."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Blog" },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Search */}
        <div className="relative max-w-md mb-8">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-text" aria-hidden="true" />
          <label htmlFor="blog-search" className="sr-only">Search blog posts</label>
          <input
            id="blog-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search articles..."
            className="w-full pl-10 pr-4 py-2.5 border border-gray-border rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-dark/30"
          />
        </div>

        {/* Category tabs */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2 mb-8 sm:mb-10">
          {blogCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={cn(
                "px-4 py-2 text-sm rounded-full border whitespace-nowrap transition-colors",
                category === cat
                  ? "bg-black text-white border-black"
                  : "border-gray-border hover:bg-gray-light"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured post */}
        {showFeatured && (
          <div className="mb-10 sm:mb-12">
            <BlogCard post={featured} featured />
          </div>
        )}

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 bg-gray-light rounded-xl">
            <p className="text-lg font-medium mb-2">No articles found</p>
            <p className="text-sm text-gray-text">Try a different search or category.</p>
          </div>
        ) : (
          <>
            <h2 className="text-lg sm:text-xl font-bold mb-6">
              {category === "All" ? "Latest Articles" : category}
              <span className="text-gray-text font-normal text-base ml-2">({filtered.length})</span>
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {filtered.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
          </>
        )}
      </div>
    </>
  );
}

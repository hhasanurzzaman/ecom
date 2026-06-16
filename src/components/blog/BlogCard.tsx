import Link from "next/link";
import Image from "next/image";
import { Clock, ArrowRight } from "lucide-react";
import { BlogPost } from "@/lib/types";
import { formatDate } from "@/lib/blog";
import { cn } from "@/lib/utils";

type BlogCardProps = {
  post: BlogPost;
  featured?: boolean;
  className?: string;
};

export function BlogCard({ post, featured = false, className }: BlogCardProps) {
  if (featured) {
    return (
      <article className={cn("group relative rounded-2xl overflow-hidden bg-white border border-gray-border", className)}>
        <Link href={`/blog/${post.slug}`} className="grid md:grid-cols-2 gap-0">
          <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[320px] overflow-hidden">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
            <span className="absolute top-4 left-4 px-3 py-1 bg-black text-white text-xs font-medium rounded-full">
              Featured
            </span>
          </div>
          <div className="p-6 sm:p-8 md:p-10 flex flex-col justify-center">
            <span className="text-xs font-semibold text-green-dark uppercase tracking-wide mb-3">
              {post.category}
            </span>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 group-hover:underline underline-offset-4">
              {post.title}
            </h2>
            <p className="text-sm sm:text-base text-gray-text mb-5 line-clamp-3">{post.excerpt}</p>
            <div className="flex items-center gap-4 text-xs sm:text-sm text-gray-text mb-5">
              <div className="flex items-center gap-2">
                <div className="relative w-8 h-8 rounded-full overflow-hidden">
                  <Image src={post.authorAvatar} alt={post.author} fill className="object-cover" sizes="32px" />
                </div>
                <span>{post.author}</span>
              </div>
              <span>{formatDate(post.publishedAt)}</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {post.readTime} min read
              </span>
            </div>
            <span className="inline-flex items-center gap-2 text-sm font-medium text-green-dark group-hover:gap-3 transition-all">
              Read Article <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </Link>
      </article>
    );
  }

  return (
    <article className={cn("group flex flex-col bg-white rounded-xl border border-gray-border overflow-hidden hover:shadow-md transition-shadow", className)}>
      <Link href={`/blog/${post.slug}`} className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <span className="absolute top-3 left-3 px-2.5 py-0.5 bg-white/90 backdrop-blur-sm text-xs font-medium rounded-full">
          {post.category}
        </span>
      </Link>
      <div className="p-4 sm:p-5 flex flex-col flex-1">
        <div className="flex items-center gap-2 text-xs text-gray-text mb-2">
          <span>{formatDate(post.publishedAt)}</span>
          <span>·</span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {post.readTime} min
          </span>
        </div>
        <Link href={`/blog/${post.slug}`}>
          <h2 className="text-base sm:text-lg font-semibold mb-2 group-hover:underline underline-offset-2 line-clamp-2">
            {post.title}
          </h2>
        </Link>
        <p className="text-sm text-gray-text line-clamp-2 flex-1">{post.excerpt}</p>
        <Link
          href={`/blog/${post.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-green-dark mt-4 group-hover:gap-2.5 transition-all"
        >
          Read More <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </article>
  );
}

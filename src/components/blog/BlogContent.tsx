import { BlogContentBlock } from "@/lib/types";

export function BlogContent({ blocks }: { blocks: BlogContentBlock[] }) {
  return (
    <div className="prose-custom space-y-5 sm:space-y-6">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "paragraph":
            return (
              <p key={i} className="text-base sm:text-lg text-gray-text leading-relaxed">
                {block.text}
              </p>
            );
          case "heading":
            return (
              <h2 key={i} className="text-xl sm:text-2xl font-bold text-black pt-2">
                {block.text}
              </h2>
            );
          case "list":
            return (
              <ul key={i} className="space-y-2 pl-1">
                {block.items.map((item, j) => (
                  <li key={j} className="flex items-start gap-3 text-base text-gray-text">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-dark mt-2.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            );
          case "quote":
            return (
              <blockquote
                key={i}
                className="border-l-4 border-green-dark pl-5 py-2 my-6 bg-beige/50 rounded-r-lg"
              >
                <p className="text-lg sm:text-xl font-medium italic text-black leading-relaxed">
                  &ldquo;{block.text}&rdquo;
                </p>
                {block.author && (
                  <cite className="block mt-2 text-sm text-gray-text not-italic">
                    — {block.author}
                  </cite>
                )}
              </blockquote>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}

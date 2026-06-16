import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

type PageHeroProps = {
  title: string;
  description?: string;
  breadcrumbs: { name: string; href?: string }[];
  children?: React.ReactNode;
};

export function PageHero({ title, description, breadcrumbs, children }: PageHeroProps) {
  return (
    <section className="bg-beige border-b border-gray-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 md:py-12">
        <Breadcrumbs items={breadcrumbs} />
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-3">{title}</h1>
        {description && (
          <p className="text-sm sm:text-base text-gray-text max-w-2xl">{description}</p>
        )}
        {children}
      </div>
    </section>
  );
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  action?: { label: string; href: string };
}) {
  return (
    <div className="text-center py-16 sm:py-20">
      <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-5 rounded-full bg-beige flex items-center justify-center">
        <Icon className="w-8 h-8 sm:w-10 sm:h-10 text-gray-text" />
      </div>
      <h2 className="text-xl sm:text-2xl font-bold mb-2">{title}</h2>
      <p className="text-sm sm:text-base text-gray-text mb-6 max-w-md mx-auto">{description}</p>
      {action && (
        <Link
          href={action.href}
          className="inline-flex px-6 py-2.5 bg-black text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors"
        >
          {action.label}
        </Link>
      )}
    </div>
  );
}

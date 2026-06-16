import { CategorySidebar } from "@/components/home/CategorySidebar";
import { HeroSection } from "@/components/home/HeroSection";
import { CategoryCircles } from "@/components/home/CategoryCircles";
import { NewArrivals } from "@/components/home/NewArrivals";
import { DealOfDay } from "@/components/home/DealOfDay";
import { FeatureBar } from "@/components/layout/Footer";
import { getNewArrivals, products } from "@/lib/data";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Home",
  description:
    "Discover style that speaks. Shop the latest fashion, electronics, home decor and accessories with free shipping on orders over $50.",
  path: "/",
});

export default function HomePage() {
  const newArrivals = getNewArrivals();

  return (
    <>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-6 md:py-8">
        <div className="flex flex-col lg:flex-row gap-4 md:gap-6">
          <CategorySidebar />
          <HeroSection />
        </div>
      </section>

      <FeatureBar />
      <CategoryCircles />
      <NewArrivals products={newArrivals.length > 0 ? newArrivals : products.slice(0, 6)} />
      <DealOfDay />
      <NewArrivals products={products.slice(0, 8)} title="Trending Now" />
    </>
  );
}

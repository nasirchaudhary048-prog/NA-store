import { Hero } from "@/components/home/Hero";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { FlashSale } from "@/components/home/FlashSale";
import { ProductRail } from "@/components/home/ProductRail";
import { Testimonials } from "@/components/home/Testimonials";
import { Newsletter } from "@/components/home/Newsletter";
import { FAQSection } from "@/components/home/FAQSection";
import { getProductsByTag } from "@/data/products";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <CategoryGrid />
      <ProductRail eyebrow="Loved by customers" title="Best Sellers" products={getProductsByTag("best-seller")} viewAllHref="/shop?tag=best-seller" />
      <FlashSale />
      <ProductRail eyebrow="Just In" title="New Arrivals" products={getProductsByTag("new-arrival")} viewAllHref="/shop?tag=new-arrival" />
      <ProductRail eyebrow="Right Now" title="Trending Products" products={getProductsByTag("trending")} viewAllHref="/shop?tag=trending" />
      <ProductRail eyebrow="Picked For You" title="Recommended" products={getProductsByTag("recommended")} viewAllHref="/shop?tag=recommended" />
      <Testimonials />
      <Newsletter />
      <FAQSection />
    </main>
  );
}

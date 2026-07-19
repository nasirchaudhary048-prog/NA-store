import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProductBySlug, getProductsByCategory, products } from "@/data/products";
import { Gallery } from "@/components/product/Gallery";
import { BuyBox } from "@/components/product/BuyBox";
import { ProductCard } from "@/components/product/ProductCard";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description,
    openGraph: { images: [product.images[0]] },
  };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const related = getProductsByCategory(product.category).filter((p) => p.id !== product.id).slice(0, 4);
  const frequentlyBought = products.filter((p) => p.category !== product.category).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images,
    brand: { "@type": "Brand", name: product.brand },
    offers: {
      "@type": "Offer",
      priceCurrency: product.currency,
      price: product.price,
      availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
    aggregateRating: product.reviewCount > 0 ? {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    } : undefined,
  };

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      {/* eslint-disable-next-line react/no-danger */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="grid gap-12 md:grid-cols-2">
        <Gallery images={product.images} name={product.name} />
        <BuyBox product={product} />
      </div>

      <section className="mt-16 grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="mb-4 font-display text-xl font-semibold">Specifications</h2>
          <table className="w-full text-sm">
            <tbody>
              {Object.entries(product.specifications).map(([k, v]) => (
                <tr key={k} className="border-b border-neutral-100">
                  <td className="py-2 font-semibold text-neutral-500">{k}</td>
                  <td className="py-2">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div>
          <h2 className="mb-4 font-display text-xl font-semibold">Ratings &amp; Reviews</h2>
          <p className="text-sm text-neutral-500">
            {product.rating.toFixed(1)} average from {product.reviewCount} verified buyers. Full review submission
            and Q&amp;A threads connect here once the reviews API/DB module is wired up.
          </p>
        </div>
      </section>

      {frequentlyBought.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 font-display text-xl font-semibold">Frequently Bought Together</h2>
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3">
            {frequentlyBought.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 font-display text-xl font-semibold">Related Products</h2>
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </main>
  );
}

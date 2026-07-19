import { MetadataRoute } from "next";
import { products } from "@/data/products";
import { categories } from "@/data/categories";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "", "/shop", "/about", "/contact", "/faq", "/careers",
    "/privacy-policy", "/terms", "/shipping-policy", "/return-policy",
  ].map((route) => ({ url: `${BASE_URL}${route}`, lastModified: new Date() }));

  const categoryRoutes = categories.map((c) => ({ url: `${BASE_URL}/category/${c.slug}`, lastModified: new Date() }));
  const productRoutes = products.map((p) => ({ url: `${BASE_URL}/product/${p.slug}`, lastModified: new Date() }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes];
}

import siteData from "@/data/site.json";
import categoriesData from "@/data/categories.json";
import productsData from "@/data/products.json";
import reviewsData from "@/data/reviews.json";
import guidesData from "@/data/guides.json";
import type {
  CareGuide,
  Category,
  Product,
  ProductSize,
  Review,
  SiteConfig,
} from "@/types";

export const siteConfig = siteData as SiteConfig;
export const categories = categoriesData as Category[];
export const products = productsData as Product[];
export const reviews = reviewsData as Review[];
export const guides = guidesData as CareGuide[];

export function formatPrice(amount: number): string {
  return `${siteConfig.currencySymbol}${amount.toLocaleString("en-IN")}`;
}

export function getSizeAdjustedPrice(basePrice: number, size: ProductSize): number {
  if (size === "S") return Math.round(basePrice * 0.85);
  if (size === "L") return Math.round(basePrice * 1.25);
  return basePrice;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getGuideBySlug(slug: string): CareGuide | undefined {
  return guides.find((g) => g.slug === slug);
}

export function getDealsOfTheDay(): Product[] {
  return products.filter((p) => p.isDealOfTheDay);
}

export function getFeaturedFish(): Product[] {
  return products.filter((p) => p.isFeatured);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = products.filter(
    (p) => p.categorySlug === product.categorySlug && p.id !== product.id
  );
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }
  const others = products.filter(
    (p) => p.categorySlug !== product.categorySlug && p.id !== product.id
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function buildWhatsAppLink(message: string): string {
  const cleanNumber = siteConfig.whatsappNumber.replace(/[^0-9]/g, "");
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

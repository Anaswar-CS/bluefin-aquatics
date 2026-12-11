import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetailClient from "@/components/shop/ProductDetailClient";
import {
  getProductBySlug,
  getRelatedProducts,
  products,
  siteConfig,
} from "@/lib/data";

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  return {
    title: product.name,
    description: `${product.shortDescription} Care difficulty: ${product.care.difficulty}. Available at ${siteConfig.storeName}.`,
    openGraph: {
      title: `${product.name} | ${siteConfig.storeName}`,
      description: product.shortDescription,
      images: [{ url: product.images[0], width: 1200, height: 1200 }],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const related = getRelatedProducts(product, 4);
  return <ProductDetailClient product={product} related={related} />;
}

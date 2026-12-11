import { ArrowLeft, Clock, MessageCircle, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ImageWithSkeleton from "@/components/ui/ImageWithSkeleton";
import { buildWhatsAppLink, getGuideBySlug, guides, siteConfig } from "@/lib/data";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return { title: "Guide Not Found" };

  return {
    title: guide.title,
    description: guide.summary,
  };
}

export default async function CareGuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  const waUrl = buildWhatsAppLink(
    `Hi ${siteConfig.storeName}! I just read "${guide.title}" and have a question about my tank.`
  );

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-8">
      <Link
        href="/care-guide"
        className="inline-flex items-center gap-1.5 text-sm font-bold text-teal hover:text-navy min-h-[44px]"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Care Guides</span>
      </Link>

      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
          <span className="rounded-full bg-aqua-soft text-teal-dark px-3 py-1">
            {guide.category}
          </span>
          <span className="inline-flex items-center gap-1 text-navy/65">
            <Clock className="w-3.5 h-3.5 text-teal" />
            {guide.readTime}
          </span>
          <span className="inline-flex items-center gap-1 text-navy/65">
            <ShieldCheck className="w-3.5 h-3.5 text-teal" />
            {guide.difficulty}
          </span>
        </div>

        <h1 className="font-heading font-bold text-3xl sm:text-4xl text-navy leading-tight">
          {guide.title}
        </h1>
        <p className="text-base sm:text-lg text-navy/75 leading-relaxed">
          {guide.summary}
        </p>
      </header>

      <div className="relative aspect-[16/9] rounded-3xl overflow-hidden shadow-card border border-navy/10 bg-navy-dark">
        <ImageWithSkeleton
          src={guide.image}
          alt={guide.title}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 896px"
          wrapperClassName="w-full h-full"
          className="object-cover"
        />
      </div>

      <div className="space-y-6">
        {guide.sections.map((section) => (
          <section
            key={section.heading}
            className="rounded-3xl bg-white border border-navy/10 p-6 sm:p-8 shadow-sm space-y-3"
          >
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-navy">
              {section.heading}
            </h2>
            <p className="text-sm sm:text-base text-navy/80 leading-relaxed">
              {section.body}
            </p>
          </section>
        ))}
      </div>

      <div className="rounded-3xl bg-gradient-to-r from-navy to-teal text-white p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-heading font-bold text-xl">
            Need help checking your water parameters?
          </h3>
          <p className="text-sm text-white/80 mt-1">
            Send a photo of your tank or test kit on WhatsApp for free advice.
          </p>
        </div>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[48px] px-5 rounded-xl bg-coral hover:bg-coral-hover text-white font-semibold text-sm inline-flex items-center gap-2 shrink-0"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Ask Our Aquarist</span>
        </a>
      </div>
    </article>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { guides } from "@/data/guides";
import { SITE_NAME, SITE_URL } from "@/data/cars";
import { Breadcrumbs, JsonLd, breadcrumbJsonLd } from "@/components/ui";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = guides.find((g) => g.slug === slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: `/guides/${guide.slug}/` },
    openGraph: { type: "article", title: guide.title, description: guide.description },
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = guides.find((g) => g.slug === slug);
  if (!guide) notFound();
  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Guides", href: "/guides/" },
    { label: guide.title },
  ];
  const others = guides.filter((g) => g.slug !== guide.slug);

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 sm:py-12">
      <JsonLd data={breadcrumbJsonLd(crumbs, SITE_URL)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: guide.title,
          description: guide.description,
          dateModified: guide.updated,
          author: { "@type": "Organization", name: SITE_NAME },
          publisher: { "@type": "Organization", name: SITE_NAME },
          mainEntityOfPage: `${SITE_URL}/guides/${guide.slug}/`,
        }}
      />
      <Breadcrumbs items={crumbs} />
      <article className="max-w-[72ch]">
        <h1 className="text-[32px] font-extrabold leading-tight tracking-tight text-ink sm:text-[40px]">{guide.title}</h1>
        <p className="tnum mt-3 text-sm font-semibold uppercase tracking-wide text-muted">
          {guide.minutes} min read · Updated {guide.updated}
        </p>
        <p className="mt-5 text-lg leading-relaxed text-muted">{guide.description}</p>
        {guide.sections.map((section) => (
          <section key={section.heading} className="mt-10">
            <h2 className="text-2xl font-bold tracking-tight text-ink">{section.heading}</h2>
            {section.paragraphs.map((para, i) => (
              <p key={i} className="mt-4 leading-[1.75] text-ink/90">{para}</p>
            ))}
          </section>
        ))}
      </article>
      <nav aria-label="More guides" className="mt-14 max-w-[72ch]">
        <h2 className="text-xl font-bold text-ink">More guides</h2>
        <ul className="mt-3 divide-y divide-line border-y border-line">
          {others.map((g) => (
            <li key={g.slug}>
              <Link href={`/guides/${g.slug}/`} className="group flex min-h-[56px] items-center justify-between gap-3 py-3 font-semibold text-ink hover:text-primary">
                {g.title}
                <ArrowRight size={18} aria-hidden className="text-muted transition group-hover:translate-x-1 group-hover:text-primary" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

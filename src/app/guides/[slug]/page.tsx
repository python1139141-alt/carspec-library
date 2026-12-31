import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { guides } from "@/data/guides";
import { SITE_NAME, SITE_URL } from "@/data/cars";
import { Breadcrumbs, JsonLd, breadcrumbJsonLd } from "@/components/ui";
import { Faq } from "@/components/interactive";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = guides.find((g) => g.slug === slug);
  if (!guide) return {};
  return {
    title: guide.seoTitle,
    description: guide.description,
    alternates: { canonical: `/guides/${guide.slug}/` },
    openGraph: {
      type: "article",
      title: guide.seoTitle,
      description: guide.description,
      images: [{ url: `${SITE_URL}${guide.image}`, width: 1280, height: 720, alt: guide.imageAlt }],
    },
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
  const related = guide.relatedGuides
    .map((s) => guides.find((g) => g.slug === s))
    .filter((g): g is NonNullable<typeof g> => Boolean(g));
  const others = guides.filter((g) => g.slug !== guide.slug && !guide.relatedGuides.includes(g.slug));

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 sm:py-12">
      <JsonLd data={breadcrumbJsonLd(crumbs, SITE_URL)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: guide.title,
          description: guide.description,
          image: `${SITE_URL}${guide.image}`,
          dateModified: guide.updated,
          author: { "@type": "Organization", name: SITE_NAME },
          publisher: { "@type": "Organization", name: SITE_NAME },
          mainEntityOfPage: `${SITE_URL}/guides/${guide.slug}/`,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: guide.faq.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }}
      />
      <Breadcrumbs items={crumbs} />
      <article className="max-w-[72ch]">
        <h1 className="text-[32px] font-extrabold leading-tight tracking-tight text-ink sm:text-[40px]">{guide.title}</h1>
        <p className="tnum mt-3 text-sm font-semibold uppercase tracking-wide text-muted">
          {guide.minutes} min read · Updated {guide.updated}
        </p>
        <p className="mt-5 text-lg leading-relaxed text-ink/90">{guide.intro}</p>
        <figure className="mt-7">
          <div className="overflow-hidden rounded-lg border border-line">
            <img
              src={`${BASE}${guide.image}`}
              alt={guide.imageAlt}
              width={1280}
              height={720}
              className="aspect-video h-full w-full object-cover"
            />
          </div>
          <figcaption className="mt-2 text-xs text-muted">
            Photo:{" "}
            <a href={guide.imageCredit.sourceUrl} target="_blank" rel="noreferrer" className="underline hover:text-primary">
              {guide.imageCredit.author}
            </a>{" "}
            ·{" "}
            <a href={guide.imageCredit.licenceUrl} target="_blank" rel="noreferrer" className="underline hover:text-primary">
              {guide.imageCredit.licence}
            </a>{" "}
            via Wikimedia Commons
          </figcaption>
        </figure>
        {guide.sections.map((section) => (
          <section key={section.heading} className="mt-10">
            <h2 className="text-2xl font-bold tracking-tight text-ink">{section.heading}</h2>
            {section.paragraphs.map((para, i) => (
              <p key={i} className="mt-4 leading-[1.75] text-ink/90">{para}</p>
            ))}
            {section.table && (
              <div className="mt-6 overflow-x-auto rounded-lg border border-line">
                <table className="w-full min-w-[560px] text-left text-[15px]">
                  <caption className="bg-surface px-4 py-3 text-left text-sm font-semibold text-muted">
                    {section.table.caption}
                  </caption>
                  <thead>
                    <tr className="border-t border-line bg-surface/60">
                      {section.table.headers.map((h) => (
                        <th key={h} scope="col" className="px-4 py-3 font-bold text-ink">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {section.table.rows.map((row, ri) => (
                      <tr key={ri} className="border-t border-line">
                        {row.map((cell, ci) =>
                          ci === 0 ? (
                            <th key={ci} scope="row" className="tnum px-4 py-3 font-semibold text-ink">{cell}</th>
                          ) : (
                            <td key={ci} className="tnum px-4 py-3 text-ink/90">{cell}</td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ))}
        <section className="mt-12 rounded-lg border border-line bg-surface p-6">
          <h2 className="text-xl font-bold text-ink">Find your car&apos;s exact numbers</h2>
          <ul className="mt-3 space-y-2">
            {guide.links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="group inline-flex min-h-[32px] items-center gap-2 font-semibold text-primary hover:underline">
                  {link.label}
                  <ArrowRight size={16} aria-hidden className="transition group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section className="mt-12">
          <h2 className="text-2xl font-bold tracking-tight text-ink">Frequently asked questions</h2>
          <div className="mt-4">
            <Faq items={guide.faq.map((f) => ({ q: f.question, a: f.answer }))} />
          </div>
        </section>
      </article>
      <nav aria-label="Related guides" className="mt-14 max-w-[72ch]">
        <h2 className="text-xl font-bold text-ink">Related guides</h2>
        <ul className="mt-3 divide-y divide-line border-y border-line">
          {[...related, ...others].map((g) => (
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

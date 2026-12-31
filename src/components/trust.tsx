import Link from "next/link";
import { Breadcrumbs, JsonLd, breadcrumbJsonLd } from "@/components/ui";
import { SITE_URL } from "@/data/cars";

export function TrustPage({
  title, intro, sections, crumbs,
}: {
  title: string;
  intro: string;
  sections: { heading: string; paragraphs: string[] }[];
  crumbs: { label: string; href?: string }[];
}) {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 sm:py-12">
      <JsonLd data={breadcrumbJsonLd(crumbs, SITE_URL)} />
      <Breadcrumbs items={crumbs} />
      <div className="max-w-[72ch]">
        <h1 className="text-[32px] font-extrabold leading-tight tracking-tight text-ink sm:text-[40px]">{title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">{intro}</p>
        {sections.map((section) => (
          <section key={section.heading} className="mt-10">
            <h2 className="text-2xl font-bold tracking-tight text-ink">{section.heading}</h2>
            {section.paragraphs.map((para, i) => (
              <p key={i} className="mt-4 leading-[1.75] text-ink/90">{para}</p>
            ))}
          </section>
        ))}
        <p className="mt-12 border-t border-line pt-6 text-muted">
          Looking for a spec instead?{" "}
          <Link href="/search/" className="font-semibold text-primary hover:underline">Search the library</Link>{" "}
          or start from the <Link href="/" className="font-semibold text-primary hover:underline">homepage finder</Link>.
        </p>
      </div>
    </div>
  );
}

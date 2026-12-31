import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, ArrowRight } from "lucide-react";
import { guides } from "@/data/guides";
import { Breadcrumbs, JsonLd, breadcrumbJsonLd } from "@/components/ui";
import { Reveal } from "@/components/interactive";
import { SITE_URL } from "@/data/cars";

export const metadata: Metadata = {
  title: "Car Maintenance Guides",
  description: "Short, plain guides to the numbers behind car maintenance specs: tire sizes, oil viscosity, battery group sizes and more.",
  alternates: { canonical: "/guides/" },
};

export default function GuidesPage() {
  const crumbs = [{ label: "Home", href: "/" }, { label: "Guides" }];
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 sm:py-12">
      <JsonLd data={breadcrumbJsonLd(crumbs, SITE_URL)} />
      <Breadcrumbs items={crumbs} />
      <h1 className="text-[32px] font-extrabold leading-tight tracking-tight text-ink sm:text-[40px]">Guides</h1>
      <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">
        The spec pages give you the number. These guides explain what the number means, in
        plain language, in a few minutes each.
      </p>
      <Reveal className="mt-10">
        <div className="grid gap-5 md:grid-cols-3">
          {guides.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}/`}
              className="group flex flex-col rounded-lg border border-line bg-white p-6 transition duration-300 hover:border-primary/50 hover:shadow-[0_12px_28px_rgba(20,32,43,0.10)]"
            >
              <BookOpen size={26} aria-hidden className="text-primary" />
              <h2 className="mt-4 text-xl font-bold leading-snug text-ink group-hover:text-primary">{guide.title}</h2>
              <p className="mt-2 flex-1 leading-relaxed text-muted">{guide.description}</p>
              <p className="tnum mt-4 flex items-center justify-between text-sm font-semibold text-muted">
                {guide.minutes} min read
                <ArrowRight size={18} aria-hidden className="text-primary transition group-hover:translate-x-1" />
              </p>
            </Link>
          ))}
        </div>
      </Reveal>
    </div>
  );
}

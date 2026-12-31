import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { guides } from "@/data/guides";
import { Breadcrumbs, JsonLd, breadcrumbJsonLd } from "@/components/ui";
import { Reveal } from "@/components/interactive";
import { SITE_URL } from "@/data/cars";

export const metadata: Metadata = {
  title: "Car Maintenance Guides",
  description: "Short, plain guides to the numbers behind car maintenance specs: tire sizes, oil viscosity, battery groups, wiper sizes, torque and coolant.",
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
              className="card-hover group flex flex-col overflow-hidden rounded-lg border border-line bg-white transition duration-300 hover:border-primary/50 hover:shadow-[0_12px_28px_rgba(20,32,43,0.10)]"
            >
              <span className="block overflow-hidden">
                <img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}${guide.image}`} alt={guide.imageAlt} width={1280} height={720} loading="lazy" className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
              </span>
              <span className="flex flex-1 flex-col p-6">
              <h2 className="text-xl font-bold leading-snug text-ink group-hover:text-primary">{guide.title}</h2>
              <p className="mt-2 flex-1 leading-relaxed text-muted">{guide.description}</p>
              <p className="tnum mt-4 flex items-center justify-between text-sm font-semibold text-muted">
                {guide.minutes} min read
                <ArrowRight size={18} aria-hidden className="text-primary transition group-hover:translate-x-1" />
              </p>
              </span>
            </Link>
          ))}
        </div>
      </Reveal>
    </div>
  );
}

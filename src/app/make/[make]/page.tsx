import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { makes, makeBySlug, modelsOfMake, vehiclesOfModel, SITE_URL } from "@/data/cars";
import { Breadcrumbs, CarImage, JsonLd, breadcrumbJsonLd } from "@/components/ui";
import { Reveal } from "@/components/interactive";

export function generateStaticParams() {
  return makes.map((m) => ({ make: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ make: string }> }): Promise<Metadata> {
  const { make: slug } = await params;
  const make = makeBySlug(slug);
  if (!make) return {};
  return {
    title: `${make.name} Maintenance Specs by Model`,
    description: `Oil capacity, tire size, wiper size, battery group and more for ${make.name} models — by year and engine, with sources.`,
    alternates: { canonical: `/make/${make.slug}/` },
  };
}

export default async function MakePage({ params }: { params: Promise<{ make: string }> }) {
  const { make: slug } = await params;
  const make = makeBySlug(slug);
  if (!make) notFound();
  const makeModels = modelsOfMake(make.id);
  const crumbs = [{ label: "Home", href: "/" }, { label: make.name }];

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 sm:py-12">
      <JsonLd data={breadcrumbJsonLd(crumbs, SITE_URL)} />
      <Breadcrumbs items={crumbs} />
      <h1 className="text-[32px] font-extrabold leading-tight tracking-tight text-ink sm:text-[40px]">
        {make.name} maintenance specs
      </h1>
      <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">
        Choose a {make.name} model, then your year. Every page lists the exact specs for that
        car and engine, with the source each number came from.
      </p>
      <Reveal className="mt-10">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {makeModels.map((model) => {
            const years = vehiclesOfModel(model.id);
            return (
              <Link
                key={model.id}
                href={`/${make.slug}/${model.slug}/`}
                className="group overflow-hidden rounded-lg border border-line bg-white transition duration-300 hover:border-primary/50 hover:shadow-[0_12px_28px_rgba(20,32,43,0.10)]"
              >
                <CarImage model={model} />
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="text-xl font-bold text-ink group-hover:text-primary">
                      {make.name} {model.name}
                    </h2>
                    <ArrowRight size={20} aria-hidden className="mt-1 shrink-0 text-muted transition group-hover:translate-x-1 group-hover:text-primary" />
                  </div>
                  <p className="mt-1 text-sm text-muted">{model.generation}</p>
                  <p className="mt-3 leading-relaxed text-muted">{model.blurb}</p>
                  <p className="tnum mt-3 text-sm font-semibold text-ink">
                    Years covered: {years.map((v) => v.year).sort().join(", ")}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </Reveal>
    </div>
  );
}

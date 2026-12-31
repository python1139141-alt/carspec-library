import Link from "next/link";
import { BadgeCheck, HelpCircle, ChevronRight } from "lucide-react";
import type { Model, SpecStatus } from "@/data/cars";
import { makeById } from "@/data/cars";

export function StatusBadge({ status }: { status: SpecStatus }) {
  if (status === "verified")
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-900">
        <BadgeCheck size={14} strokeWidth={2.2} aria-hidden /> Verified
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-surface-strong px-2.5 py-1 text-xs font-semibold text-muted">
      <HelpCircle size={14} strokeWidth={2.2} aria-hidden /> Not verified yet
    </span>
  );
}

/**
 * Real freely-licensed car photo (Wikimedia Commons), fixed 16:9.
 * Licence and attribution: docs/photo-credits.md. The silhouette
 * below is only a fallback if a photo file is ever missing.
 */
export function CarImage({ model, label, className = "" }: { model: Model; label?: string; className?: string }) {
  const make = makeById(model.makeId)!;
  const name = label ?? `${make.name} ${model.name}`;
  if (!model.imageIsDummy) {
    return (
      <div className={`relative aspect-[16/9] overflow-hidden bg-surface ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}${model.image}`} alt={model.imageAlt} width={1280} height={720} loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
        <span className="absolute bottom-2 right-2 rounded bg-ink/70 px-1.5 py-0.5 text-[10px] font-medium text-white">
          Photo: {model.photoCredit.author} · {model.photoCredit.licence}
        </span>
      </div>
    );
  }
  const isTruck = model.bodyType.includes("pickup");
  const isSuv = model.bodyType.includes("SUV");
  return (
    <div
      role="img"
      aria-label={`Photo placeholder for ${name}.`}
      className={`relative aspect-[16/9] overflow-hidden bg-surface ${className}`}
    >
      <svg viewBox="0 0 640 360" className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]" aria-hidden>
        <rect width="640" height="360" fill="#eef3f8" />
        <line x1="0" y1="292" x2="640" y2="292" stroke="#c9d6e2" strokeWidth="2" />
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={i} x1={i * 80} y1="292" x2={i * 80 - 40} y2="360" stroke="#dde7ef" strokeWidth="10" />
        ))}
        <g fill="#0b5fa5" opacity="0.88">
          {isTruck ? (
            <path d="M70 262 L78 196 Q80 186 92 185 L210 182 L252 128 Q258 120 270 120 L372 120 Q382 120 386 130 L398 182 L548 186 Q566 187 568 202 L570 262 L512 262 A44 44 0 0 0 424 262 L222 262 A44 44 0 0 0 134 262 Z" />
          ) : isSuv ? (
            <path d="M64 262 L74 198 Q76 186 90 184 L150 178 L196 112 Q202 102 216 102 L430 102 Q444 102 452 114 L492 178 L548 186 Q564 189 566 204 L568 262 L510 262 A44 44 0 0 0 422 262 L224 262 A44 44 0 0 0 136 262 Z" />
          ) : (
            <path d="M56 262 L70 214 Q74 200 92 197 L176 188 L238 132 Q248 123 264 123 L404 123 Q420 123 432 134 L478 186 L544 196 Q562 199 566 214 L572 262 L512 262 A44 44 0 0 0 424 262 L222 262 A44 44 0 0 0 134 262 Z" />
          )}
        </g>
        <g fill="#ffffff" opacity="0.85">
          {isTruck ? (
            <path d="M266 136 L360 136 L372 180 L246 182 Z" />
          ) : isSuv ? (
            <path d="M214 118 L424 118 L458 176 L184 178 Z" />
          ) : (
            <path d="M252 138 L396 138 L440 184 L206 188 Z" />
          )}
        </g>
        <circle cx="178" cy="262" r="34" fill="#14202b" />
        <circle cx="468" cy="262" r="34" fill="#14202b" />
        <circle cx="178" cy="262" r="16" fill="#f4f7fa" />
        <circle cx="468" cy="262" r="16" fill="#f4f7fa" />
        <rect x="56" y="216" width="30" height="10" rx="5" fill="#f59e0b" />
      </svg>
      <span className="absolute left-3 top-3 rounded bg-ink/80 px-2 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">
        Photo
      </span>
      <span className="absolute bottom-3 left-3 rounded bg-white/90 px-2.5 py-1 text-sm font-semibold text-ink">
        {name}
      </span>
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5">
      <ol className="flex flex-wrap items-center gap-1 text-sm text-muted">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-1">
            {i > 0 && <ChevronRight size={14} aria-hidden className="text-line" />}
            {item.href ? (
              <Link href={item.href} className="rounded px-1 py-0.5 font-medium text-primary hover:underline">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="px-1 py-0.5 font-medium text-ink">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function breadcrumbJsonLd(items: { label: string; href?: string }[], siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      ...(item.href ? { item: `${siteUrl}${item.href}` } : {}),
    })),
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}

export function SectionHeading({ title, sub, href, linkLabel }: { title: string; sub?: string; href?: string; linkLabel?: string }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-[32px] sm:leading-tight">{title}</h2>
        {sub && <p className="mt-1 max-w-2xl text-muted">{sub}</p>}
      </div>
      {href && linkLabel && (
        <Link href={href} className="inline-flex min-h-[44px] items-center gap-1 font-semibold text-primary hover:underline">
          {linkLabel} <ChevronRight size={18} aria-hidden />
        </Link>
      )}
    </div>
  );
}

/** Full linked photo attribution (CC BY-SA licence requirement). */
export function PhotoCredit({ model }: { model: Model }) {
  const c = model.photoCredit;
  return (
    <p className="mt-2 text-xs leading-relaxed text-muted">
      Photo: {c.author}, via{" "}
      <a href={c.commonsUrl} target="_blank" rel="noreferrer" className="font-medium text-primary hover:underline">
        Wikimedia Commons
      </a>
      ,{" "}
      <a href={c.licenceUrl} target="_blank" rel="noreferrer" className="font-medium text-primary hover:underline">
        {c.licence}
      </a>
      , cropped and resized.
    </p>
  );
}

/**
 * CarSpec Library logo mark: a simple car silhouette sitting on an open
 * book (the spec sheet / manual). Flat geometry, petrol blue + amber,
 * drawn to stay legible from a 16px favicon up to header size.
 * The same artwork lives in src/app/icon.svg for the favicon.
 */
export function LogoMark({ size = 36, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="CarSpec Library logo"
      className={`shrink-0 ${className}`}
    >
      <rect width="64" height="64" rx="14" fill="#0b5fa5" />
      <path d="M19 26 L25.5 15.5 Q26.5 13.5 29 13.5 H37 Q39.5 13.5 40.8 15.5 L46.5 26 Z" fill="#ffffff" />
      <path d="M27.5 17.5 H31.5 V23 H23.8 Z M34.5 17.5 H37.8 L41.8 23 H34.5 Z" fill="#0b5fa5" />
      <rect x="10" y="25" width="44" height="10" rx="3.5" fill="#ffffff" />
      <rect x="48.5" y="28" width="4" height="3" rx="1.5" fill="#f59e0b" />
      <circle cx="20" cy="36.5" r="5.5" fill="#0b5fa5" stroke="#ffffff" strokeWidth="2.6" />
      <circle cx="44" cy="36.5" r="5.5" fill="#0b5fa5" stroke="#ffffff" strokeWidth="2.6" />
      <circle cx="20" cy="36.5" r="1.7" fill="#f59e0b" />
      <circle cx="44" cy="36.5" r="1.7" fill="#f59e0b" />
      <path d="M9 46.5 C16 43, 26 43, 32 47.5 V55 C26 50.5, 16 50.5, 9 54 Z" fill="#ffffff" />
      <path d="M55 46.5 C48 43, 38 43, 32 47.5 V55 C38 50.5, 48 50.5, 55 54 Z" fill="#ffffff" />
      <path d="M32 47.5 V55" stroke="#f59e0b" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M14 48.8 C18.5 47, 23.5 47, 27.5 49" fill="none" stroke="#0b5fa5" strokeWidth="2" strokeLinecap="round" />
      <path d="M50 48.8 C45.5 47, 40.5 47, 36.5 49" fill="none" stroke="#0b5fa5" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** Logo mark + wordmark, used in the header and footer. */
export function Logo({ size = 36 }: { size?: number }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark size={size} />
      <span className="text-lg font-extrabold leading-none tracking-tight text-ink">
        CarSpec<span className="text-primary"> Library</span>
      </span>
    </span>
  );
}

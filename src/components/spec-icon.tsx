import {
  Droplets, Donut, BatteryFull, Lightbulb, Filter,
  ThermometerSnowflake, Wrench, ClipboardList,
  type LucideIcon,
} from "lucide-react";

/**
 * One consistent icon set for every spec, used on the homepage
 * "Browse by spec" cards, the spec hub pages and search suggestions.
 * All icons share the same size and a constant 2px stroke
 * (absoluteStrokeWidth) so the set reads as one family at any size.
 * Lucide has no wiper glyph, so the wiper is drawn in the same
 * 24px grid / 2px round-cap stroke style as the Lucide icons.
 */
const specIcons: Record<string, LucideIcon> = {
  "oil-capacity": Droplets,        // oil drops
  "tire-size": Donut,              // tyre ring
  "battery-size": BatteryFull,     // car battery
  "bulb-type": Lightbulb,          // headlight bulb
  filters: Filter,                 // air / cabin filter
  coolant: ThermometerSnowflake,   // antifreeze temperature
  "lug-nut-torque": Wrench,        // torque wrench work
};

function WiperIcon({ size = 22, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      {/* windshield */}
      <path d="M4.5 20 L6.5 5.5 Q6.7 4 8.2 4 H15.8 Q17.3 4 17.5 5.5 L19.5 20" />
      {/* wiper arm + blade, parked at an angle */}
      <path d="M12 19.5 L16.8 11" />
      <path d="M14.6 8.6 L18.6 12.2" />
      <circle cx="12" cy="19.5" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function SpecIcon({
  slug,
  size = 22,
  className = "",
}: {
  slug: string;
  size?: number;
  className?: string;
}) {
  if (slug === "wiper-size") return <WiperIcon size={size} className={className} />;
  const Icon = specIcons[slug] ?? ClipboardList;
  return (
    <Icon
      size={size}
      strokeWidth={2}
      absoluteStrokeWidth
      aria-hidden
      className={className}
    />
  );
}

/** Spec icon inside the standard soft-blue tile used on cards and headers. */
export function SpecIconBadge({
  slug,
  size = 22,
  className = "",
}: {
  slug: string;
  size?: number;
  className?: string;
}) {
  return (
    <span
      className={`grid h-11 w-11 shrink-0 place-items-center rounded-md bg-primary-soft text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white ${className}`}
    >
      <SpecIcon slug={slug} size={size} />
    </span>
  );
}

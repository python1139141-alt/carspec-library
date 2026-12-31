import type { Metadata } from "next";
import { Public_Sans } from "next/font/google";
import { Header, Footer, BottomNav } from "@/components/chrome";
import { JsonLd } from "@/components/ui";
import { SITE_NAME, SITE_URL } from "@/data/cars";
import "./globals.css";

const publicSans = Public_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-public-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Exact Car Maintenance Specs, With Sources`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Find your car's exact maintenance specs in seconds: oil capacity and type, tire size and pressure, wiper size, battery group, bulbs, filters, coolant and lug nut torque — each with its source and last-checked date.",
  // Preview builds (GitHub Pages) set NEXT_PUBLIC_NOINDEX=1: keep the
  // whole preview out of search engines until the real domain launch.
  ...(process.env.NEXT_PUBLIC_NOINDEX === "1"
    ? { robots: { index: false, follow: false } }
    : {}),
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Exact Car Maintenance Specs, With Sources`,
    description: "Oil, tires, wipers, battery and more for your exact year, make and model — sourced from owner manuals.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={publicSans.variable}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: SITE_NAME,
            url: SITE_URL,
            potentialAction: {
              "@type": "SearchAction",
              target: `${SITE_URL}/search/?q={search_term_string}`,
              "query-input": "required name=search_term_string",
            },
          }}
        />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <BottomNav />
      </body>
    </html>
  );
}

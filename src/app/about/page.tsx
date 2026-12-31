import type { Metadata } from "next";
import { TrustPage } from "@/components/trust";

export const metadata: Metadata = {
  title: "About CarSpec Library",
  description: "A maintenance specs library for car owners in the USA, UK and Europe \u2014 built so the exact answer for your car is the first thing you see, with its source a",
  alternates: { canonical: "/about/" },
};

export default function Page() {
  return (
    <TrustPage
      title="About CarSpec Library"
      intro="A maintenance specs library for car owners in the USA, UK and Europe \u2014 built so the exact answer for your car is the first thing you see, with its source attached."
      crumbs={[{ label: "Home", href: "/" }, { label: "About CarSpec Library" }]}
      sections={[
    { heading: "Why this site exists", paragraphs: ["Car owners search for one exact thing at a time: how much oil, what tire size, which wiper length. Most pages that answer those questions bury the number under advertising, copy it from another site, or guess. We built a library instead of a blog: one page per car, year and spec, with the answer at the top and the source underneath it.", "The library is growing model by model. Where a figure has been checked against the owner's manual, the page says so and names the source and date. Where it has not, the page says that too. We would rather show a gap than a confident guess."] },
    { heading: "What we do not do", paragraphs: ["There are no shopping links, no sponsored rankings and no invented statistics on this site. Nothing here is for sale, and no figure is adjusted to sell anything. Brand and model names are used only to identify the cars the specs belong to; we are not affiliated with any car manufacturer."] }
      ]}
    />
  );
}

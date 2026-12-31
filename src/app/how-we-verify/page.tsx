import type { Metadata } from "next";
import { TrustPage } from "@/components/trust";

export const metadata: Metadata = {
  title: "How We Verify Specs",
  description: "Every number in this library carries a status. This page explains what each status means and how a figure earns the verified badge.",
  alternates: { canonical: "/how-we-verify/" },
};

export default function Page() {
  return (
    <TrustPage
      title="How We Verify Specs"
      intro="Every number in this library carries a status. This page explains what each status means and how a figure earns the verified badge."
      crumbs={[{ label: "Home", href: "/" }, { label: "How We Verify Specs" }]}
      sections={[
    { heading: "The two statuses", paragraphs: ["Verified means the figure was checked against the owner's manual or official maker data for that exact year and engine. The source and the date of the check are printed on the page. Not verified yet means the manual or official data we checked does not state the figure \u2014 some manuals never print a battery group size or a wiper length \u2014 so the page shows the gap instead of guessing. There is no sample or placeholder data anywhere in this library."] },
    { heading: "The checking process", paragraphs: ["We take the figure from the manual for the specific model year, because makers change capacities, viscosities and part numbers between years of the same model. Engine differences are recorded separately \u2014 a Camry 2.5L and a Camry V6 are different rows, not an average. The figure is then cross-checked against a second official source where one exists, and the check date is recorded with the record.", "Manuals are revised between printings, and mid-year production changes happen. If your manual disagrees with a page here, your manual wins. Tell us through the contact page, with the page address and the figure in your manual, and the entry will be re-checked and its date updated."] },
    { heading: "Units", paragraphs: ["US units come first \u2014 quarts, PSI, inches, ft-lb \u2014 with metric equivalents in brackets for UK and European owners. Conversions are rounded sensibly; the manual's own metric figure is used where it prints one."] }
      ]}
    />
  );
}

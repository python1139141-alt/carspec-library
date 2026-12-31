import type { Metadata } from "next";
import { TrustPage } from "@/components/trust";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Specs on this site are reference information. Your owner's manual is the authority for your car.",
  alternates: { canonical: "/disclaimer/" },
};

export default function Page() {
  return (
    <TrustPage
      title="Disclaimer"
      intro="Specs on this site are reference information. Your owner's manual is the authority for your car."
      crumbs={[{ label: "Home", href: "/" }, { label: "Disclaimer" }]}
      sections={[
    { heading: "Reference only", paragraphs: ["Maintenance figures are provided for general reference. They are checked against owner manuals and official sources where marked verified, but manuals are revised, trims differ between markets, and production changes happen mid-year. Always confirm a figure against the manual for your exact car before buying parts or fluids, and follow the manual's procedures and safety warnings when working on the car.", "Sample data entries are labelled as such and must not be used to service a real vehicle. Not verified yet entries are gaps we have chosen to show rather than guess."] },
    { heading: "No affiliation", paragraphs: ["This site is not affiliated with, endorsed by, or connected to any car manufacturer. Brand names, model names and part references belong to their owners and are used only to identify the vehicles the specs describe."] },
    { heading: "Liability", paragraphs: ["We work to keep figures accurate and dated, but we cannot accept liability for damage or loss arising from using information on this site. If you are unsure about a job, a qualified mechanic who can inspect the car is the right next step."] }
      ]}
    />
  );
}

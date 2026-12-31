import type { Metadata } from "next";
import { TrustPage } from "@/components/trust";

export const metadata: Metadata = {
  title: "Contact",
  description: "Corrections are the most valuable messages we get. If a figure here disagrees with your owner's manual, tell us and it will be re-checked.",
  alternates: { canonical: "/contact/" },
};

export default function Page() {
  return (
    <TrustPage
      title="Contact"
      intro="Corrections are the most valuable messages we get. If a figure here disagrees with your owner's manual, tell us and it will be re-checked."
      crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      sections={[
    { heading: "Reporting a mistake", paragraphs: ["Use the Report a mistake link on any spec page \u2014 it carries the page address with it. In your message, include the figure your manual gives, the model year and engine, and the manual's printing or revision if it shows one. That is everything needed to re-check the entry quickly.", "You can also write to us about a model you would like added to the library. Requests are worked through in order of how many owners ask, not by who shouts loudest."] },
    { heading: "Response times", paragraphs: ["This is a small library maintained by a small team. Corrections are read first and answered once the re-check is done, so a reply may take a few days. There is no support desk for diagnosing faults \u2014 for that, a local mechanic who can see the car will always beat a website."] }
      ]}
    />
  );
}

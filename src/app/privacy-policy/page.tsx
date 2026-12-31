import type { Metadata } from "next";
import { TrustPage } from "@/components/trust";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "This site is a static library. It does not run accounts, and it collects as little about visitors as a website can.",
  alternates: { canonical: "/privacy-policy/" },
};

export default function Page() {
  return (
    <TrustPage
      title="Privacy Policy"
      intro="This site is a static library. It does not run accounts, and it collects as little about visitors as a website can."
      crumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      sections={[
    { heading: "What we collect", paragraphs: ["Pages are pre-generated files served by our hosting provider, which keeps standard server logs (IP address, browser type, pages requested) for security and reliability. We do not run advertising trackers, and there are no accounts, comments or checkout on this site.", "If you email us, we keep your message and address for as long as needed to deal with the correction or question, and we do not add you to any mailing list."] },
    { heading: "Cookies", paragraphs: ["The site itself sets no tracking cookies. If that ever changes \u2014 for example if privacy-respecting analytics are added \u2014 this page will say what is set and why before it happens."] },
    { heading: "Your rights", paragraphs: ["You can ask what personal data we hold about you, ask for it to be corrected or deleted, and object to its use, by writing through the contact page. For most visitors the honest answer is that we hold nothing beyond hosting logs."] }
      ]}
    />
  );
}

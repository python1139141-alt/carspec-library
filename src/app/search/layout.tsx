import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Search car specs",
  description:
    "Search the library by year, make, model or spec — oil capacity, tire size, wiper size, battery group and more, each with its source.",
  alternates: { canonical: "/search/" },
};

export default function SearchLayout({ children }: { children: React.ReactNode }) {
  return children;
}

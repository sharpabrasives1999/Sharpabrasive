import type { Metadata } from "next";
import { About } from "@/components/About";
import { Industries } from "@/components/Industries";
import { JsonLd } from "@/components/JsonLd";
import { SiteChrome } from "@/components/SiteChrome";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "About FIRETECH | Sharp Abrasives Mumbai",
  description:
    "FIRETECH resin bonded cutting and grinding wheels manufactured by Sharp Abrasives for metal fabrication, workshops, dealers, OEMs and industrial users. ISO 9001:2015, EN 12413, made in India.",
  path: "/about",
  keywords: [
    "FIRETECH manufacturer",
    "Sharp Abrasives Mumbai",
    "cutting wheel manufacturer India",
    "resin bonded abrasive wheels",
    "about FIRETECH",
  ],
  image: "/assets/photo-grinding-sparks.webp",
});

export default function AboutPage() {
  return (
    <SiteChrome mainClassName="inner-main">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About FIRETECH",
          url: absoluteUrl("/about"),
          description: metadata.description,
        }}
      />
      <About />
      <Industries />
    </SiteChrome>
  );
}

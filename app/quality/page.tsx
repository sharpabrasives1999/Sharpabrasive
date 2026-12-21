import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { Standards } from "@/components/Standards";
import { SiteChrome } from "@/components/SiteChrome";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "FIRETECH Quality and Safety | ISO 9001:2015 and EN 12413",
  description:
    "FIRETECH wheels are made under ISO 9001:2015 and comply with EN 12413. Speed testing, wheel balancing, visual inspection, marked maximum speed and fiberglass reinforcement.",
  path: "/quality",
  keywords: [
    "EN 12413 cutting wheel",
    "ISO 9001 abrasive wheels",
    "FIRETECH quality",
    "cutting wheel safety",
    "maximum operating speed wheel",
  ],
});

export default function QualityPage() {
  return (
    <SiteChrome mainClassName="inner-main">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "FIRETECH Quality and Safety",
          url: absoluteUrl("/quality"),
          description: metadata.description,
        }}
      />
      <Standards />
    </SiteChrome>
  );
}

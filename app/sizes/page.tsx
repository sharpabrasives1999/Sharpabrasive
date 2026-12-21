import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { Sizes } from "@/components/Sizes";
import { SiteChrome } from "@/components/SiteChrome";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "FIRETECH Cutting Wheel Sizes | Diameter, Thickness and Bore",
  description:
    "FIRETECH reinforced cutting wheel size range by diameter, thickness and bore. Resin bonded cut off discs, EN 12413, made in India by Sharp Abrasives.",
  path: "/sizes",
  keywords: [
    "cutting wheel sizes",
    "cutting wheel size chart",
    "cut off wheel sizes",
    "125mm cutting wheel",
    "180mm cutting wheel",
    "FIRETECH cutting wheel sizes",
  ],
});

export default function SizesPage() {
  return (
    <SiteChrome mainClassName="inner-main">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "FIRETECH Cutting Wheel Sizes",
          url: absoluteUrl("/sizes"),
          description: metadata.description,
        }}
      />
      <Sizes />
    </SiteChrome>
  );
}

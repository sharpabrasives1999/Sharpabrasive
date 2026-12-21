import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { Storage } from "@/components/Storage";
import { SiteChrome } from "@/components/SiteChrome";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "FIRETECH Wheel Storage and Handling | Sharp Abrasives",
  description:
    "Store FIRETECH cutting and grinding wheels in a dry place, avoid moisture and sunlight, check RPM, and use safety guards and PPE.",
  path: "/storage",
  keywords: [
    "cutting wheel storage",
    "grinding wheel handling",
    "abrasive wheel safety",
    "check RPM before use",
    "FIRETECH storage",
  ],
});

export default function StoragePage() {
  return (
    <SiteChrome mainClassName="inner-main">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "FIRETECH Wheel Storage and Handling",
          url: absoluteUrl("/storage"),
          description: metadata.description,
        }}
      />
      <Storage />
    </SiteChrome>
  );
}

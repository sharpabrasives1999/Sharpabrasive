import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { JsonLd } from "@/components/JsonLd";
import { SiteChrome } from "@/components/SiteChrome";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact Sharp Abrasives | FIRETECH Mumbai and Nallasopara",
  description:
    "Contact Sharp Abrasives for FIRETECH cutting wheels and grinding wheels. Office in Sakinaka, Mumbai and factory in Nallasopara East, Palghar.",
  path: "/contact",
  keywords: [
    "Sharp Abrasives contact",
    "FIRETECH dealer enquiry",
    "cutting wheel manufacturer Mumbai contact",
    "Sharp Abrasives Sakinaka",
  ],
});

export default function ContactPage() {
  return (
    <SiteChrome mainClassName="inner-main">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact Sharp Abrasives",
          url: absoluteUrl("/contact"),
          description: metadata.description,
          mainEntity: {
            "@type": "Organization",
            name: "Sharp Abrasives",
            email: "sales@sharpabrasives.com",
            telephone: "+91 98334 60789",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Office 65, Bernard Market, Asalpha, Andheri-Ghatkopar Link Road, Sakinaka",
              addressLocality: "Mumbai",
              postalCode: "400072",
              addressCountry: "IN",
            },
          },
        }}
      />
      <Contact />
    </SiteChrome>
  );
}

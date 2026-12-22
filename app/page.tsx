import type { Metadata } from "next";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Range } from "@/components/Range";
import { Industries } from "@/components/Industries";
import { JsonLd } from "@/components/JsonLd";
import { Marquee } from "@/components/Marquee";
import { SiteEffects } from "@/components/SiteEffects";
import { Sizes } from "@/components/Sizes";
import { Standards } from "@/components/Standards";
import { Storage } from "@/components/Storage";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "FIRETECH Cutting Wheels & Grinding Wheels | Sharp Abrasives Mumbai",
  description:
    "FIRETECH resin bonded cutting wheels, chop saw wheels, depressed centre grinding wheels, plain grinding wheels, straight wheels and swing frame grinding wheels. Manufactured by Sharp Abrasives, Mumbai. ISO 9001:2015, EN 12413, made in India.",
  path: "/",
  keywords: [
    "FIRETECH",
    "Sharp Abrasives",
    "cutting wheels Mumbai",
    "chop saw wheels",
    "DC grinding wheels",
    "plain grinding wheels",
    "straight wheels",
    "swing frame grinding wheels",
    "resin bonded abrasive wheels",
  ],
});

export default function HomePage() {
  return (
    <>
      <a className="skip" href="#about">
        Skip to content
      </a>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "FIRETECH by Sharp Abrasives",
          url: absoluteUrl("/"),
          description:
            "Manufacturer of FIRETECH resin bonded cutting wheels, chop saw wheels, depressed centre grinding wheels, plain grinding wheels, straight wheels and swing frame grinding wheels.",
          publisher: { "@type": "Organization", name: "Sharp Abrasives" },
        }}
      />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <About titleAs="h2" />
        <Industries />
        <Range />
        <Standards titleAs="h2" />
        <Sizes titleAs="h2" />
        <Storage titleAs="h2" />
        <Contact titleAs="h2" />
      </main>
      <Footer />
      <SiteEffects />
    </>
  );
}

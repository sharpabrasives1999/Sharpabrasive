import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Archivo, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { absoluteUrl, siteUrl } from "@/lib/site";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  display: "swap",
  axes: ["wdth"],
  variable: "--font-archivo",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-serif",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "FIRETECH Cutting Wheels & Grinding Wheels | Sharp Abrasives Mumbai",
    template: "%s",
  },
  description:
    "FIRETECH resin bonded cutting wheels, chop saw wheels, depressed centre grinding wheels, plain cut-off wheels, straight wheels and swing frame grinding wheels. Manufactured by Sharp Abrasives, Mumbai. ISO 9001:2015, EN 12413, made in India.",
  keywords: [
    "FIRETECH",
    "Sharp Abrasives",
    "sharpabrasive.com",
    "cutting wheels",
    "chop saw wheels",
    "depressed centre grinding wheels",
    "DC wheels",
    "plain cut-off wheels",
    "straight wheels",
    "swing frame grinding wheels",
    "resin bonded wheels",
    "cutting wheel manufacturer Mumbai",
  ],
  applicationName: "FIRETECH by Sharp Abrasives",
  authors: [{ name: "Sharp Abrasives", url: siteUrl }],
  creator: "Sharp Abrasives",
  publisher: "Sharp Abrasives",
  category: "Industrial abrasives",
  icons: { icon: "/assets/logo-sharp-mark.png" },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    title: "FIRETECH Cutting Wheels & Grinding Wheels | Sharp Abrasives",
    description: "Resin Bonded Cutting & Grinding Wheels. Performance You Can Trust.",
    url: "/",
    siteName: "FIRETECH by Sharp Abrasives",
    locale: "en_IN",
    images: [{ url: "/assets/og-firetech.jpg", width: 1200, height: 630, alt: "FIRETECH resin bonded cutting and grinding wheels by Sharp Abrasives" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FIRETECH Cutting Wheels & Grinding Wheels",
    description: "Resin bonded cutting wheels, chop saw wheels, DC wheels, plain cut-off wheels, straight wheels and swing frame grinding wheels from Sharp Abrasives.",
    images: ["/assets/og-firetech.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#130a1d",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`js ${archivo.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}>
      <head>
        <link rel="preload" as="image" href="/assets/wheel-cutoff-black.webp" />
        <link rel="describedby" href="/llms.txt" />
        <link rel="alternate" type="text/plain" href="/llm.txt" title="LLM summary" />
      </head>
      <body>
        <Script id="scroll-restore" strategy="beforeInteractive">
          {`if('scrollRestoration' in history)history.scrollRestoration='manual';`}
        </Script>
        <JsonLd
          data={[
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "FIRETECH by Sharp Abrasives",
              url: absoluteUrl("/"),
              inLanguage: "en-IN",
              publisher: { "@type": "Organization", name: "Sharp Abrasives" },
            },
            {
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Sharp Abrasives",
            brand: "FIRETECH",
            url: absoluteUrl("/"),
            logo: absoluteUrl("/assets/logo-sharp.png"),
            email: "sales@sharpabrasives.com",
            telephone: "+91 98334 60789",
            description:
              "Manufacturer of FIRETECH resin bonded cutting wheels, chop saw wheels, depressed centre grinding wheels, plain cut-off wheels, straight wheels and swing frame grinding wheels.",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Office 65, Bernard Market, Asalpha, Andheri-Ghatkopar Link Road, Sakinaka",
              addressLocality: "Mumbai",
              postalCode: "400072",
              addressCountry: "IN",
            },
            contactPoint: [
              {
                "@type": "ContactPoint",
                contactType: "sales",
                telephone: ["+91 98334 60789", "+91 93225 05789"],
                email: "sales@sharpabrasives.com",
                areaServed: "IN",
                availableLanguage: ["en", "hi"],
              },
            ],
            location: [
              {
                "@type": "Place",
                name: "Sharp Abrasives factory",
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "Plot No. 12, Apple Industrial Hub, NH 48, Pelhar Village, Nallasopara East",
                  addressLocality: "Palghar",
                  addressRegion: "Maharashtra",
                  postalCode: "401209",
                  addressCountry: "IN",
                },
              },
            ],
            },
          ]}
        />
        {children}
        <WhatsAppFloat />
      </body>
    </html>
  );
}

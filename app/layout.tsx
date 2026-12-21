import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Archivo, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import { JsonLd } from "@/components/JsonLd";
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
    "FIRETECH resin bonded cutting wheels, chop saw wheels, depressed centre grinding wheels and plain grinding wheels. Manufactured by Sharp Abrasives, Mumbai. ISO 9001:2015, EN 12413, made in India.",
  keywords: [
    "FIRETECH",
    "Sharp Abrasives",
    "sharpabrasive.com",
    "cutting wheels",
    "chop saw wheels",
    "depressed centre grinding wheels",
    "DC wheels",
    "plain grinding wheels",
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
    images: [{ url: "/assets/wheel-cutoff-black.webp", alt: "FIRETECH resin bonded cutting wheel" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FIRETECH Cutting Wheels & Grinding Wheels",
    description: "Resin bonded cutting wheels, chop saw wheels, DC wheels and plain grinding wheels from Sharp Abrasives.",
    images: ["/assets/wheel-cutoff-black.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#f6f1e8",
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
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Sharp Abrasives",
            brand: "FIRETECH",
            url: absoluteUrl("/"),
            logo: absoluteUrl("/assets/logo-sharp.png"),
            email: "sales@sharpabrasives.com",
            telephone: "+91 98334 60789",
            description:
              "Manufacturer of FIRETECH resin bonded cutting wheels, chop saw wheels, depressed centre grinding wheels and plain grinding wheels.",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Office 65, Bernard Market, Asalpha, Andheri-Ghatkopar Link Road, Sakinaka",
              addressLocality: "Mumbai",
              postalCode: "400072",
              addressCountry: "IN",
            },
          }}
        />
        {children}
      </body>
    </html>
  );
}

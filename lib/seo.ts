import type { Metadata } from "next";
import { families, skuPath, skus } from "@/lib/catalog";
import { absoluteUrl, siteUrl } from "@/lib/site";

export const defaultOgImage = "/assets/og-firetech.jpg";

export type SitePath = {
  path: string;
  title: string;
  description: string;
};

export const sitePages: SitePath[] = [
  {
    path: "/",
    title: "FIRETECH Cutting Wheels and Grinding Wheels",
    description:
      "FIRETECH resin bonded cutting wheels, chop saw wheels, depressed centre grinding wheels, plain grinding wheels, straight wheels and swing frame grinding wheels from Sharp Abrasives, Mumbai.",
  },
  {
    path: "/about",
    title: "About FIRETECH",
    description: "Sharp Abrasives manufactures FIRETECH resin bonded abrasive wheels in India.",
  },
  {
    path: "/products",
    title: "FIRETECH Products",
    description: "Chop saw cutting wheels, reinforced cutting wheels, DC wheels, plain grinding wheels, straight wheels and swing frame grinding wheels.",
  },
  {
    path: "/quality",
    title: "Quality and Safety",
    description: "ISO 9001:2015 certified company. EN 12413 compliant FIRETECH wheels.",
  },
  {
    path: "/sizes",
    title: "Cutting Wheel Sizes",
    description: "FIRETECH reinforced cutting wheel sizes by diameter, thickness and bore.",
  },
  {
    path: "/storage",
    title: "Storage and Handling",
    description: "Store FIRETECH wheels dry, check RPM, and use guards and PPE.",
  },
  {
    path: "/contact",
    title: "Contact Sharp Abrasives",
    description: "Office in Sakinaka, Mumbai and factory in Nallasopara East, Palghar.",
  },
];

export function allSiteUrls() {
  return [
    ...sitePages.map((page) => absoluteUrl(page.path)),
    ...families.map((family) => absoluteUrl(`/products/${family.slug}`)),
    ...skus.map((sku) => absoluteUrl(skuPath(sku))),
  ];
}

export function pageMetadata({
  title,
  description,
  path,
  keywords,
  image = defaultOgImage,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
}): Metadata {
  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    robots: { index: true, follow: true },
    openGraph: {
      title,
      description,
      url: path,
      type: "website",
      locale: "en_IN",
      siteName: "FIRETECH by Sharp Abrasives",
      images: [image === defaultOgImage ? { url: image, width: 1200, height: 630, alt: title } : { url: image, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export function sitemapTxt() {
  return `${allSiteUrls().join("\n")}\n`;
}

export function robotsTxt() {
  return [
    "User-agent: *",
    "Allow: /",
    "",
    `Sitemap: ${siteUrl}/sitemap.xml`,
    `Sitemap: ${siteUrl}/sitemap.txt`,
    `Host: ${siteUrl}`,
    "",
  ].join("\n");
}

export function llmTxt() {
  const familyLinks = families
    .map(
      (family) =>
        `- [${family.name}](${absoluteUrl(`/products/${family.slug}`)}): ${family.description}`,
    )
    .join("\n");
  const productLinks = skus
    .map((sku) => `- [${sku.name}](${absoluteUrl(skuPath(sku))}): ${sku.summary}`)
    .join("\n");
  const pageLinks = sitePages
    .map((page) => `- [${page.title}](${absoluteUrl(page.path)}): ${page.description}`)
    .join("\n");

  return `# FIRETECH by Sharp Abrasives

> Sharp Abrasives manufactures FIRETECH resin bonded cutting wheels, chop saw wheels, depressed centre grinding wheels, plain grinding wheels, straight wheels and swing frame grinding wheels in India. ISO 9001:2015 certified. EN 12413 compliant. Made in India.

Base URL: ${siteUrl}/

FIRETECH wheels are used for metal cutting and grinding in fabrication shops, engineering workshops and industrial plants. Each photographed size has its own product page with diameter, thickness, bore, specification and maximum RPM from the wheel label.

Office: Office 65, Bernard Market, Asalpha, Andheri-Ghatkopar Link Road, Sakinaka, Mumbai 400072, India.
Factory: Plot No. 12, Apple Industrial Hub, NH 48, Pelhar Village, Nallasopara East, Palghar, Maharashtra 401209, India.
Phone: +91 98334 60789, +91 93225 05789
Email: sales@sharpabrasives.com

## Main pages

${pageLinks}

## Product families

${familyLinks}

## Products

${productLinks}

## Optional

- [XML sitemap](${siteUrl}/sitemap.xml): Machine-readable list of every public URL
- [Text sitemap](${siteUrl}/sitemap.txt): Plain-text list of every public URL
- [Robots](${siteUrl}/robots.txt): Crawler access rules
`;
}

import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { ProductCatalog } from "@/components/ProductCatalog";
import { ProductChrome } from "@/components/ProductChrome";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "FIRETECH Products | Cutting Wheels, Chop Saw Wheels, DC Wheels and Plain Wheels",
  description:
    "Browse FIRETECH resin bonded cutting wheels, chop saw wheels, depressed centre grinding wheels, plain grinding wheels, straight wheels and swing frame grinding wheels. EN 12413, made in India by Sharp Abrasives, Mumbai.",
  path: "/products",
  keywords: [
    "FIRETECH products",
    "cutting wheels",
    "chop saw wheels",
    "DC wheels",
    "depressed centre grinding wheels",
    "plain grinding wheels",
    "straight wheels",
    "swing frame grinding wheels",
    "Sharp Abrasives",
  ],
  image: "/assets/wheels/chop-400x4-brown.webp",
});

export default function ProductsPage() {
  return (
    <ProductChrome>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "FIRETECH cutting and grinding wheels",
          description: metadata.description,
          url: absoluteUrl("/products"),
        }}
      />
      <section className="product-hero">
        <p className="sec-no">Products</p>
        <h1 className="h2">
          Cutting and grinding wheels, <em>made in India.</em>
        </h1>
        <p className="sec-lead">
          FIRETECH chop saw cutting wheels, reinforced cutting wheels, depressed centre grinding wheels and plain
          grinding wheels. Each size below has its own product page.
        </p>
      </section>
      <ProductCatalog />
    </ProductChrome>
  );
}

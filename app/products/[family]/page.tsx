import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ProductChrome } from "@/components/ProductChrome";
import { families, getFamily, skuPath, skusFor } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

type Props = { params: Promise<{ family: string }> };

export function generateStaticParams() {
  return families.map((family) => ({ family: family.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { family: slug } = await params;
  const family = getFamily(slug);
  if (!family) return {};
  return pageMetadata({
    title: family.title,
    description: family.description,
    path: `/products/${family.slug}`,
    keywords: family.keywords,
    image: family.image.src,
  });
}

export default async function FamilyPage({ params }: Props) {
  const { family: slug } = await params;
  const family = getFamily(slug);
  if (!family) notFound();
  const items = skusFor(family.slug);

  return (
    <ProductChrome>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: family.name,
            description: family.description,
            url: absoluteUrl(`/products/${family.slug}`),
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
              { "@type": "ListItem", position: 2, name: "Products", item: absoluteUrl("/products") },
              { "@type": "ListItem", position: 3, name: family.name, item: absoluteUrl(`/products/${family.slug}`) },
            ],
          },
        ]}
      />
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/products">Products</Link>
        <span>/</span>
        <span>{family.name}</span>
      </nav>
      <section className="product-hero family-hero">
        <img src={family.image.src} alt={family.image.alt} width={family.image.width} height={family.image.height} />
        <div>
          <p className="sec-no">{family.short}</p>
          <h1 className="h2">{family.name}</h1>
          <p className="sec-lead">{family.description}</p>
          <div className="apps">
            <p className="apps-h">Applications</p>
            <ul>
              {family.applications.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="sku-section">
        <h2>Available products</h2>
        <ul className="sku-grid">
          {items.map((sku) => (
            <li key={sku.slug}>
              <Link href={skuPath(sku)}>
                <img
                  src={sku.images[0].src}
                  alt={sku.images[0].alt}
                  width={sku.images[0].width}
                  height={sku.images[0].height}
                />
                <b>{sku.shortName}</b>
                <span>{sku.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </ProductChrome>
  );
}

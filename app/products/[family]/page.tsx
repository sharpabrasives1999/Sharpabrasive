import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Gauge, gaugesFromSizes } from "@/components/Gauge";
import { JsonLd } from "@/components/JsonLd";
import { ProductStage } from "@/components/ProductStage";
import { ProductChrome } from "@/components/ProductChrome";
import { families, getFamily, skuPath, skusFor } from "@/lib/catalog";
import { products } from "@/lib/products";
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
  const product = products.find((item) => item.family === family.slug);
  const gauges = gaugesFromSizes(items);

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
            image: absoluteUrl(family.image.src),
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: items.length,
              itemListElement: items.map((item, index) => ({
                "@type": "ListItem",
                position: index + 1,
                url: absoluteUrl(skuPath(item)),
                name: item.name,
              })),
            },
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
      <div className="range range-dark product-range family-range">
        <article className="chapter" id={family.slug}>
          {product ? (
            <ProductStage images={product.stage} num={family.n} name={family.name} stageId={product.id} />
          ) : (
            <div className="stage stage-photo">
              <div className="halo" />
              <div className="ring-guide" />
              <img className="w w0 still photo" src={family.image.src} alt={family.image.alt} width={family.image.width} height={family.image.height} />
              <span className="stage-num" aria-hidden="true">{family.n}</span>
            </div>
          )}
          <div className="copy">
            <p className="kicker">
              <span className="kn">{family.n}</span>
              {product ? product.group : family.short}
            </p>
            <h1 className="ch-title">
              <span className="brand">FIRETECH</span> {family.name}
            </h1>
            {product?.aka ? <p className="aka">{product.aka}</p> : null}
            <p className="desc">{family.description}</p>
            {product && product.features.length > 0 ? (
              <>
                <p className="apps-h list-h">{product.featuresLabel}</p>
                <ul className="feats">
                  {product.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </>
            ) : null}
            {product?.reinforcement ? <p className="reinforce">{product.reinforcement}</p> : null}
            {gauges.length > 0 ? (
              <div className="gauges">
                {gauges.map((gauge) => (
                  <Gauge key={gauge.label} label={gauge.label} span={gauge.span} text={gauge.text} max={gauge.max} />
                ))}
              </div>
            ) : null}
            {family.applications.length > 0 ? (
              <div className="apps">
                <p className="apps-h">Applications</p>
                <ul>
                  {family.applications.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </article>
      </div>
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
                  loading="lazy"
                  decoding="async"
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

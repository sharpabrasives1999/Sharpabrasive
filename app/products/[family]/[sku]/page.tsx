import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Gauge, gaugesFromSizes } from "@/components/Gauge";
import { JsonLd } from "@/components/JsonLd";
import { ProductChrome } from "@/components/ProductChrome";
import { getFamily, getSku, skuPath, skus, skusFor } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

type Props = { params: Promise<{ family: string; sku: string }> };

export function generateStaticParams() {
  return skus.map((sku) => ({ family: sku.family, sku: sku.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { family, sku: slug } = await params;
  const sku = getSku(family, slug);
  if (!sku) return {};
  const title = `${sku.name.replace(/^FIRETECH /, "")} | FIRETECH`;
  return pageMetadata({
    title,
    description: sku.summary,
    path: skuPath(sku),
    keywords: sku.keywords,
    image: sku.images[0].src,
  });
}

export default async function SkuPage({ params }: Props) {
  const { family: familySlug, sku: slug } = await params;
  const family = getFamily(familySlug);
  const sku = getSku(familySlug, slug);
  if (!family || !sku) notFound();
  const related = skusFor(family.slug).filter((item) => item.slug !== sku.slug).slice(0, 3);
  const gauges = gaugesFromSizes([sku]);

  return (
    <ProductChrome>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Product",
            name: sku.name,
            sku: `${sku.family}/${sku.slug}`,
            description: sku.summary,
            image: sku.images.map((image) => absoluteUrl(image.src)),
            url: absoluteUrl(skuPath(sku)),
            brand: { "@type": "Brand", name: "FIRETECH" },
            manufacturer: { "@type": "Organization", name: "Sharp Abrasives", url: absoluteUrl("/") },
            countryOfOrigin: "IN",
            category: family.name,
            size: sku.size,
            additionalProperty: [
              { "@type": "PropertyValue", name: "Diameter", value: sku.diameter },
              { "@type": "PropertyValue", name: "Thickness", value: sku.thickness },
              { "@type": "PropertyValue", name: "Bore", value: sku.bore },
              { "@type": "PropertyValue", name: "Specification", value: sku.spec },
              { "@type": "PropertyValue", name: "Maximum RPM", value: sku.maxRpm },
              { "@type": "PropertyValue", name: "Maximum speed", value: sku.maxSpeed },
              { "@type": "PropertyValue", name: "Standard", value: "EN 12413" },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
              { "@type": "ListItem", position: 2, name: "Products", item: absoluteUrl("/products") },
              { "@type": "ListItem", position: 3, name: family.name, item: absoluteUrl(`/products/${family.slug}`) },
              { "@type": "ListItem", position: 4, name: sku.shortName, item: absoluteUrl(skuPath(sku)) },
            ],
          },
        ]}
      />
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/products">Products</Link>
        <span>/</span>
        <Link href={`/products/${family.slug}`}>{family.name}</Link>
        <span>/</span>
        <span>{sku.shortName}</span>
      </nav>
      <article className="sku-detail chapter-like">
        <div className="sku-gallery">
          <div className="halo" aria-hidden="true" />
          <div className="ring-guide" aria-hidden="true" />
          {sku.images.map((image, index) => (
            <img
              key={image.src}
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              decoding="async"
              {...(index ? { loading: "lazy" as const } : { fetchPriority: "high" as const })}
            />
          ))}
        </div>
        <div className="sku-copy">
          <p className="kicker">
            <span className="kn">{family.n}</span>
            {family.name}
          </p>
          <h1>{sku.name}</h1>
          <p className="sec-lead">{sku.summary}</p>
          <p>{sku.details}</p>
          {gauges.length > 0 ? (
            <div className="gauges sku-gauges">
              {gauges.map((gauge) => (
                <Gauge key={gauge.label} label={gauge.label} span={gauge.span} text={gauge.text} max={gauge.max} />
              ))}
            </div>
          ) : null}
          <table className="spec-table">
            <tbody>
              <tr>
                <th scope="row">Size</th>
                <td>{sku.size}</td>
              </tr>
              <tr>
                <th scope="row">Diameter</th>
                <td>{sku.diameter}</td>
              </tr>
              <tr>
                <th scope="row">Thickness</th>
                <td>{sku.thickness}</td>
              </tr>
              <tr>
                <th scope="row">Bore</th>
                <td>{sku.bore}</td>
              </tr>
              <tr>
                <th scope="row">Specification</th>
                <td>{sku.spec}</td>
              </tr>
              <tr>
                <th scope="row">Maximum RPM</th>
                <td>{sku.maxRpm}</td>
              </tr>
              <tr>
                <th scope="row">Maximum speed</th>
                <td>{sku.maxSpeed}</td>
              </tr>
              <tr>
                <th scope="row">Machine</th>
                <td>{sku.machine}</td>
              </tr>
              <tr>
                <th scope="row">Bond</th>
                <td>Resin bonded</td>
              </tr>
              <tr>
                <th scope="row">Standard</th>
                <td>EN 12413</td>
              </tr>
              <tr>
                <th scope="row">Manufacturer</th>
                <td>Sharp Abrasives, Mumbai, India</td>
              </tr>
            </tbody>
          </table>
          <div className="cta-row">
            <a className="btn btn-fire" href="mailto:sales@sharpabrasives.com?subject=FIRETECH%20product%20enquiry">
              <span>Enquire about this wheel</span>
            </a>
            <Link className="btn btn-ghost" href={`/products/${family.slug}`}>
              <span>More {family.short} wheels</span>
            </Link>
          </div>
        </div>
      </article>
      {related.length > 0 ? (
        <section className="sku-section">
          <h2>Related {family.short} wheels</h2>
          <ul className="sku-grid">
            {related.map((item) => (
              <li key={item.slug}>
                <Link href={skuPath(item)}>
                  <img
                    src={item.images[0].src}
                    alt={item.images[0].alt}
                    width={item.images[0].width}
                    height={item.images[0].height}
                    loading="lazy"
                    decoding="async"
                  />
                  <b>{item.shortName}</b>
                  <span>{item.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </ProductChrome>
  );
}

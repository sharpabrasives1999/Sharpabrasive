import Link from "next/link";
import { Gauge, gaugesFromSizes } from "@/components/Gauge";
import { ProductStage } from "@/components/ProductStage";
import { families, skuPath, skusFor } from "@/lib/catalog";
import { products } from "@/lib/products";

/** /products: the four families presented as the sample website's animated product chapters, each followed by its size cards. */
export function ProductCatalog({ familyTitleAs: FamilyTitle = "h2" }: { familyTitleAs?: "h2" | "h3" }) {
  return (
    <div className="range range-dark product-range" id="range">
      <nav className="rtabs" aria-label="Product families">
        <ul>
          {families.map((family, index) => (
            <li key={family.slug}>
              <a href={"#" + family.slug} data-i={index}>
                <span>{family.n}</span>
                {family.short}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="chapters">
        {families.map((family, index) => {
          const product = products.find((item) => item.family === family.slug);
          const items = skusFor(family.slug);
          const gauges = gaugesFromSizes(items);
          return (
            <section key={family.slug} className="product-family" id={family.slug}>
              <article className={index % 2 ? "chapter flip" : "chapter"} data-idx={index}>
                {product ? (
                  <ProductStage images={product.stage} num={family.n} name={family.name} stageId={product.id} />
                ) : null}
                <div className="copy">
                  <p className="kicker">
                    <span className="kn">{family.n}</span>
                    {product ? product.group : "Resin bonded"}
                  </p>
                  <FamilyTitle className="ch-title">
                    <span className="brand">FIRETECH</span> {family.name}
                  </FamilyTitle>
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
                  <p className="size-note">
                    <Link href={"/products/" + family.slug}>View {family.short} details →</Link>
                  </p>
                </div>
              </article>
              <div className="sku-block">
                <p className="apps-h">Available sizes</p>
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
                        <span>{sku.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

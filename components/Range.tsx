import Link from "next/link";
import { Gauge, gaugesFromSizes } from "@/components/Gauge";
import { ProductStage } from "@/components/ProductStage";
import { skuPath, skusFor } from "@/lib/catalog";
import { products } from "@/lib/products";

export function Range() {
  return (
    <section className="range range-dark" id="range">
      <div className="sec-head">
        <p className="sec-no">01 — Product range</p>
        <h2 className="h2 split">
          Six wheel families, <em>one</em> FIRETECH.
        </h2>
        <p className="sec-lead">
          Chop saw cutting wheels, reinforced cutting wheels, depressed centre grinding wheels, plain grinding
          wheels, straight wheels and swing frame grinding wheels. Open a family for every size and its product page.
        </p>
      </div>
      <nav className="rtabs" aria-label="Product families">
        <ul>
          {products.map((product, index) => (
            <li key={product.id}>
              <a href={"#" + product.id} data-i={index}>
                <span>{product.n}</span>
                {product.short}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="chapters">
        {products.map((product, index) => {
          const sizes = skusFor(product.family);
          const gauges = gaugesFromSizes(sizes);
          return (
            <article
              key={product.id}
              className={index % 2 ? "chapter flip" : "chapter"}
              id={product.id}
              data-idx={index}
            >
              <ProductStage images={product.stage} stageId={product.id} num={product.n} name={product.name} />
              <div className="copy">
                <p className="kicker">
                  <span className="kn">{product.n}</span>
                  {product.group}
                </p>
                <h3 className="ch-title">
                  <span className="brand">FIRETECH</span> {product.name}
                </h3>
                {product.aka ? <p className="aka">{product.aka}</p> : null}
                <p className="desc">{product.description}</p>
                {product.features.length > 0 ? (
                  <>
                    <p className="apps-h list-h">{product.featuresLabel}</p>
                    <ul className="feats">
                      {product.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                  </>
                ) : null}
                {product.reinforcement ? <p className="reinforce">{product.reinforcement}</p> : null}
                {gauges.length > 0 ? (
                  <div className="gauges">
                    {gauges.map((gauge) => (
                      <Gauge key={gauge.label} label={gauge.label} span={gauge.span} text={gauge.text} max={gauge.max} />
                    ))}
                  </div>
                ) : null}
                {sizes.length > 0 ? (
                  <div className="apps sizes-chips">
                    <p className="apps-h">Available sizes</p>
                    <ul>
                      {sizes.map((sku) => (
                        <li key={sku.slug}>
                          <Link href={skuPath(sku)}>{sku.shortName}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                {product.materials.length > 0 ? (
                  <div className="apps">
                    <p className="apps-h">{product.materialsLabel}</p>
                    <ul>
                      {product.materials.map((material) => (
                        <li key={material}>{material}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                {product.applications.length > 0 && product.applicationsLabel !== product.materialsLabel ? (
                  <div className="apps">
                    <p className="apps-h">{product.applicationsLabel}</p>
                    <ul>
                      {product.applications.map((application) => (
                        <li key={application}>{application}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                <p className="size-note">
                  <Link href={product.href}>View {product.name} and every size →</Link>
                </p>
                {product.sizeNote ? (
                  <p className="size-note">
                    <Link href="/sizes">{product.sizeNote}</Link>
                  </p>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
      <div className="range-overview">
        <img
          src="/assets/photo-grinding-sparks.webp"
          alt="Grinding sparks during metal grinding with a FIRETECH wheel"
          loading="lazy"
          width={840}
          height={920}
        />
        <div className="range-overview-copy">
          <p className="sec-no">Range overview</p>
          <h3>Cutting and grinding for MS, SS, CI, and alloy steel.</h3>
          <ul>
            <li>
              <b>Product range</b>
              <span>
                Chop Saw Cutting Wheels · Reinforced Cutting Wheels · Depressed Centre Grinding Wheels · Plain Grinding
                Wheels · Straight Wheels · Swing Frame Grinding Wheels
              </span>
            </li>
            <li>
              <b>Material compatibility</b>
              <span>MS | SS | CI | Alloy Steel</span>
            </li>
            <li>
              <b>Bond type</b>
              <span>Resin Bonded</span>
            </li>
            <li>
              <b>Reinforcement</b>
              <span>Fiberglass reinforced (where applicable)</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="cta-row range-cta">
        <Link className="btn btn-fire" href="/products">
          <span>View all products</span>
        </Link>
        <Link className="btn btn-ghost" href="/sizes">
          <span>Cutting wheel sizes</span>
        </Link>
      </div>
    </section>
  );
}

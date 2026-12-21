import Link from "next/link";
import { skuPath, skus } from "@/lib/catalog";

export function HomeFamilies() {
  return (
    <section className="home-families" id="range">
      <div className="sec-head">
        <p className="sec-no">Product range</p>
        <h2 className="h2 split">
          FIRETECH <em>products.</em>
        </h2>
        <p className="sec-lead">Each wheel is listed separately. Open a product for its size, specification, and detail page.</p>
      </div>
      <ul className="sku-grid home-product-grid">
        {skus.map((sku) => (
          <li key={`${sku.family}-${sku.slug}`}>
            <Link href={skuPath(sku)}>
              <img
                src={sku.images[0].src}
                alt={sku.images[0].alt}
                width={sku.images[0].width}
                height={sku.images[0].height}
              />
              <b>{sku.shortName}</b>
              <span>{sku.name}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="cta-row home-family-cta">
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

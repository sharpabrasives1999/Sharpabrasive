import Link from "next/link";
import { families, skuPath, skusFor } from "@/lib/catalog";

export function ProductCatalog({ familyTitleAs: FamilyTitle = "h2" }: { familyTitleAs?: "h2" | "h3" }) {
  return (
    <div className="product-families">
      {families.map((family) => (
        <section key={family.slug} className="product-family" id={family.slug}>
          <div className="product-family-head">
            <img src={family.image.src} alt={family.image.alt} width={family.image.width} height={family.image.height} />
            <div>
              <p className="sec-no">
                {family.n} — {family.short}
              </p>
              <FamilyTitle>{family.name}</FamilyTitle>
              <p>{family.description}</p>
              <Link className="btn btn-fire" href={`/products/${family.slug}`}>
                <span>View {family.short} details</span>
              </Link>
            </div>
          </div>
          <ul className="sku-grid">
            {skusFor(family.slug).map((sku) => (
              <li key={sku.slug}>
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
        </section>
      ))}
    </div>
  );
}

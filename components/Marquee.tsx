import { Fragment } from "react";
import { marqueeApps, products } from "@/lib/products";

export function Marquee() {
  return (
    <section className="marquee" aria-label="FIRETECH product families">
      <div className="mq mq1">
        <div className="mq-track">
          {[0, 1].map((copy) => (
            <Fragment key={copy}>
              {products.map((product) => (
                <Fragment key={`${copy}-${product.id}`}>
                  <span>{product.short}</span>
                  <i>✦</i>
                </Fragment>
              ))}
            </Fragment>
          ))}
        </div>
      </div>
      <div className="mq mq2">
        <div className="mq-track">
          {[0, 1].map((copy) => (
            <Fragment key={copy}>
              {marqueeApps.map((app) => (
                <Fragment key={`${copy}-${app}`}>
                  <span>{app}</span>
                  <i>/</i>
                </Fragment>
              ))}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}

import { skus } from "@/lib/catalog";

export function Hero() {
  return (
    <section className="hero" id="hero">
      <canvas className="sparks" aria-hidden="true" />
      <div className="hero-wheel" aria-hidden="true">
        <div className="glow" />
        <svg className="ring" viewBox="0 0 400 400">
          <defs>
            <path id="circ" d="M200,200 m-182,0 a182,182 0 1,1 364,0 a182,182 0 1,1 -364,0" />
          </defs>
          <text>
            <textPath href="#circ">
              RESIN BONDED ✦ EN 12413 ✦ ISO 9001:2015 ✦ MADE IN INDIA ✦ FIRETECH ✦{" "}
            </textPath>
          </text>
        </svg>
        <img
          className="disc"
          src="/assets/wheel-cutoff-black.webp"
          alt="FIRETECH resin bonded cutting wheel manufactured by Sharp Abrasives"
          width={645}
          height={647}
          fetchPriority="high"
          decoding="async"
        />
      </div>
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="dot" />
          <span>Reliable resin bonded abrasive solutions</span>
        </p>
        <h1 className="h1">
          <span className="ln">
            <span>Resin Bonded</span>
          </span>
          <span className="ln">
            <span>
              <em>Cutting</em> &amp; Grinding
            </span>
          </span>
          <span className="ln">
            <span>Wheels</span>
          </span>
        </h1>
        <p className="lead">Performance You Can Trust</p>
        <div className="cta-row">
          <a className="btn btn-fire" href="/products">
            <span>Explore the range</span>
          </a>
          <a className="btn btn-ghost" href="/contact">
            <span>Talk to sales</span>
          </a>
        </div>
      </div>
      <ul className="hero-strip">
        <li>
          <b>ISO 9001:2015</b>
          <span>Certified</span>
        </li>
        <li>
          <b>EN 12413</b>
          <span>Compliant</span>
        </li>
        <li>
          <b>Made in India</b>
          <span>FIRETECH wheels</span>
        </li>
        <li>
          <b>{skus.length}</b>
          <span>FIRETECH products</span>
        </li>
      </ul>
      <a className="scroll-cue" href="#about" aria-label="Scroll to About FIRETECH">
        <span />
      </a>
    </section>
  );
}

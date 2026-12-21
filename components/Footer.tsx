export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="foot">
      <div className="foot-big" aria-hidden="true">
        FIRETECH
      </div>
      <div className="foot-row">
        <div className="foot-brand">
          <span className="foot-logo">
            <img src="/assets/logo-sharp.png" alt="Sharp Abrasives" width={96} height={79} />
          </span>
          <p>
            FIRETECH · Manufactured by Sharp Abrasives
            <br />
            ISO 9001:2015 | EN 12413 · Made in India
            <br />
            Office 65, Bernard Market, Asalpha, Sakinaka, Mumbai – 400072
          </p>
        </div>
        <nav className="foot-nav" aria-label="Footer">
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/products">Products</a>
          <a href="/quality">Quality</a>
          <a href="/sizes">Sizes</a>
          <a href="/storage">Storage</a>
          <a href="/contact">Contact</a>
        </nav>
      </div>
      <p className="copyright">
        © {year} Sharp Abrasives. FIRETECH<sup>®</sup>. All rights reserved.
      </p>
    </footer>
  );
}

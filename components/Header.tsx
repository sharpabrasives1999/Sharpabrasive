import type { CSSProperties } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/quality", label: "Quality" },
  { href: "/sizes", label: "Sizes" },
];

export function Header() {
  return (
    <>
      <div className="progress" aria-hidden="true">
        <span />
      </div>
      <header className="nav" id="top-nav">
        <a className="logo" href="/" aria-label="FIRETECH by Sharp Abrasives — home">
          <img className="logo-mark" src="/assets/logo-sharp-mark.png" alt="Sharp Abrasives" width={40} height={34} />
          <img className="logo-word" src="/assets/logo-firetech.png" alt="FIRETECH" width={180} height={26} />
        </a>
        <nav className="tabs" aria-label="Main">
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
          <span className="tab-ink" aria-hidden="true" />
        </nav>
        <a className="nav-cta" href="/contact">
          Contact <span aria-hidden="true">→</span>
        </a>
        <button className="burger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="menu">
          <span />
          <span />
        </button>
      </header>

      <div className="menu" id="menu" aria-hidden="true">
        <nav aria-label="Mobile">
          <ol>
            {links.map((link, index) => (
              <li key={link.href} style={{ "--i": index } as CSSProperties}>
                <a href={link.href}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {link.label}
                </a>
              </li>
            ))}
            <li style={{ "--i": links.length } as CSSProperties}>
              <a href="/contact">
                <span>{String(links.length + 1).padStart(2, "0")}</span>Contact
              </a>
            </li>
          </ol>
        </nav>
        <div className="menu-foot">
          <a href="tel:+919833460789">+91 98334 60789</a>
          <a href="mailto:sales@sharpabrasives.com">sales@sharpabrasives.com</a>
        </div>
      </div>
    </>
  );
}

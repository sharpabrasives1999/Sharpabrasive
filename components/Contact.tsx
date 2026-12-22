import { ContactForm } from "@/components/ContactForm";

export function Contact({ titleAs: Title = "h1" }: { titleAs?: "h1" | "h2" }) {
  return (
    <section className="contact" id="contact">
      <div className="contact-top">
      <div className="contact-head">
        <p className="sec-no">06 — Contact</p>
        <Title className="h2 split">
          FIRETECH. <em>Manufactured by Sharp Abrasives.</em>
        </Title>
        <p className="sec-lead">ISO 9001:2015 | EN 12413 · Made in India</p>
        <div className="cta-row">
          <a className="btn btn-fire" href="mailto:sales@sharpabrasives.com?subject=FIRETECH%20enquiry">
            <span>Email sales</span>
          </a>
          <a className="btn btn-ghost" href="tel:+919833460789">
            <span>Call +91 98334 60789</span>
          </a>
        </div>
      </div>
      <ContactForm />
      </div>
      <div className="c-grid">
        <div className="c-card">
          <p className="c-k">Office</p>
          <p className="c-v">
            Office 65, Bernard Market,
            <br />
            Asalpha, Andheri-Ghatkopar Link Road,
            <br />
            Sakinaka, Mumbai – 400072, India
          </p>
          <a
            className="c-link"
            href="https://www.google.com/maps/search/?api=1&query=Office+65+Bernard+Market+Asalpha+Sakinaka+Mumbai+400072"
            target="_blank"
            rel="noopener"
          >
            Open in Maps ↗
          </a>
        </div>
        <div className="c-card">
          <p className="c-k">Factory</p>
          <p className="c-v">
            Plot No. 12, Apple Industrial Hub, NH 48, Pelhar Village, Nallasopara (East), Tal. Vasai, Dist. Palghar,
            Maharashtra – 401 209, India
          </p>
          <a
            className="c-link"
            href="https://www.google.com/maps/search/?api=1&query=Apple+Industrial+Hub+Pelhar+Village+Nallasopara+East+401209"
            target="_blank"
            rel="noopener"
          >
            Open in Maps ↗
          </a>
        </div>
        <div className="c-card">
          <p className="c-k">Phone</p>
          <p className="c-v">
            <a href="tel:+919833460789">+91 98334 60789</a>
            <br />
            <a href="tel:+919322505789">+91 93225 05789</a>
          </p>
        </div>
        <div className="c-card">
          <p className="c-k">Email &amp; web</p>
          <p className="c-v">
            <a href="mailto:sales@sharpabrasives.com">sales@sharpabrasives.com</a>
            <br />
            <a href="mailto:sharpabrasives33@gmail.com">sharpabrasives33@gmail.com</a>
            <br />
            <a href="http://www.sharpabrasives.com" target="_blank" rel="noopener">
              www.sharpabrasives.com
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

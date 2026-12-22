const manufacturing = [
  "Resin bonded abrasive wheel manufacturing",
  "Controlled raw material selection",
  "Modern production & curing process",
  "Strict in-process quality checks",
];

export function About({ titleAs: Title = "h1" }: { titleAs?: "h1" | "h2" }) {
  return (
    <section className="about" id="about">
      <div className="about-photo" aria-hidden="true">
        <img
          src="/assets/photo-grinding-sparks.webp"
          alt="Metal grinding sparks in a FIRETECH workshop application"
          loading="lazy"
          decoding="async"
          width={840}
          height={920}
        />
      </div>
      <div className="about-copy">
        <p className="sec-no">03 — About FIRETECH</p>
        <Title className="about-big words">
          FIRETECH is a trusted manufacturer of resin bonded abrasive cutting and grinding wheels, designed to meet the
          demanding needs of metal fabrication, engineering workshops, and industrial users.
        </Title>
        <p className="about-p">
          With a strong focus on quality, safety, and consistent performance, FIRETECH products are manufactured under a
          certified quality management system and strictly comply with EN 12413 safety standards.
        </p>
        <p className="about-p">
          Our commitment to continuous improvement and customer satisfaction has made FIRETECH a reliable choice for
          dealers, OEMs, exporters, and institutional buyers.
        </p>
        <p className="apps-h list-h">Manufacturing strength</p>
        <ul className="about-make">
          {manufacturing.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <ul className="about-facts">
          <li>
            <b>ISO</b>
            <span>9001:2015 certified</span>
          </li>
          <li>
            <b>EN 12413</b>
            <span>Compliant products</span>
          </li>
          <li>
            <b>India</b>
            <span>Made in India</span>
          </li>
        </ul>
      </div>
    </section>
  );
}

const controls = ["Speed testing as per EN 12413", "Wheel balancing", "100% visual inspection"];

const safety = [
  {
    title: "Speed",
    text: "Clearly marked maximum operating speed",
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="26" r="14" />
        <path d="M24 26 L32 18" />
        <path d="M18 10 H30" />
        <path d="M24 10 V14" />
      </svg>
    ),
  },
  {
    title: "Safety glasses",
    text: "Use proper safety guards and PPE",
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M8 22 H18 C20 22 21 24 24 24 C27 24 28 22 30 22 H40" />
        <path d="M10 22 C10 30 14 34 18 34 C22 34 24 30 24 26" />
        <path d="M38 22 C38 30 34 34 30 34 C26 34 24 30 24 26" />
      </svg>
    ),
  },
  {
    title: "Gloves",
    text: "Use proper safety guards and PPE",
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M16 22 V14 C16 12 18 12 18 14 V22" />
        <path d="M22 22 V12 C22 10 24 10 24 12 V22" />
        <path d="M28 22 V14 C28 12 30 12 30 14 V24" />
        <path d="M14 24 C12 24 12 28 14 32 L18 38 H32 L36 30 V24 C36 22 34 22 34 24" />
      </svg>
    ),
  },
  {
    title: "EN 12413",
    text: "EN 12413 compliant products",
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="14" />
        <circle cx="24" cy="24" r="5" />
        <path d="M24 10 V14" />
        <path d="M24 34 V38" />
        <path d="M10 24 H14" />
        <path d="M34 24 H38" />
      </svg>
    ),
  },
];

export function Standards({ titleAs: Title = "h1" }: { titleAs?: "h1" | "h2" }) {
  return (
    <section className="standards" id="standards">
      <div className="sec-head">
        <p className="sec-no">04 — Quality, safety &amp; certifications</p>
        <Title className="h2 split">
          Operator safety. <em>Reliable performance.</em>
        </Title>
        <p className="sec-lead">
          Every FIRETECH wheel is manufactured with a focus on operator safety and performance reliability.
        </p>
      </div>
      <div className="std-grid">
        <div className="std">
          <svg className="std-ring" viewBox="0 0 120 120" aria-hidden="true">
            <circle cx="60" cy="60" r="54" />
          </svg>
          <p className="std-k">Certified company</p>
          <p className="std-v">
            ISO
            <br />
            9001:2015
          </p>
          <p className="std-t">ISO 9001:2015 Certified Company</p>
        </div>
        <div className="std">
          <svg className="std-ring" viewBox="0 0 120 120" aria-hidden="true">
            <circle cx="60" cy="60" r="54" />
          </svg>
          <p className="std-k">Compliant products</p>
          <p className="std-v">
            EN
            <br />
            12413
          </p>
          <p className="std-t">EN 12413 Compliant Products</p>
        </div>
        <ul className="std-notes">
          <li>In-house quality controls: {controls.join(", ")}</li>
          <li>Clearly marked maximum operating speed.</li>
          <li>Reinforced with high-quality fiberglass.</li>
          <li>Suitable for professional industrial use.</li>
        </ul>
      </div>
      <ul className="safety-icons">
        {safety.map((item) => (
          <li key={item.title}>
            {item.icon}
            <b>{item.title}</b>
            <span>{item.text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

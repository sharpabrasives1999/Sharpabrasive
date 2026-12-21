const instructions = [
  "Store wheels in a dry place",
  "Avoid moisture and direct sunlight",
  "Do not use damaged wheels",
  "Always check RPM before use",
  "Use proper safety guards and PPE",
];

export function Storage({ titleAs: Title = "h1" }: { titleAs?: "h1" | "h2" }) {
  return (
    <section className="storage" id="storage">
      <div className="sec-head">
        <p className="sec-no">05 — Storage &amp; handling</p>
        <Title className="h2 split">
          Store dry. Check RPM. <em>Use guards and PPE.</em>
        </Title>
      </div>
      <ol className="storage-list">
        {instructions.map((instruction, index) => (
          <li key={instruction}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <p>{instruction}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

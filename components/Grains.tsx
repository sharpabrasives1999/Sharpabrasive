const grains = [
  {
    n: "A",
    name: "Aluminium Oxide",
    text: "Suitable for cutting and grinding ferrous metals.",
    swatch: "s1",
  },
  {
    n: "B",
    name: "Silicon Carbide",
    text: "Suitable for cutting non-ferrous materials such as concrete, masonry and aluminium.",
    swatch: "s2",
  },
  {
    n: "C",
    name: "Zirconium Aluminium Oxide",
    text: "For aggressive material removal on gray iron, stainless steel, aluminium, ferrous and non-ferrous metals.",
    swatch: "s3",
  },
  {
    n: "D",
    name: "Ceramic",
    text: "Suitable for cutting almost all materials, including stainless steel, mild steel and aerospace alloys.",
    swatch: "s4",
  },
];

export function Grains() {
  return (
    <section className="grains" id="grains">
      <div className="sec-head">
        <p className="sec-no">03 — Grains</p>
        <h2 className="h2 split">
          The grain decides <em>the job.</em>
        </h2>
        <p className="sec-lead">
          Depressed center wheels are offered in a choice of abrasives, each suited to different materials.
        </p>
      </div>
      <ol className="grain-list">
        {grains.map((grain) => (
          <li key={grain.n} className="grain">
            <span className="g-n">{grain.n}</span>
            <h3>{grain.name}</h3>
            <p>{grain.text}</p>
            <span className={`g-swatch ${grain.swatch}`} aria-hidden="true" />
          </li>
        ))}
      </ol>
    </section>
  );
}

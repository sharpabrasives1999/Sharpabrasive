import type { Span } from "@/lib/products";

export function Gauge({
  label,
  span,
  text,
  max,
}: {
  label: string;
  span: Span;
  text: string;
  max: number;
}) {
  return (
    <div className="gauge">
      <div className="g-head">
        <span className="g-label">{label}</span>
        <span className="g-val">{text}</span>
      </div>
      <div className="g-track" aria-hidden="true">
        {span.kind === "points" ? (
          span.values.map((value) => (
            <i key={value} className="tick" style={{ left: ((value / max) * 100).toFixed(2) + "%" }} />
          ))
        ) : (
          <i
            className="seg"
            style={{
              left: ((span.min / max) * 100).toFixed(2) + "%",
              width: Math.max(((span.max - span.min) / max) * 100, 1.2).toFixed(2) + "%",
            }}
          />
        )}
        <span className="g-scale">
          <b>0</b>
          <b>{max} mm</b>
        </span>
      </div>
    </div>
  );
}

export type GaugeSpec = { label: string; span: Span; text: string; max: number };

const num = (value: string) => {
  const parsed = parseFloat(value);
  return Number.isFinite(parsed) ? parsed : null;
};

const fmt = (value: number) => String(Number(value.toFixed(2)));

/** Builds the sample-style diameter / thickness / bore gauges from a list of catalog sizes. */
export function gaugesFromSizes(sizes: { diameter: string; thickness: string; bore: string }[]): GaugeSpec[] {
  const dims: Array<["diameter" | "thickness" | "bore", string, number]> = [
    ["diameter", "Diameter", 500],
    ["thickness", "Thickness", 65],
    ["bore", "Bore size", 41],
  ];
  const out: GaugeSpec[] = [];
  for (const [key, label, scaleMax] of dims) {
    const values = Array.from(new Set(sizes.map((size) => num(size[key])).filter((v): v is number => v !== null))).sort(
      (a, b) => a - b,
    );
    if (values.length === 0) continue;
    const min = values[0];
    const max = values[values.length - 1];
    const maxScale = Math.max(scaleMax, max);
    if (values.length <= 3) {
      const text = min === max ? fmt(min) + "mm" : values.slice(0, -1).map(fmt).join(", ") + " & " + fmt(max) + "mm";
      out.push({ label, span: { kind: "points", values }, text, max: maxScale });
    } else {
      out.push({
        label,
        span: { kind: "range", min, max },
        text: fmt(min) + "mm to " + fmt(max) + "mm",
        max: maxScale,
      });
    }
  }
  return out;
}

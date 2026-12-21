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
            <i key={value} className="tick" style={{ left: `${((value / max) * 100).toFixed(2)}%` }} />
          ))
        ) : (
          <i
            className="seg"
            style={{
              left: `${((span.min / max) * 100).toFixed(2)}%`,
              width: `${Math.max(((span.max - span.min) / max) * 100, 1.2).toFixed(2)}%`,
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

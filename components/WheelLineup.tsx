import type { CSSProperties } from "react";
import { skusFor } from "@/lib/catalog";

/** How much of each wheel sits in front of its bigger neighbour, as a share of the smaller wheel. */
const OVERLAP = 0.38;
/** Below 1 softens the size difference, so a 63 mm wheel stays readable next to a 200 mm one. */
const SCALE_POWER = 0.75;

const pct = (value: number) => (value * 100).toFixed(3) + "%";

/**
 * Catalogue-style line-up: one wheel per diameter in the family, biggest to smallest on a shared baseline,
 * each smaller wheel overlapping the one before it. Built from the catalog: uses the sizes marked `lineup`, or every
 * diameter when a family marks none.
 */
export function WheelLineup({ family, num }: { family: string; num: string }) {
  const byDiameter = new Map<number, ReturnType<typeof skusFor>[number]>();
  const all = skusFor(family);
  const picked = all.filter((sku) => sku.lineup);
  for (const sku of picked.length > 0 ? picked : all) {
    const diameter = parseFloat(sku.diameter);
    if (Number.isFinite(diameter) && sku.images.length > 0 && !byDiameter.has(diameter)) byDiameter.set(diameter, sku);
  }
  const sorted = Array.from(byDiameter).sort(([a], [b]) => b - a);
  if (sorted.length === 0) return null;

  // Units: the biggest wheel is 1 wide, and the line-up is `total` wide and 1 tall.
  const biggest = sorted[0][0];
  let total = 0;
  const wheels = sorted.map(([diameter, sku], index) => {
    const size = (diameter / biggest) ** SCALE_POWER;
    const left = index ? total - size * OVERLAP : 0;
    total = left + size;
    return { diameter, image: sku.images[0], thickness: sku.thickness, size, left };
  });

  return (
    <div className="stage lineup" style={{ "--total": total.toFixed(4) } as CSSProperties}>
      <div className="halo" />
      <span className="stage-num" aria-hidden="true">
        {num}
      </span>
      {wheels.map(({ diameter, image, size, left }, index) => (
        <img
          key={diameter}
          className={image.angled ? "w spin angled" : "w spin"}
          src={image.src}
          alt={image.alt}
          loading="lazy"
          decoding="async"
          width={image.width}
          height={image.height}
          style={{ left: pct(left / total), width: pct(size / total), zIndex: index + 1 }}
        />
      ))}
      {wheels.map(({ diameter, image, thickness, size, left }) => (
        <span key={diameter} className="lineup-size" style={{ left: pct((left + size / 2) / total) }}>
          {diameter}
          <i> mm</i>
          {image.angled ? <small>{thickness} thick</small> : null}
        </span>
      ))}
    </div>
  );
}

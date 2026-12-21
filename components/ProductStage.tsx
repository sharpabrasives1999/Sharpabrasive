import type { StageImage } from "@/lib/products";

/** The sample website's product "stage": halo, dashed ring guide, layered cut-out wheels and the outlined family number. */
export function ProductStage({
  images,
  count,
  num,
  name,
  stageId,
}: {
  images: StageImage[];
  count?: number;
  num: string;
  name: string;
  stageId?: string;
}) {
  return (
    <div className="stage" data-count={count ?? images.length} data-stage={stageId}>
      <div className="halo" />
      <div className="ring-guide" />
      {images.map((image, index) => (
        <img
          key={image.src}
          className={"w w" + index + " " + (image.spin ? "spin" : "still") + (image.photo ? " photo" : "")}
          src={"/assets/" + image.src + ".webp"}
          alt={index ? "FIRETECH " + name + ", additional product view" : "FIRETECH " + name}
          loading="lazy"
          decoding="async"
          width={600}
          height={600}
        />
      ))}
      <span className="stage-num" aria-hidden="true">
        {num}
      </span>
    </div>
  );
}

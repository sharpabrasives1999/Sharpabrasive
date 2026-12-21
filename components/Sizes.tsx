import { cuttingSizes } from "@/lib/products";

export function Sizes({ titleAs: Title = "h1" }: { titleAs?: "h1" | "h2" }) {
  return (
    <section className="sizes" id="sizes">
      <div className="sizes-in">
        <div className="sec-head">
          <p className="sec-no">02 — Cutting wheel size range</p>
          <Title className="h2 split">
            Available <em>sizes.</em>
          </Title>
          <p className="sec-lead">
            Reinforced cutting wheels, listed by diameter, thickness, and bore. Photographed FIRETECH sizes are on the{" "}
            <a href="/products/cutting-wheels">cutting wheel product pages</a>.
          </p>
        </div>
        <div className="size-wrap">
          <table className="size-table">
            <caption className="sr">FIRETECH reinforced cutting wheel sizes in millimetres</caption>
            <thead>
              <tr>
                <th scope="col">Diameter (mm)</th>
                <th scope="col">Thickness (mm)</th>
                <th scope="col">Bore (mm)</th>
              </tr>
            </thead>
            <tbody>
              {cuttingSizes.map((size) => (
                <tr key={size.diameter}>
                  <td>{size.diameter}</td>
                  <td>{size.thickness}</td>
                  <td>{size.bore}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="size-rpm">Max RPM: As per EN 12413 standards</p>
      </div>
    </section>
  );
}

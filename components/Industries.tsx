import { Fragment } from "react";

const industries = [
  "Metal fabrication",
  "Engineering workshops",
  "Industrial users",
  "Dealers",
  "OEMs",
  "Exporters",
  "Institutional buyers",
];

export function Industries() {
  return (
    <section className="industries" aria-labelledby="ind-h">
      <p className="sec-no" id="ind-h">
        Where FIRETECH works
      </p>
      <p className="ind-words">
        {industries.map((name, index) => (
          <Fragment key={name}>
            {index > 0 ? (
              <>
                {" "}
                <i>·</i>{" "}
              </>
            ) : null}
            <span>{name}</span>
          </Fragment>
        ))}
      </p>
    </section>
  );
}

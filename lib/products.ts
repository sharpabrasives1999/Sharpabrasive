export type Span =
  | { kind: "range"; min: number; max: number }
  | { kind: "points"; values: number[] };

export type ProductImage = {
  src: string;
  spin: boolean;
};

/** Stage images for the sample-style product presentation (cut-out catalogue wheels, or real photos). */
export type StageImage = {
  src: string;
  spin: boolean;
  photo?: boolean;
};

export type Product = {
  id: string;
  n: string;
  group: string;
  name: string;
  short: string;
  aka: string;
  description: string;
  materialsLabel: string;
  materials: string[];
  featuresLabel: string;
  features: string[];
  applicationsLabel: string;
  applications: string[];
  reinforcement: string;
  sizeNote: string;
  href: string;
  /** Catalog family slug, used to list this family's sizes. */
  family: string;
  images: ProductImage[];
  /** Images shown on the animated product stage. */
  stage: StageImage[];
};

export type CuttingSize = {
  diameter: string;
  thickness: string;
  bore: string;
};

export const products: Product[] = [
  {
    id: "chop-saw",
    n: "01",
    group: "Resin bonded",
    name: "Chop Saw Cutting Wheels",
    short: "Chop Saw",
    aka: "Cutting discs for stationary chop saw and cut-off machines.",
    description:
      "FIRETECH chop saw cutting wheels are resin bonded cutting discs for stationary machines, including 12 inch, 14 inch and 500 mm sizes.",
    materialsLabel: "Applications",
    materials: ["Stationary chop saw cutting", "Metal section cutting", "Pipe and bar cutting"],
    featuresLabel: "Key features",
    features: [
      "Marked maximum operating speed",
      "Resin bonded construction",
      "EN 12413 compliant",
      "Made in India",
    ],
    applicationsLabel: "Applications",
    applications: ["Stationary chop saw cutting", "Metal section cutting", "Pipe and bar cutting"],
    reinforcement: "Use only on a guarded stationary machine, within the marked maximum speed.",
    sizeNote: "See every chop saw size on the product page.",
    href: "/products/chop-saw-cutting-wheels",
    family: "chop-saw-cutting-wheels",
    stage: [{ src: "wheel-chop-2", spin: true }, { src: "wheel-chop-green", spin: true }],
    images: [
      { src: "products/chop-355", spin: false },
      { src: "products/chop-group", spin: false },
    ],
  },
  {
    id: "reinforced-cutting",
    n: "02",
    group: "Resin bonded",
    name: "Reinforced Cutting Wheels",
    short: "Cutting",
    aka: "Fast, precise, and burr-free cutting with excellent control and safety.",
    description:
      "FIRETECH reinforced cutting wheels are designed for fast, precise, and burr-free cutting with excellent control and safety.",
    materialsLabel: "Applications",
    materials: ["Mild Steel (MS)", "Stainless Steel (SS)", "Alloy Steel"],
    featuresLabel: "Key features",
    features: [
      "Sharp and fast cutting action",
      "Minimal material loss",
      "Reduced heat generation",
      "Smooth and clean cut finish",
      "Long service life",
    ],
    applicationsLabel: "Applications",
    applications: ["Mild Steel (MS)", "Stainless Steel (SS)", "Alloy Steel"],
    reinforcement: "High-strength fiberglass reinforcement for safety.",
    sizeNote: "Available sizes are listed in the cutting wheel size range.",
    href: "/products/cutting-wheels",
    family: "cutting-wheels",
    stage: [{ src: "wheel-cutoff-black", spin: true }, { src: "wheel-cutoff-dark", spin: true }, { src: "wheel-cutoff-green", spin: true }],
    images: [
      { src: "products/cut-125-12-green", spin: false },
      { src: "products/cut-180-ss", spin: false },
    ],
  },
  {
    id: "depressed-centre",
    n: "03",
    group: "Resin bonded",
    name: "Depressed Centre Grinding Wheels",
    short: "Depressed Centre",
    aka: "Heavy-duty grinding and fast stock removal for fabrication and foundry work.",
    description:
      "FIRETECH depressed centre wheels are engineered for heavy-duty grinding and fast stock removal, especially in fabrication and foundry applications.",
    materialsLabel: "Suitable materials",
    materials: ["Cast Iron (CI)", "Mild Steel", "Structural Steel"],
    featuresLabel: "Key advantages",
    features: [
      "High grinding efficiency",
      "Faster material removal",
      "Stable grinding with reduced vibration",
      "Consistent performance under load",
    ],
    applicationsLabel: "Applications",
    applications: ["Weld grinding", "Surface grinding", "Edge preparation"],
    reinforcement: "",
    sizeNote: "",
    href: "/products/depressed-centre-grinding-wheels",
    family: "depressed-centre-grinding-wheels",
    stage: [{ src: "wheel-dc-black2", spin: true }, { src: "wheel-dc-yellow", spin: false }, { src: "wheel-dc-yellow-black", spin: true }],
    images: [
      { src: "products/dc-180-yellow", spin: false },
      { src: "products/dc-100", spin: false },
    ],
  },
  {
    id: "straight-grinding",
    n: "04",
    group: "Resin bonded",
    name: "Plain Grinding Wheels",
    short: "Plain",
    aka: "Straight wheels for general purpose grinding where accuracy and surface finish matter.",
    description:
      "FIRETECH plain grinding wheels, also called straight grinding wheels, are suitable for general purpose grinding where accuracy and surface finish are important.",
    materialsLabel: "",
    materials: [],
    featuresLabel: "Features",
    features: ["Uniform structure", "Smooth grinding action", "Dimensional stability", "Reliable wheel life"],
    applicationsLabel: "Applications",
    applications: ["Surface grinding", "Tool sharpening", "Edge grinding"],
    reinforcement: "",
    sizeNote: "",
    href: "/products/plain-grinding-wheels",
    family: "plain-grinding-wheels",
    stage: [{ src: "wheel-straight-black", spin: true }, { src: "wheel-straight-coarse", spin: true }],
    images: [
      { src: "products/plain-150", spin: false },
      { src: "products/plain-side-1", spin: false },
    ],
  },
];

export const cuttingSizes: CuttingSize[] = [
  { diameter: "355", thickness: "2.8 / 3.0", bore: "25.4" },
  { diameter: "305", thickness: "2.8 / 3.0", bore: "25.4" },
  { diameter: "255", thickness: "2.5 / 3.0", bore: "25.4" },
  { diameter: "230", thickness: "2.5 / 3.0", bore: "22.23" },
  { diameter: "180", thickness: "2.5", bore: "22.23" },
  { diameter: "125", thickness: "1.0 / 1.2", bore: "22.23" },
  { diameter: "115", thickness: "1.0 / 1.2", bore: "22.23" },
  { diameter: "100", thickness: "1.0", bore: "16.0" },
  { diameter: "63", thickness: "1.0", bore: "7.0" },
];

export const marqueeApps = [
  "Mild Steel",
  "Stainless Steel",
  "Cast Iron",
  "Alloy Steel",
  "Weld grinding",
  "Surface grinding",
  "Edge preparation",
  "Tool sharpening",
  "Edge grinding",
  "Fabrication",
  "Foundry",
];

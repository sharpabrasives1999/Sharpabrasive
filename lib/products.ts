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
      "FIRETECH chop saw cutting wheels are resin bonded cutting discs for stationary machines, in 305 mm (12 inch), 355 mm (14 inch) and 400 mm (16 inch) sizes, rated to 80 m/s.",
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
    stage: [
      { src: "wheels/chop-400x4-brown", spin: true },
      { src: "wheels/chop-355x2-5-green", spin: true },
      { src: "wheels/chop-305x1-5-brown", spin: true },
    ],
    images: [
      { src: "wheels/chop-400x4-brown", spin: false },
      { src: "wheels/chop-355x2-5-green", spin: false },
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
    stage: [
      { src: "wheels/rc-250x1-5-brown", spin: true },
      { src: "wheels/rc-180x3-green", spin: true },
      { src: "wheels/rc-107-maroon", spin: true },
    ],
    images: [
      { src: "wheels/rc-250x1-5-brown", spin: false },
      { src: "wheels/rc-125-green", spin: false },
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
    stage: [
      { src: "wheels/dc-230x7-brown", spin: true },
      { src: "wheels/dc-180x7-green", spin: true },
      { src: "wheels/dc-125x6-brown", spin: true },
    ],
    images: [
      { src: "wheels/dc-230x7-brown", spin: false },
      { src: "wheels/dc-180x7-green", spin: false },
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
    stage: [{ src: "wheels/plain-200-brown", spin: true }, { src: "wheels/plain-150-green", spin: true }],
    images: [
      { src: "wheels/plain-200-brown", spin: false },
      { src: "wheels/plain-150-green", spin: false },
    ],
  },
  {
    id: "straight-wheel",
    n: "05",
    group: "Resin bonded",
    name: "Straight Wheels",
    short: "Straight",
    aka: "Thick resin bonded wheels for bench, pedestal and tool-room grinding.",
    description:
      "FIRETECH straight wheels are thick, resin bonded wheels for bench and pedestal grinders, tool rooms and stainless steel work, made to EN 12413.",
    materialsLabel: "",
    materials: [],
    featuresLabel: "Features",
    features: ["Thick, rigid resin bonded body", "Consistent grain structure", "EN 12413 compliant", "Made in India"],
    applicationsLabel: "Applications",
    applications: ["Bench grinding", "Pedestal grinding", "Tool sharpening", "Stainless steel"],
    reinforcement: "",
    sizeNote: "",
    href: "/products/straight-wheels",
    family: "straight-wheels",
    stage: [
      { src: "wheels/cutoff-200-brown", spin: true },
      { src: "wheels/cutoff-100-green", spin: true },
      { src: "wheels/cutoff-63-brown", spin: true },
    ],
    images: [
      { src: "wheels/cutoff-200-brown", spin: false },
      { src: "wheels/cutoff-100-green", spin: false },
    ],
  },
  {
    id: "swing-frame",
    n: "06",
    group: "Grinding",
    name: "Swing Frame Grinding Wheels",
    short: "Swing Frame",
    aka: "Heavy-duty wheels for swing frame grinders in foundries and fabrication shops.",
    description:
      "FIRETECH swing frame grinding wheels are engineered for heavy-duty grinding in foundries, metalworking and large-scale manufacturing. They deliver high stock removal and long wheel life on swing frame grinders, with reduced vibration for smoother grinding of large, heavy parts.",
    materialsLabel: "",
    materials: [],
    featuresLabel: "Features",
    features: ["High material removal rate", "Reduced vibration", "Extended wheel life", "EN 12413 compliant"],
    applicationsLabel: "Applications",
    applications: [
      "Heavy stock removal",
      "Shaping and finishing",
      "Foundry operations",
      "Structural steel fabrication",
      "Mold and die manufacturing",
      "Weld preparation and post-weld grinding",
    ],
    reinforcement: "",
    sizeNote: "",
    href: "/products/swing-frame-grinding-wheels",
    family: "swing-frame-grinding-wheels",
    stage: [
      { src: "wheels/swing-400-brown", spin: true },
      { src: "wheels/swing-300-green", spin: true },
    ],
    images: [
      { src: "wheels/swing-400-brown", spin: false },
      { src: "wheels/swing-300-green", spin: false },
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

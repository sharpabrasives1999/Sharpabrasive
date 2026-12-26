export type CatalogImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Drawn at an angle so the side of the wheel is visible: the line-up slides it in without spinning and labels its thickness. */
  angled?: boolean;
};

export type CatalogSku = {
  slug: string;
  family: string;
  name: string;
  shortName: string;
  size: string;
  diameter: string;
  thickness: string;
  bore: string;
  spec: string;
  maxRpm: string;
  maxSpeed: string;
  machine: string;
  summary: string;
  details: string;
  keywords: string[];
  images: CatalogImage[];
  /** Show this wheel in the family line-up. If no size in a family sets it, the line-up picks one per diameter. */
  lineup?: boolean;
};

export type CatalogFamily = {
  slug: string;
  n: string;
  name: string;
  short: string;
  title: string;
  description: string;
  keywords: string[];
  applications: string[];
  materials: string[];
  image: CatalogImage;
};

export const families: CatalogFamily[] = [
  {
    slug: "chop-saw-cutting-wheels",
    n: "01",
    name: "Chop Saw Cutting Wheels",
    short: "Chop Saw",
    title: "FIRETECH Chop Saw Cutting Wheels | 305 mm, 355 mm and 400 mm",
    description:
      "FIRETECH chop saw cutting wheels from Sharp Abrasives for stationary cut-off machines. Resin bonded cutting discs in 305 mm (12 inch), 355 mm (14 inch) and 400 mm (16 inch), 80 m/s, EN 12413, made in India.",
    keywords: [
      "chop saw cutting wheel",
      "chop saw wheel",
      "14 inch cutting wheel",
      "355mm chop saw wheel",
      "12 inch cutting wheel",
      "400mm cutting wheel",
      "16 inch cutting wheel",
      "305mm cutting wheel",
      "cut off wheel for chop saw",
      "Type 41 cutting wheel",
      "FIRETECH chop saw wheel",
    ],
    applications: ["Stationary chop saw cutting", "Metal section cutting", "Pipe and bar cutting"],
    materials: ["Mild steel", "Structural steel", "Metal sections"],
    image: {
      src: "/assets/wheels/chop-400x4-black.webp",
      alt: "FIRETECH 400 x 4 x 25.4 mm chop saw cutting wheel",
      width: 900,
      height: 900,
    },
  },
  {
    slug: "cutting-wheels",
    n: "02",
    name: "Reinforced Cutting Wheels",
    short: "Cutting",
    title: "FIRETECH Reinforced Cutting Wheels | Angle Grinder Cut Off Discs",
    description:
      "FIRETECH reinforced cutting wheels for angle grinders. Resin bonded cut off discs from 100 mm to 250 mm for mild steel and stainless steel, EN 12413, made in India.",
    keywords: [
      "cutting wheel",
      "cut off wheel",
      "angle grinder cutting disc",
      "reinforced cutting wheel",
      "thin cutting wheel",
      "inox cutting wheel",
      "4 inch cutting wheel",
      "5 inch cutting wheel",
      "7 inch cutting wheel",
      "9 inch cutting wheel",
      "FIRETECH cutting wheel",
    ],
    applications: ["Mild Steel (MS)", "Stainless Steel (SS)", "Alloy Steel"],
    materials: ["Mild Steel (MS)", "Stainless Steel (SS)", "Alloy Steel"],
    image: {
      src: "/assets/wheels/rc-250x1-5-darkbrown.webp",
      alt: "FIRETECH 250 x 1.5 x 31.75 mm reinforced cutting wheel",
      width: 900,
      height: 900,
    },
  },
  {
    slug: "depressed-centre-grinding-wheels",
    n: "03",
    name: "Depressed Centre Grinding Wheels",
    short: "DC Wheel",
    title: "FIRETECH Depressed Centre Grinding Wheels | DC Wheels Type 27",
    description:
      "FIRETECH depressed centre grinding wheels, Type 27 DC wheels for angle grinders. Sizes from 100 mm to 230 mm for weld grinding, surface grinding and edge preparation.",
    keywords: [
      "depressed centre grinding wheel",
      "DC wheel",
      "DC grinding wheel",
      "Type 27 grinding wheel",
      "180mm grinding wheel",
      "7 inch DC wheel",
      "angle grinder grinding disc",
      "weld grinding wheel",
      "FIRETECH DC wheel",
    ],
    applications: ["Weld grinding", "Surface grinding", "Edge preparation"],
    materials: ["Cast Iron (CI)", "Mild Steel", "Structural Steel"],
    image: {
      src: "/assets/wheels/dc-230x7-black.webp",
      alt: "FIRETECH 230 x 7 x 22.23 mm depressed centre grinding wheel, Type 27",
      width: 900,
      height: 900,
    },
  },
  {
    slug: "plain-grinding-wheels",
    n: "04",
    name: "Plain Cut-Off Wheels",
    short: "Plain Cut-Off",
    title: "FIRETECH Plain Cut-Off Wheels | 150 mm and 200 mm, 1.6 mm Thin",
    description:
      "FIRETECH plain cut-off wheels from Sharp Abrasives: thin 1.6 mm resinoid bonded wheels in 150 mm and 200 mm with a 31.75 mm bore, A60PBN. For clean, narrow cuts. Made in India.",
    keywords: [
      "plain cut-off wheel",
      "thin cutting wheel",
      "1.6 mm cut-off wheel",
      "150mm cut-off wheel",
      "200mm cut-off wheel",
      "resinoid bonded cut-off wheel",
      "A60PBN",
      "FIRETECH cut-off wheel",
    ],
    applications: ["Metal cutting", "Thin, narrow cuts"],
    materials: ["Metal"],
    image: {
      src: "/assets/wheels/plain-200x1-6-black.webp",
      alt: "FIRETECH 200 x 1.6 x 31.75 mm plain cut-off wheel, A60PBN",
      width: 900,
      height: 900,
    },
  },
  {
    slug: "straight-wheels",
    n: "05",
    name: "Straight Wheels (Plain Wheels)",
    short: "Straight",
    title: "FIRETECH Straight Wheels (Plain Wheels) | 63 mm to 200 mm",
    description:
      "FIRETECH straight wheels, also called plain wheels, from Sharp Abrasives: thick resin bonded wheels in 200 x 25, 150 x 25, 100 x 6 and 63 x 20 mm for bench and pedestal grinders. EN 12413, made in India.",
    keywords: [
      "straight wheel",
      "straight grinding wheel for bench grinder",
      "bench grinder wheel",
      "200mm bench grinding wheel",
      "100mm grinding wheel",
      "63mm grinding wheel",
      "resin bonded straight wheel",
      "pedestal grinder wheel",
      "FIRETECH straight wheel",
    ],
    applications: ["Bench grinding", "Pedestal grinding", "Tool sharpening", "Stainless steel"],
    materials: ["Steel", "Stainless steel"],
    image: {
      src: "/assets/wheels/straight-200x25.webp",
      alt: "FIRETECH 200 x 25 x 31.75 mm straight wheel",
      width: 900,
      height: 900,
    },
  },
  {
    slug: "swing-frame-grinding-wheels",
    n: "06",
    name: "Swing Frame Grinding Wheels",
    short: "Swing Frame",
    title: "FIRETECH Swing Frame Grinding Wheels | 300 mm and 400 mm",
    description:
      "FIRETECH swing frame grinding wheels from Sharp Abrasives for heavy-duty grinding in foundries and fabrication. Resin bonded, 300 mm and 400 mm, EN 12413, made in India.",
    keywords: [
      "swing frame grinding wheel",
      "swing frame wheel",
      "foundry grinding wheel",
      "300mm swing frame wheel",
      "400mm swing frame wheel",
      "heavy duty grinding wheel",
      "FIRETECH swing frame wheel",
    ],
    applications: [
      "Heavy stock removal",
      "Shaping and finishing",
      "Foundry operations",
      "Structural steel fabrication",
      "Mold and die manufacturing",
      "Weld preparation and post-weld grinding",
    ],
    materials: ["Castings", "Structural steel", "Welds"],
    image: {
      src: "/assets/wheels/swing-400x65.webp",
      alt: "FIRETECH 400 x 65 x 152.4 mm swing frame grinding wheel",
      width: 900,
      height: 900,
    },
  },
];

export const skus: CatalogSku[] = [
  {
    slug: "305x1-5x25-4",
    family: "chop-saw-cutting-wheels",
    name: "FIRETECH Chop Saw Cutting Wheel 305 x 1.5 x 25.4 mm",
    shortName: "305 x 1.5 x 25.4 mm",
    size: "305 x 1.5 x 25.4 mm",
    diameter: "305 mm",
    thickness: "1.5 mm",
    bore: "25.4 mm",
    spec: "T 01/41 WA36R BF-S",
    maxRpm: "5000",
    maxSpeed: "80 m/s",
    machine: "12 inch stationary chop saw",
    summary:
      "12 inch FIRETECH chop saw cutting wheel in brown, 305 x 1.5 x 25.4 mm, T 01/41 WA36R BF-S. 80 m/s, maximum 5000 RPM.",
    details:
      "The label marks Cutting Disc, Size 305 x 1.5 x 25.4 mm, T 01/41 WA36R BF-S, 80 m/s, Max RPM 5000. ISO 9001:2015, EN 12413, Make in India.",
    keywords: ["305mm cutting wheel", "12 inch chop saw wheel", "305 x 1.5 cutting disc", "thin chop saw wheel"],
    images: [
      {
        src: "/assets/wheels/chop-305x1-5-brown.webp",
        alt: "FIRETECH chop saw cutting wheel 305 x 1.5 x 25.4 mm, brown",
        width: 900,
        height: 900,
      },
    ],
  },
  {
    slug: "305x2x25-4",
    family: "chop-saw-cutting-wheels",
    name: "FIRETECH Chop Saw Cutting Wheel 305 x 2.0 x 25.4 mm",
    shortName: "305 x 2.0 x 25.4 mm",
    size: "305 x 2.0 x 25.4 mm",
    diameter: "305 mm",
    thickness: "2.0 mm",
    bore: "25.4 mm",
    spec: "T 01/41 WA36R BF-S",
    maxRpm: "5000",
    maxSpeed: "80 m/s",
    machine: "12 inch stationary chop saw",
    summary:
      "12 inch FIRETECH chop saw cutting wheel in brown, 305 x 2.0 x 25.4 mm, T 01/41 WA36R BF-S. 80 m/s, maximum 5000 RPM.",
    details:
      "The label marks Cutting Disc, Size 305 x 2.0 x 25.4 mm, T 01/41 WA36R BF-S, 80 m/s, Max RPM 5000. ISO 9001:2015, EN 12413, Make in India.",
    keywords: ["305mm cutting wheel", "12 inch chop saw wheel", "305 x 2 cutting disc", "305 x 2 x 25.4"],
    images: [
      {
        src: "/assets/wheels/chop-305x2-brown.webp",
        alt: "FIRETECH chop saw cutting wheel 305 x 2.0 x 25.4 mm, brown",
        width: 900,
        height: 900,
      },
    ],
    lineup: true,
  },
  {
    slug: "305x3x25-4",
    family: "chop-saw-cutting-wheels",
    name: "FIRETECH Chop Saw Cutting Wheel 305 x 3.0 x 25.4 mm",
    shortName: "305 x 3.0 x 25.4 mm",
    size: "305 x 3.0 x 25.4 mm",
    diameter: "305 mm",
    thickness: "3.0 mm",
    bore: "25.4 mm",
    spec: "T-01/41 WA30R BF-S",
    maxRpm: "5000",
    maxSpeed: "80 m/s",
    machine: "12 inch stationary chop saw",
    summary:
      "12 inch FIRETECH chop saw cutting wheel in brown, 305 x 3.0 x 25.4 mm, T-01/41 WA30R BF-S. 80 m/s, maximum 5000 RPM.",
    details:
      "The label marks Cutting Disc, Size 305 x 3.0 x 25.4 mm, T-01/41 WA30R BF-S, 80 m/s, Max RPM 5000. ISO 9001:2015, EN 12413, Make in India.",
    keywords: ["305mm chop saw wheel", "12 inch cutting wheel", "305 x 3 cutting disc"],
    images: [
      {
        src: "/assets/wheels/chop-305x3-brown.webp",
        alt: "FIRETECH chop saw cutting wheel 305 x 3.0 x 25.4 mm, brown",
        width: 900,
        height: 900,
      },
    ],
  },
  {
    slug: "355x2x25-4",
    family: "chop-saw-cutting-wheels",
    name: "FIRETECH Chop Saw Cutting Wheel 355 x 2 x 25.4 mm Black",
    shortName: "355 x 2 x 25.4 mm Black",
    size: "355 x 2 x 25.4 mm",
    diameter: "355 mm",
    thickness: "2 mm",
    bore: "25.4 mm",
    spec: "As marked on the wheel",
    maxRpm: "As marked on the wheel",
    maxSpeed: "As marked",
    machine: "14 inch stationary chop saw",
    summary:
      "14 inch FIRETECH chop saw cutting wheel in black, 355 x 2 x 25.4 mm. Photo shows the 2.8 mm black wheel.",
    details:
      "Size 355 x 2 x 25.4 mm, black. Always follow the maximum RPM marked on the wheel and use a safety guard.",
    keywords: ["355mm chop saw wheel", "14 inch cutting wheel", "355 x 2 cutting disc", "black chop saw wheel"],
    images: [
      {
        src: "/assets/wheels/chop-355x2-8-black.webp",
        alt: "FIRETECH black 355 mm chop saw cutting wheel, 2.8 mm version shown",
        width: 900,
        height: 900,
      },
    ],
  },
  {
    slug: "355x2-5x25-4-brown",
    family: "chop-saw-cutting-wheels",
    name: "FIRETECH Chop Saw Cutting Wheel 355 x 2.5 x 25.4 mm Brown",
    shortName: "355 x 2.5 x 25.4 mm Brown",
    size: "355 x 2.5 x 25.4 mm",
    diameter: "355 mm",
    thickness: "2.5 mm",
    bore: "25.4 mm",
    spec: "T-01/41 WA36R BF-S",
    maxRpm: "4400",
    maxSpeed: "80 m/s",
    machine: "14 inch stationary chop saw",
    summary:
      "14 inch FIRETECH chop saw cutting wheel in brown, 355 x 2.5 x 25.4 mm, T-01/41 WA36R BF-S. 80 m/s, maximum 4400 RPM.",
    details:
      "The label marks Cutting Disc, Size 355 x 2.5 x 25.4 mm, T-01/41 WA36R BF-S, 80 m/s, Max RPM 4400. ISO 9001:2015, EN 12413, Make in India.",
    keywords: ["355mm chop saw wheel", "14 inch cutting wheel", "355 x 2.5 cutting disc", "brown chop saw wheel"],
    images: [
      {
        src: "/assets/wheels/chop-355x2-5-brown.webp",
        alt: "FIRETECH chop saw cutting wheel 355 x 2.5 x 25.4 mm, brown",
        width: 900,
        height: 900,
      },
    ],
  },
  {
    slug: "355x2-5x25-4",
    family: "chop-saw-cutting-wheels",
    name: "FIRETECH Chop Saw Cutting Wheel 355 x 2.5 x 25.4 mm Green",
    shortName: "355 x 2.5 x 25.4 mm Green",
    size: "355 x 2.5 x 25.4 mm",
    diameter: "355 mm",
    thickness: "2.5 mm",
    bore: "25.4 mm",
    spec: "T-01/41 WA36R BF-S",
    maxRpm: "4400",
    maxSpeed: "80 m/s",
    machine: "14 inch stationary chop saw",
    summary:
      "14 inch FIRETECH chop saw cutting wheel in green, 355 x 2.5 x 25.4 mm, T-01/41 WA36R BF-S. 80 m/s, maximum 4400 RPM.",
    details:
      "The label marks Cutting Disc, Size 355 x 2.5 x 25.4 mm, T-01/41 WA36R BF-S, 80 m/s, Max RPM 4400. ISO 9001:2015, EN 12413, Make in India.",
    keywords: ["355mm chop saw wheel", "14 inch cutting wheel", "355 x 2.5 cutting disc", "green chop saw wheel"],
    images: [
      {
        src: "/assets/wheels/chop-355x2-5-green.webp",
        alt: "FIRETECH chop saw cutting wheel 355 x 2.5 x 25.4 mm, green",
        width: 900,
        height: 900,
      },
    ],
    lineup: true,
  },
  {
    slug: "355x2-8x25-4",
    family: "chop-saw-cutting-wheels",
    name: "FIRETECH Chop Saw Cutting Wheel 355 x 2.8 x 25.4 mm",
    shortName: "355 x 2.8 x 25.4 mm",
    size: "355 x 2.8 x 25.4 mm",
    diameter: "355 mm",
    thickness: "2.8 mm",
    bore: "25.4 mm",
    spec: "T-41 A30R BF-S (FIRETECH Super)",
    maxRpm: "4400",
    maxSpeed: "80 m/s",
    machine: "14 inch stationary chop saw",
    summary:
      "14 inch FIRETECH Super chop saw cutting wheel in black, 355 x 2.8 x 25.4 mm, T-41 A30R BF-S. 80 m/s, maximum 4400 RPM.",
    details:
      "The label marks FIRETECH Super, Cutting Disc, Size 355 x 2.8 x 25.4 mm, T-41 A30R BF-S, 80 m/s, Max RPM 4400. ISO 9001:2015, EN 12413, Make in India.",
    keywords: ["FIRETECH Super", "355 x 2.8 cutting wheel", "14 inch chop saw wheel", "355mm cutting disc"],
    images: [
      {
        src: "/assets/wheels/chop-355x2-8-black.webp",
        alt: "FIRETECH Super chop saw cutting wheel 355 x 2.8 x 25.4 mm, black",
        width: 900,
        height: 900,
      },
    ],
  },
  {
    slug: "355x3x25-4",
    family: "chop-saw-cutting-wheels",
    name: "FIRETECH Chop Saw Cutting Wheel 355 x 3.0 x 25.4 mm",
    shortName: "355 x 3.0 x 25.4 mm",
    size: "355 x 3.0 x 25.4 mm",
    diameter: "355 mm",
    thickness: "3.0 mm",
    bore: "25.4 mm",
    spec: "T41 A36R BF",
    maxRpm: "4400",
    maxSpeed: "80 m/s",
    machine: "14 inch stationary chop saw",
    summary:
      "14 inch FIRETECH chop saw cutting wheel in brown, 355 x 3.0 x 25.4 mm, T41 A36R BF. 80 m/s, maximum 4400 RPM.",
    details:
      "The label marks Cutting Disc, Size 355 x 3.0 x 25.4 mm, T41 A36R BF, 80 m/s, Max RPM 4400. ISO 9001:2015, EN 12413, Make in India. Use a safety guard as per the machine manufacturer's instructions.",
    keywords: ["355 x 3 cutting wheel", "14 inch chop saw wheel", "355mm cutting disc", "heavy duty chop saw wheel"],
    images: [
      {
        src: "/assets/wheels/chop-355x3-brown.webp",
        alt: "FIRETECH chop saw cutting wheel 355 x 3.0 x 25.4 mm, brown",
        width: 900,
        height: 900,
      },
    ],
  },
  {
    slug: "400x4x25-4",
    family: "chop-saw-cutting-wheels",
    name: "FIRETECH Chop Saw Cutting Wheel 400 x 4 x 25.4 mm",
    shortName: "400 x 4 x 25.4 mm",
    size: "400 x 4 x 25.4 mm",
    diameter: "400 mm",
    thickness: "4 mm",
    bore: "25.4 mm",
    spec: "As marked on the wheel",
    maxRpm: "3750",
    maxSpeed: "80 m/s",
    machine: "16 inch stationary chop saw",
    summary:
      "16 inch FIRETECH chop saw cutting wheel in black, 400 x 4 x 25.4 mm. 80 m/s, maximum 3750 RPM.",
    details:
      "The label marks Size 400 x 4 x 25.4 and maximum RPM 3750 for 400 mm (16 inch). ISO 9001:2015, EN 12413. Always use a safety guard and wear eye protection.",
    keywords: ["400mm cutting wheel", "16 inch chop saw wheel", "400 x 4 cutting disc"],
    images: [
      {
        src: "/assets/wheels/chop-400x4-black.webp",
        alt: "FIRETECH chop saw cutting wheel 400 x 4 x 25.4 mm, black",
        width: 900,
        height: 900,
      },
    ],
    lineup: true,
  },
  {
    slug: "100x2x7",
    family: "cutting-wheels",
    name: "FIRETECH Reinforced Cutting Wheel 100 x 2 x 7 mm",
    shortName: "100 x 2 x 7 mm",
    size: "100 x 2 x 7 mm",
    diameter: "100 mm",
    thickness: "2 mm",
    bore: "7 mm",
    spec: "As marked on the wheel",
    maxRpm: "15300",
    maxSpeed: "As marked",
    machine: "Machine with a 7 mm spindle",
    summary:
      "4 inch FIRETECH reinforced cutting wheel, 100 x 2 x 7 mm. Black cut off disc, maximum RPM 15300, EN 12413.",
    details:
      "Size 100 x 2 x 7 mm, made to EN 12413. The RPM chart on the label lists the 100 mm reinforced wheel at 15300 maximum RPM.",
    keywords: ["100mm cutting wheel", "4 inch cutting wheel", "100 x 2 cut off wheel", "7mm bore cutting wheel"],
    images: [
      {
        src: "/assets/wheels/rc-100x2-black.webp",
        alt: "FIRETECH reinforced cutting wheel 100 x 2 x 7 mm, black",
        width: 900,
        height: 900,
      },
    ],
  },
  {
    slug: "107x1-2x16",
    family: "cutting-wheels",
    name: "FIRETECH Reinforced Cutting Wheel 107 x 1.2 x 16 mm",
    shortName: "107 x 1.2 x 16 mm",
    size: "107 x 1.2 x 16 mm",
    diameter: "107 mm",
    thickness: "1.2 mm",
    bore: "16 mm",
    spec: "T41 WA 46R BF",
    maxRpm: "15200",
    maxSpeed: "80 m/s",
    machine: "4 inch angle grinder",
    summary:
      "4 inch FIRETECH reinforced cutting wheel, 107 x 1.2 x 16 mm, Type 41. Thin cut off disc for angle grinders, maximum RPM 15200, EN 12413.",
    details:
      "Cutting disc marked Size 107 x 1.2 x 16 mm, T41 WA 46R BF, 80 m/s, maximum RPM 15200. Shown in brown and green.",
    keywords: ["107mm cutting wheel", "4 inch cutting wheel", "107 x 1.2 cut off wheel", "thin cutting disc"],
    images: [
      {
        src: "/assets/wheels/rc-107-brown.webp",
        alt: "FIRETECH reinforced cutting wheel 107 x 1.2 x 16 mm, brown disc",
        width: 900,
        height: 900,
      },
      {
        src: "/assets/wheels/rc-107-green.webp",
        alt: "FIRETECH reinforced cutting wheel 107 x 1.2 x 16 mm, green disc",
        width: 900,
        height: 900,
      },
    ],
    lineup: true,
  },
  {
    slug: "125x1-2x22-23",
    family: "cutting-wheels",
    name: "FIRETECH Reinforced Cutting Wheel 125 x 1.2 x 22.23 mm",
    shortName: "125 x 1.2 x 22.23 mm",
    size: "125 x 1.2 x 22.23 mm",
    diameter: "125 mm",
    thickness: "1.2 mm",
    bore: "22.23 mm",
    spec: "As marked on the wheel",
    maxRpm: "11000",
    maxSpeed: "As marked",
    machine: "5 inch angle grinder",
    summary:
      "5 inch FIRETECH reinforced cutting wheel, 125 x 1.2 x 22.23 mm. Thin green cut off disc for angle grinders, maximum RPM 11000, EN 12413.",
    details:
      "Marked Size 125 x 1.2 x 22.23, maximum R.P.M. 11000, EN 12413 standard.",
    keywords: ["125mm cutting wheel", "5 inch cutting wheel", "125 x 1.2 cut off wheel", "inox cutting wheel"],
    images: [
      {
        src: "/assets/wheels/rc-125-green.webp",
        alt: "FIRETECH reinforced cutting wheel 125 x 1.2 x 22.23 mm, green disc",
        width: 900,
        height: 900,
      },
    ],
  },
  {
    slug: "180x3x22-23",
    family: "cutting-wheels",
    name: "FIRETECH Reinforced Cutting Wheel 180 x 3 x 22.23 mm",
    shortName: "180 x 3 x 22.23 mm",
    size: "180 x 3 x 22.23 mm",
    diameter: "180 mm",
    thickness: "3 mm",
    bore: "22.23 mm",
    spec: "As marked on the wheel",
    maxRpm: "8500",
    maxSpeed: "As marked",
    machine: "7 inch angle grinder",
    summary:
      "7 inch FIRETECH reinforced cutting wheel, 180 x 3 x 22.23 mm. Cut off disc for angle grinders, maximum RPM 8500, EN 12413.",
    details:
      "Marked Size 180 x 3 x 22.23. The RPM chart on the label lists 180 mm (7 inch) at 8500 maximum RPM.",
    keywords: ["180mm cutting wheel", "7 inch cutting wheel", "180 x 3 cut off wheel"],
    images: [
      {
        src: "/assets/wheels/rc-180x3-black.webp",
        alt: "FIRETECH reinforced cutting wheel 180 x 3 x 22.23 mm, black",
        width: 900,
        height: 900,
      },
    ],
    lineup: true,
  },
  {
    slug: "230x1-5x22-23",
    family: "cutting-wheels",
    name: "FIRETECH Reinforced Cutting Wheel 230 x 1.5 x 22.23 mm",
    shortName: "230 x 1.5 x 22.23 mm",
    size: "230 x 1.5 x 22.23 mm",
    diameter: "230 mm",
    thickness: "1.5 mm",
    bore: "22.23 mm",
    spec: "As marked on the wheel",
    maxRpm: "6500",
    maxSpeed: "As marked",
    machine: "9 inch angle grinder",
    summary:
      "9 inch FIRETECH reinforced cutting wheel, 230 x 1.5 x 22.23 mm. Thin cut off disc for large angle grinders, maximum RPM 6500, EN 12413.",
    details:
      "Marked Size 230 x 1.5 x 22.23. The RPM chart on the label lists 230 mm (9 inch) at 6500 maximum RPM.",
    keywords: ["230mm cutting wheel", "9 inch cutting wheel", "230 x 1.5 cut off wheel"],
    images: [
      {
        src: "/assets/wheels/rc-230x1-5-black.webp",
        alt: "FIRETECH reinforced cutting wheel 230 x 1.5 x 22.23 mm, black",
        width: 900,
        height: 900,
      },
    ],
  },
  {
    slug: "250x1-5x31-75",
    family: "cutting-wheels",
    name: "FIRETECH Reinforced Cutting Wheel 250 x 1.5 x 31.75 mm",
    shortName: "250 x 1.5 x 31.75 mm",
    size: "250 x 1.5 x 31.75 mm",
    diameter: "250 mm",
    thickness: "1.5 mm",
    bore: "31.75 mm",
    spec: "As marked on the wheel",
    maxRpm: "5000",
    maxSpeed: "As marked",
    machine: "10 inch angle grinder",
    summary:
      "10 inch FIRETECH reinforced cutting wheel, 250 x 1.5 x 31.75 mm. Thin cut off disc, maximum RPM 5000, EN 12413.",
    details:
      "Size 250 x 1.5 x 31.75 mm, made to EN 12413. The RPM chart on the label lists 250 mm (10 inch) at 5000 maximum RPM.",
    keywords: ["250mm cutting wheel", "10 inch cutting wheel", "250 x 1.5 cut off wheel"],
    images: [
      {
        src: "/assets/wheels/rc-250x1-5-darkbrown.webp",
        alt: "FIRETECH reinforced cutting wheel 250 x 1.5 x 31.75 mm, brown",
        width: 900,
        height: 900,
      },
    ],
    lineup: true,
  },
  {
    slug: "100x4x16",
    family: "depressed-centre-grinding-wheels",
    name: "FIRETECH DC Grinding Wheel 100 x 4 x 16 mm",
    shortName: "100 x 4 x 16 mm",
    size: "100 x 4 x 16 mm",
    diameter: "100 mm",
    thickness: "4 mm",
    bore: "16 mm",
    spec: "T27-A24T BF",
    maxRpm: "15300",
    maxSpeed: "80 m/s",
    machine: "4 inch angle grinder",
    summary:
      "FIRETECH depressed centre grinding wheel, 100 x 4 x 16 mm, Type 27. DC wheel for weld grinding and surface grinding, EN 12413.",
    details:
      "Yellow label grinding disc marked Size 100 x 6 x 16 mm and 100 x 4 x 16 mm, T27-A24T BF, 80 m/s, maximum RPM 15300.",
    keywords: ["100mm DC wheel", "4 inch grinding wheel", "100 x 4 depressed centre wheel"],
    images: [
      {
        src: "/assets/wheels/dc-100x6-yellow.webp",
        alt: "FIRETECH depressed centre grinding wheel 100 x 4 x 16 mm, yellow label",
        width: 900,
        height: 900,
      },
    ],
  },
  {
    slug: "100x6x16",
    family: "depressed-centre-grinding-wheels",
    name: "FIRETECH DC Grinding Wheel 100 x 6 x 16 mm",
    shortName: "100 x 6 x 16 mm",
    size: "100 x 6 x 16 mm",
    diameter: "100 mm",
    thickness: "6 mm",
    bore: "16 mm",
    spec: "T27-A24T BF",
    maxRpm: "15300",
    maxSpeed: "80 m/s",
    machine: "4 inch angle grinder",
    summary:
      "FIRETECH depressed centre grinding wheel, 100 x 6 x 16 mm, Type 27. DC wheel for weld grinding and surface grinding, EN 12413.",
    details:
      "Yellow label grinding disc marked Size 100 x 6 x 16 mm and 100 x 4 x 16 mm, T27-A24T BF, 80 m/s, maximum RPM 15300.",
    keywords: ["100mm DC wheel", "4 inch grinding wheel", "100 x 6 depressed centre wheel"],
    images: [
      {
        src: "/assets/wheels/dc-100x6-yellow.webp",
        alt: "FIRETECH depressed centre grinding wheel 100 x 6 x 16 mm, yellow label",
        width: 900,
        height: 900,
      },
    ],
  },
  {
    slug: "125x6x22-23",
    family: "depressed-centre-grinding-wheels",
    name: "FIRETECH DC Grinding Wheel 125 x 6 x 22.23 mm",
    shortName: "125 x 6 x 22.23 mm",
    size: "125 x 6 x 22.23 mm",
    diameter: "125 mm",
    thickness: "6 mm",
    bore: "22.23 mm",
    spec: "A 24 R BF4 TYPE 27",
    maxRpm: "11000",
    maxSpeed: "80 m/s",
    machine: "5 inch angle grinder",
    summary:
      "FIRETECH Type 27 depressed centre grinding wheel, 125 x 6 x 22.23 mm. DC wheel for angle grinders, maximum 11000 rpm, EN 12413.",
    details:
      "Marked Size 125 x 6 x 22.23, A 24 R BF4 TYPE 27. Maximum operating speed 11,000 r.p.m. and 80 m/s.",
    keywords: ["125mm DC wheel", "5 inch grinding wheel", "125 x 6 depressed centre wheel"],
    images: [
      {
        src: "/assets/wheels/dc-125x6-silver.webp",
        alt: "FIRETECH Type 27 depressed centre grinding wheel 125 x 6 x 22.23 mm",
        width: 900,
        height: 900,
      },
    ],
    lineup: true,
  },
  {
    slug: "180x6x22-23",
    family: "depressed-centre-grinding-wheels",
    name: "FIRETECH DC Grinding Wheel 180 x 6 x 22.23 mm",
    shortName: "180 x 6 x 22.23 mm",
    size: "180 x 6 x 22.23 mm",
    diameter: "180 mm",
    thickness: "6 mm",
    bore: "22.23 mm",
    spec: "T27-A 24T BF / A 24 R BS4 Long Life",
    maxRpm: "8500",
    maxSpeed: "80 m/s",
    machine: "7 inch angle grinder",
    summary:
      "7 inch FIRETECH depressed centre grinding wheel, 180 x 6 x 22.23 mm, Type 27. Available with the yellow grinding disc label or as the Long Life A 24 R BS4 wheel, maximum RPM 8500.",
    details:
      "Yellow label grinding disc marked Size 180 x 6 x 22.23 mm, T27-A 24T BF, 80 m/s, maximum RPM 8500. Long Life wheel marked Size 180 x 6 x 22.23, A 24 R BS4, with maximum RPM 8500 for 180 mm (7 inch).",
    keywords: ["180mm DC wheel", "7 inch grinding wheel", "180 x 6 depressed centre wheel", "long life DC wheel"],
    images: [
      {
        src: "/assets/wheels/dc-180x6-yellow.webp",
        alt: "FIRETECH depressed centre grinding wheel 180 x 6 x 22.23 mm, yellow label, T27-A 24T BF",
        width: 900,
        height: 900,
      },
      {
        src: "/assets/wheels/dc-180x6-longlife-green.webp",
        alt: "FIRETECH Long Life depressed centre grinding wheel 180 x 6 x 22.23 mm, A 24 R BS4",
        width: 900,
        height: 900,
      },
    ],
    lineup: true,
  },
  {
    slug: "180x7x22-23",
    family: "depressed-centre-grinding-wheels",
    name: "FIRETECH DC Grinding Wheel 180 x 7 x 22.23 mm",
    shortName: "180 x 7 x 22.23 mm",
    size: "180 x 7 x 22.23 mm",
    diameter: "180 mm",
    thickness: "7 mm",
    bore: "22.23 mm",
    spec: "A 24T BF TYPE 27",
    maxRpm: "8500",
    maxSpeed: "As marked",
    machine: "7 inch angle grinder",
    summary:
      "FIRETECH 180 x 7 x 22.23 mm depressed centre grinding wheel, Type 27. DC wheel for weld grinding and stock removal, maximum RPM 8500.",
    details:
      "Marked Size 180 x 7 x 22.23, A 24T BF TYPE 27. The RPM chart on the label lists 180 mm (7 inch) at 8500 maximum RPM.",
    keywords: ["180 x 7 DC wheel", "180mm grinding wheel", "7 inch DC grinding disc"],
    images: [
      {
        src: "/assets/wheels/dc-180x7-black.webp",
        alt: "FIRETECH depressed centre grinding wheel 180 x 7 x 22.23 mm, A 24T BF Type 27",
        width: 900,
        height: 900,
      },
    ],
  },
  {
    slug: "230x7x22-23",
    family: "depressed-centre-grinding-wheels",
    name: "FIRETECH DC Grinding Wheel 230 x 7 x 22.23 mm",
    shortName: "230 x 7 x 22.23 mm",
    size: "230 x 7 x 22.23 mm",
    diameter: "230 mm",
    thickness: "7 mm",
    bore: "22.23 mm",
    spec: "A 24T BF TYPE 27",
    maxRpm: "6500",
    maxSpeed: "As marked",
    machine: "9 inch angle grinder",
    summary:
      "9 inch FIRETECH depressed centre grinding wheel, 230 x 7 x 22.23 mm, Type 27. DC wheel for heavy grinding, maximum RPM 6500.",
    details:
      "Marked Size 230 x 7 x 22.23, A 24T BF TYPE 27. The RPM chart on the label lists 230 mm (9 inch) at 6500 maximum RPM.",
    keywords: ["230mm DC wheel", "9 inch grinding wheel", "230 x 7 depressed centre wheel"],
    images: [
      {
        src: "/assets/wheels/dc-230x7-black.webp",
        alt: "FIRETECH Type 27 depressed centre grinding wheel 230 x 7 x 22.23 mm",
        width: 900,
        height: 900,
      },
    ],
    lineup: true,
  },
  {
    slug: "200x1-6x31-75",
    family: "plain-grinding-wheels",
    name: "FIRETECH Plain Cut-Off Wheel 200 x 1.6 x 31.75 mm",
    shortName: "200 x 1.6 x 31.75 mm",
    size: "200 x 1.6 x 31.75 mm",
    diameter: "200 mm",
    thickness: "1.6 mm",
    bore: "31.75 mm",
    spec: "A60PBN",
    maxRpm: "As marked on the wheel",
    maxSpeed: "As marked",
    machine: "Cut-off machine with safety guard",
    summary:
      "FIRETECH plain cut-off wheel, 200 x 1.6 x 31.75 mm, specification A60PBN. Thin resinoid bonded wheel for clean, narrow cuts.",
    details:
      "Marked FIRETECH resinoid bonded grinding wheels, size 200 x 1.6 x 31.75, A60PBN. Always use a safety guard.",
    keywords: ["plain cut-off wheel", "200mm cut-off wheel", "200 x 1.6 cutting wheel", "A60PBN", "thin cutting wheel"],
    images: [
      {
        src: "/assets/wheels/plain-200x1-6-black.webp",
        alt: "FIRETECH plain cut-off wheel 200 x 1.6 x 31.75 mm, A60PBN",
        width: 900,
        height: 900,
      },
    ],
  },
  {
    slug: "150x1-6x31-75",
    family: "plain-grinding-wheels",
    name: "FIRETECH Plain Cut-Off Wheel 150 x 1.6 x 31.75 mm",
    shortName: "150 x 1.6 x 31.75 mm",
    size: "150 x 1.6 x 31.75 mm",
    diameter: "150 mm",
    thickness: "1.6 mm",
    bore: "31.75 mm",
    spec: "A60PBN",
    maxRpm: "As marked on the wheel",
    maxSpeed: "As marked",
    machine: "Cut-off machine with safety guard",
    summary:
      "FIRETECH plain cut-off wheel, 150 x 1.6 x 31.75 mm, specification A60PBN. Thin resinoid bonded wheel for clean, narrow cuts.",
    details:
      "Marked FIRETECH resinoid bonded grinding wheels, size 150 x 1.6 x 31.75, A60PBN. Always use a safety guard.",
    keywords: ["plain cut-off wheel", "150mm cut-off wheel", "150 x 1.6 cutting wheel", "A60PBN", "thin cutting wheel"],
    images: [
      {
        src: "/assets/wheels/plain-150x1-6-black.webp",
        alt: "FIRETECH plain cut-off wheel 150 x 1.6 x 31.75 mm, A60PBN",
        width: 900,
        height: 900,
      },
    ],
  },
  {
    slug: "63x20x9-53",
    family: "straight-wheels",
    name: "FIRETECH Straight Wheel (Plain Wheel) 63 x 20 x 9.53 mm",
    shortName: "63 x 20 x 9.53 mm",
    size: "63 x 20 x 9.53 mm",
    diameter: "63 mm",
    thickness: "20 mm",
    bore: "9.53 mm",
    spec: "A163R5BS4",
    maxRpm: "5800",
    maxSpeed: "As marked",
    machine: "Small grinder with safety guard",
    summary:
      "FIRETECH straight wheel (plain wheel), 63 x 20 x 9.53 mm, specification A163R5BS4. Maximum 5800 RPM.",
    details:
      "The label marks Size 63 x 20 x 9.53, A163R5BS4, Max. R.P.M. 5800 for 63 mm. ISO 9001:2015, EN 12413.",
    keywords: ["63mm grinding wheel", "63 x 20 wheel", "A163R5BS4", "small grinding wheel", "straight wheel"],
    images: [
      {
        src: "/assets/wheels/straight-63x20.webp",
        alt: "FIRETECH straight wheel (plain wheel) 63 x 20 x 9.53 mm, angled view showing the 20 mm thickness",
        width: 900,
        height: 900,
        angled: true,
      },
      {
        src: "/assets/wheels/straight-63x20-front.webp",
        alt: "FIRETECH straight wheel (plain wheel) 63 x 20 x 9.53 mm, front view",
        width: 900,
        height: 900,
      },
    ],
    lineup: true,
  },
  {
    slug: "100x6x16",
    family: "straight-wheels",
    name: "FIRETECH Straight Wheel (Plain Wheel) 100 x 6 x 16 mm",
    shortName: "100 x 6 x 16 mm",
    size: "100 x 6 x 16 mm",
    diameter: "100 mm",
    thickness: "6 mm",
    bore: "16 mm",
    spec: "As marked on the wheel",
    maxRpm: "8600",
    maxSpeed: "As marked",
    machine: "4 inch grinder with safety guard",
    summary:
      "FIRETECH straight wheel (plain wheel), 100 x 6 x 16 mm, for stainless steel cutting. Maximum 8600 RPM for the 100 mm resinoid wheel.",
    details:
      "The label marks Size 100X6X16, For stainless steel cutting (INOX), Maximum R.P.M. 8600 for the 100 mm resinoid wheel and 15300 for the 100 mm reinforced wheel. ISO 9001:2015, EN 12413. Always use a safety guard and wear eye protection.",
    keywords: ["100mm grinding wheel", "100 x 6 x 16 wheel", "stainless steel cutting wheel", "INOX wheel", "straight wheel"],
    images: [
      {
        src: "/assets/wheels/straight-100x6.webp",
        alt: "FIRETECH straight wheel (plain wheel) 100 x 6 x 16 mm, angled view showing the 6 mm thickness",
        width: 900,
        height: 900,
        angled: true,
      },
      {
        src: "/assets/wheels/straight-100x6-front.webp",
        alt: "FIRETECH straight wheel (plain wheel) 100 x 6 x 16 mm, front view",
        width: 900,
        height: 900,
      },
    ],
  },
  {
    slug: "150x25x16",
    family: "straight-wheels",
    name: "FIRETECH Straight Wheel (Plain Wheel) 150 x 25 x 16 mm",
    shortName: "150 x 25 x 16 mm",
    size: "150 x 25 x 16 mm",
    diameter: "150 mm",
    thickness: "25 mm",
    bore: "16 mm",
    spec: "As marked on the wheel",
    maxRpm: "6100",
    maxSpeed: "As marked",
    machine: "Bench or pedestal grinder with safety guard",
    summary:
      "FIRETECH straight wheel (plain wheel), 150 x 25 x 16 mm, maximum 6100 RPM. Thick resin bonded wheel for bench and pedestal grinding.",
    details:
      "Size 150 x 25 x 16 mm. The label marks Max. R.P.M. 6100, ISO 9001:2015 and EN 12413. Always use a safety guard and wear eye protection.",
    keywords: ["150mm bench grinding wheel", "150 x 25 grinding wheel", "6 inch bench grinder wheel", "straight wheel", "plain wheel"],
    images: [
      {
        src: "/assets/wheels/straight-150x25.webp",
        alt: "FIRETECH straight wheel (plain wheel) 150 x 25 x 16 mm, angled view showing the 25 mm thickness",
        width: 900,
        height: 900,
        angled: true,
      },
      {
        src: "/assets/wheels/straight-150x25-front.webp",
        alt: "FIRETECH straight wheel (plain wheel) 150 x 25 x 16 mm, front view",
        width: 900,
        height: 900,
      },
    ],
    lineup: true,
  },
  {
    slug: "200x25x31-75",
    family: "straight-wheels",
    name: "FIRETECH Straight Wheel (Plain Wheel) 200 x 25 x 31.75 mm",
    shortName: "200 x 25 x 31.75 mm",
    size: "200 x 25 x 31.75 mm",
    diameter: "200 mm",
    thickness: "25 mm",
    bore: "31.75 mm",
    spec: "As marked on the wheel",
    maxRpm: "3700",
    maxSpeed: "As marked",
    machine: "Bench or pedestal grinder with safety guard",
    summary:
      "FIRETECH straight wheel (plain wheel), 200 x 25 x 31.75 mm, maximum 3700 RPM. Thick resin bonded wheel for bench and pedestal grinding.",
    details:
      "The label marks Size 200 x 25 x 31.75 mm, Max. R.P.M. 3700, EN 12413:2019 and IS 551:2013. Do not use damaged or dropped wheels.",
    keywords: ["200mm bench grinding wheel", "200 x 25 grinding wheel", "8 inch bench grinder wheel", "straight wheel"],
    images: [
      {
        src: "/assets/wheels/straight-200x25.webp",
        alt: "FIRETECH straight wheel (plain wheel) 200 x 25 x 31.75 mm, angled view showing the 25 mm thickness",
        width: 900,
        height: 900,
        angled: true,
      },
      {
        src: "/assets/wheels/straight-200x25-front.webp",
        alt: "FIRETECH straight wheel (plain wheel) 200 x 25 x 31.75 mm, front view",
        width: 900,
        height: 900,
      },
    ],
    lineup: true,
  },
  {
    slug: "400x65x152-4",
    family: "swing-frame-grinding-wheels",
    name: "FIRETECH Swing Frame Grinding Wheel 400 x 65 x 152.4 mm",
    shortName: "400 x 65 x 152.4 mm",
    size: "400 x 65 x 152.4 mm",
    diameter: "400 mm",
    thickness: "65 mm",
    bore: "152.4 mm",
    spec: "As marked on the wheel",
    maxRpm: "2750",
    maxSpeed: "As marked",
    machine: "Swing frame grinder with safety guard",
    summary:
      "FIRETECH swing frame grinding wheel, 400 x 65 x 152.4 mm, maximum 2750 RPM. Large-bore resin bonded wheel for heavy-duty foundry and fabrication grinding.",
    details:
      "The label marks Size 400 x 65 x 152.4 mm, Max. R.P.M. 2750, ISO 9001:2015 and EN 12413. Always use a safety guard and wear eye protection. Do not use dropped or damaged wheels.",
    keywords: ["400mm swing frame wheel", "400 x 65 grinding wheel", "400 x 65 x 152.4", "large bore grinding wheel", "foundry grinding wheel", "swing frame grinding wheel"],
    images: [
      {
        src: "/assets/wheels/swing-400x65.webp",
        alt: "FIRETECH swing frame grinding wheel 400 x 65 x 152.4 mm, angled view showing the 65 mm thickness",
        width: 900,
        height: 900,
        angled: true,
      },
    ],
  },
  {
    slug: "300x40x31-75",
    family: "swing-frame-grinding-wheels",
    name: "FIRETECH Swing Frame Grinding Wheel 300 x 40 x 31.75 mm",
    shortName: "300 x 40 x 31.75 mm",
    size: "300 x 40 x 31.75 mm",
    diameter: "300 mm",
    thickness: "40 mm",
    bore: "31.75 mm",
    spec: "As marked on the wheel",
    maxRpm: "3700",
    maxSpeed: "As marked",
    machine: "Swing frame or pedestal grinder with safety guard",
    summary:
      "FIRETECH swing frame grinding wheel, 300 x 40 x 31.75 mm, maximum 3700 RPM. Resin bonded wheel for heavy stock removal.",
    details:
      "The label marks Size 300 x 40 x 31.75 mm, Max. R.P.M. 3700, ISO 9001:2015 and EN 12413. Do not use dropped or damaged wheels.",
    keywords: ["300mm swing frame wheel", "300 x 40 grinding wheel", "300 x 40 x 31.75", "swing frame grinding wheel"],
    images: [
      {
        src: "/assets/wheels/swing-300x40.webp",
        alt: "FIRETECH swing frame grinding wheel 300 x 40 x 31.75 mm, angled view showing the 40 mm thickness",
        width: 900,
        height: 900,
        angled: true,
      },
      {
        src: "/assets/wheels/swing-300x40-front.webp",
        alt: "FIRETECH swing frame grinding wheel 300 x 40 x 31.75 mm, front view",
        width: 900,
        height: 900,
      },
    ],
  },
];

export function getFamily(slug: string) {
  return families.find((family) => family.slug === slug);
}

export function getSku(family: string, slug: string) {
  return skus.find((sku) => sku.family === family && sku.slug === slug);
}

export function skusFor(family: string) {
  return skus.filter((sku) => sku.family === family);
}

export function skuPath(sku: CatalogSku) {
  return `/products/${sku.family}/${sku.slug}`;
}

export type CatalogImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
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
    title: "FIRETECH Chop Saw Cutting Wheels | 12 inch, 14 inch and 500 mm",
    description:
      "FIRETECH chop saw cutting wheels from Sharp Abrasives for stationary cut-off machines. Resin bonded cutting discs in 300 mm, 355 mm and 500 mm, EN 12413, made in India.",
    keywords: [
      "chop saw cutting wheel",
      "chop saw wheel",
      "14 inch cutting wheel",
      "355mm chop saw wheel",
      "12 inch cutting wheel",
      "500mm cutting wheel",
      "cut off wheel for chop saw",
      "Type 41 cutting wheel",
      "FIRETECH chop saw wheel",
    ],
    applications: ["Stationary chop saw cutting", "Metal section cutting", "Pipe and bar cutting"],
    materials: ["Mild steel", "Structural steel", "Metal sections"],
    image: {
      src: "/assets/products/chop-355.webp",
      alt: "FIRETECH 355 x 2.5 x 25.4 mm chop saw cutting wheel, front view",
      width: 1280,
      height: 1269,
    },
  },
  {
    slug: "cutting-wheels",
    n: "02",
    name: "Reinforced Cutting Wheels",
    short: "Cutting",
    title: "FIRETECH Reinforced Cutting Wheels | Angle Grinder Cut Off Discs",
    description:
      "FIRETECH reinforced cutting wheels for angle grinders. Resin bonded cut off discs from 107 mm to 250 mm for mild steel and stainless steel, EN 12413, made in India.",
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
      src: "/assets/products/cut-125-12-green.webp",
      alt: "FIRETECH 125 x 1.2 x 22.23 mm reinforced cutting wheel, green disc",
      width: 1024,
      height: 1024,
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
      src: "/assets/products/dc-180-yellow.webp",
      alt: "FIRETECH 180 x 7 x 22.23 mm depressed centre grinding wheel, Type 27",
      width: 1280,
      height: 1280,
    },
  },
  {
    slug: "plain-grinding-wheels",
    n: "04",
    name: "Plain Grinding Wheels",
    short: "Plain",
    title: "FIRETECH Plain Grinding Wheels | Straight Resin Bonded Wheels",
    description:
      "FIRETECH plain grinding wheels, also called straight grinding wheels, for general purpose grinding where accuracy and surface finish matter. Resin bonded, made in India.",
    keywords: [
      "plain grinding wheel",
      "straight grinding wheel",
      "Type 1 grinding wheel",
      "resin bonded grinding wheel",
      "resinoid grinding wheel",
      "bench grinding wheel",
      "FIRETECH plain wheel",
    ],
    applications: ["Surface grinding", "Tool sharpening", "Edge grinding"],
    materials: ["General purpose grinding"],
    image: {
      src: "/assets/products/plain-150.webp",
      alt: "FIRETECH 150 x 1.6 x 31.75 mm plain grinding wheel, A60PBN",
      width: 1241,
      height: 1159,
    },
  },
];

export const skus: CatalogSku[] = [
  {
    slug: "355x2-5x25-4",
    family: "chop-saw-cutting-wheels",
    name: "FIRETECH Chop Saw Cutting Wheel 355 x 2.5 x 25.4 mm",
    shortName: "355 x 2.5 x 25.4 mm",
    size: "355 x 2.5 x 25.4 mm",
    diameter: "355 mm",
    thickness: "2.5 mm",
    bore: "25.4 mm",
    spec: "T-01/41 WA36R BF-5",
    maxRpm: "4400",
    maxSpeed: "80 m/s",
    machine: "14 inch chop saw / stationary cut-off machine",
    summary:
      "14 inch FIRETECH chop saw cutting wheel, 355 x 2.5 x 25.4 mm, for stationary cut-off machines. Resin bonded, EN 12413, made in India by Sharp Abrasives.",
    details:
      "This FIRETECH cutting disc is marked 355 x 2.5 x 25.4 mm with specification T-01/41 WA36R BF-5. The label lists 80 m/s and a maximum speed of 4400 RPM. It is manufactured by Sharp Abrasives, Mumbai, India, under ISO 9001:2015 and EN 12413.",
    keywords: [
      "14 inch chop saw wheel",
      "355mm cutting wheel",
      "355 x 2.5 x 25.4 cutting disc",
      "chop saw cutting wheel",
      "14 inch cut off wheel",
    ],
    images: [
      {
        src: "/assets/products/chop-355.webp",
        alt: "FIRETECH chop saw cutting wheel 355 x 2.5 x 25.4 mm with yellow label",
        width: 1280,
        height: 1269,
      },
      {
        src: "/assets/products/chop-355-brown.webp",
        alt: "FIRETECH 355 mm chop saw cutting wheel, brown reinforced disc",
        width: 1389,
        height: 1400,
      },
      {
        src: "/assets/products/chop-group.webp",
        alt: "FIRETECH 12 inch and 14 inch chop saw cutting wheels in green and maroon",
        width: 1400,
        height: 1250,
      },
    ],
  },
  {
    slug: "300x2-5x25-4",
    family: "chop-saw-cutting-wheels",
    name: "FIRETECH Chop Saw Cutting Wheel 300 x 2.5 x 25.4 mm",
    shortName: "300 x 2.5 x 25.4 mm",
    size: "300 x 2.5 x 25.4 mm",
    diameter: "300 mm",
    thickness: "2.5 mm",
    bore: "25.4 mm",
    spec: "T-01/41 WA46R BF-5",
    maxRpm: "4400",
    maxSpeed: "80 m/s",
    machine: "12 inch chop saw / stationary cut-off machine",
    summary:
      "12 inch FIRETECH chop saw cutting wheel, 300 x 2.5 x 25.4 mm. Resin bonded cutting disc for stationary machines, EN 12413, made in India.",
    details:
      "The 12 inch FIRETECH cutting disc is marked 300 x 2.5 x 25.4 mm, specification T-01/41 WA46R BF-5, 80 m/s and maximum RPM 4400. Manufactured by Sharp Abrasives.",
    keywords: ["12 inch chop saw wheel", "300mm cutting wheel", "300 x 2.5 x 25.4 cutting disc"],
    images: [
      {
        src: "/assets/products/chop-group.webp",
        alt: "FIRETECH 12 inch chop saw cutting wheel 300 x 2.5 x 25.4 mm, green disc",
        width: 1400,
        height: 1250,
      },
    ],
  },
  {
    slug: "500x5x40",
    family: "chop-saw-cutting-wheels",
    name: "FIRETECH Chop Saw Cutting Wheel 500 x 5.0 x 40 mm",
    shortName: "500 x 5.0 x 40 mm",
    size: "500 x 5.0 x 40 mm",
    diameter: "500 mm",
    thickness: "5.0 mm",
    bore: "40 mm",
    spec: "As marked on the wheel",
    maxRpm: "As per EN 12413",
    maxSpeed: "As marked",
    machine: "Stationary cut-off machine",
    summary:
      "FIRETECH 500 x 5.0 x 40 mm chop saw cutting wheel for stationary cut-off machines. Resin bonded, EN 12413, manufactured by Sharp Abrasives in India.",
    details:
      "This large FIRETECH cutting disc is marked Size 500 x 5.0 x 40, batch 354. It is made by Sharp Abrasives, Mumbai, India, to ISO 9001:2015 and EN 12413.",
    keywords: ["500mm cutting wheel", "20 inch cutting wheel", "500 x 5 cutting disc", "chop saw wheel 500mm"],
    images: [
      {
        src: "/assets/products/chop-500.webp",
        alt: "FIRETECH 500 x 5.0 x 40 mm chop saw cutting wheel, front view",
        width: 984,
        height: 1024,
      },
    ],
  },
  {
    slug: "107x1-2x16",
    family: "cutting-wheels",
    name: "FIRETECH Cutting Wheel 107 x 1.2 x 16 mm",
    shortName: "107 x 1.2 x 16 mm",
    size: "107 x 1.2 x 16 mm",
    diameter: "107 mm",
    thickness: "1.2 mm",
    bore: "16 mm",
    spec: "T-41 WA 60T BF",
    maxRpm: "15200",
    maxSpeed: "80 m/s",
    machine: "4 inch angle grinder",
    summary:
      "4 inch FIRETECH reinforced cutting wheel, 107 x 1.2 x 16 mm, for angle grinders. Fast cutting disc for metal, EN 12413, made in India.",
    details:
      "Marked as a 4 inch cutting disc, size 107 x 1.2 x 16 mm, specification T-41 WA 60T BF, 80 m/s and maximum RPM 15200. Suitable for metal and stainless steel cutting as marked on the wheel.",
    keywords: ["4 inch cutting wheel", "107mm cutting disc", "107 x 1.2 cutting wheel"],
    images: [
      {
        src: "/assets/products/cut-107.webp",
        alt: "FIRETECH 4 inch cutting wheel 107 x 1.2 x 16 mm",
        width: 1400,
        height: 1360,
      },
    ],
  },
  {
    slug: "125x1-2x22-23-wa46r",
    family: "cutting-wheels",
    name: "FIRETECH Cutting Wheel 125 x 1.2 x 22.23 mm WA46R",
    shortName: "125 x 1.2 x 22.23 mm",
    size: "125 x 1.2 x 22.23 mm",
    diameter: "125 mm",
    thickness: "1.2 mm",
    bore: "22.23 mm",
    spec: "T41 WA 46R BF",
    maxRpm: "12200",
    maxSpeed: "80 m/s",
    machine: "5 inch angle grinder",
    summary:
      "5 inch FIRETECH reinforced cutting wheel, 125 x 1.2 x 22.23 mm, specification T41 WA 46R BF. Green cut off disc for angle grinders, EN 12413.",
    details:
      "This green FIRETECH cutting disc is marked 125 x 1.2 x 22.23 mm, T41 WA 46R BF, 80 m/s and maximum RPM 12200. Manufactured by Sharp Abrasives, Mumbai.",
    keywords: ["5 inch cutting wheel", "125mm cutting disc", "125 x 1.2 cutting wheel", "green cutting wheel"],
    images: [
      {
        src: "/assets/products/cut-125-12-green.webp",
        alt: "FIRETECH 125 x 1.2 x 22.23 mm green cutting wheel, T41 WA 46R BF",
        width: 1024,
        height: 1024,
      },
    ],
  },
  {
    slug: "125x1-2x22-23-wa60t",
    family: "cutting-wheels",
    name: "FIRETECH Cutting Wheel 125 x 1.2 x 22.23 mm WA60T",
    shortName: "125 x 1.2 x 22.23 mm WA60T",
    size: "125 x 1.2 x 22.23 mm",
    diameter: "125 mm",
    thickness: "1.2 mm",
    bore: "22.23 mm",
    spec: "T-41 WA 60T BF",
    maxRpm: "13300",
    maxSpeed: "80 m/s",
    machine: "5 inch angle grinder",
    summary:
      "5 inch FIRETECH cutting wheel, 125 x 1.2 x 22.23 mm, specification T-41 WA 60T BF, maximum RPM 13300. Reinforced cut off disc, made in India.",
    details:
      "Marked as a 5 inch cutting disc, 125 x 1.2 x 22.23 mm, T-41 WA 60T BF, 80 m/s and maximum RPM 13300. The label marks it for metal and stainless steel.",
    keywords: ["125mm cutting wheel", "5 inch cut off wheel", "WA60T cutting disc"],
    images: [
      {
        src: "/assets/products/cut-125-12-brown.webp",
        alt: "FIRETECH 5 inch cutting wheel 125 x 1.2 x 22.23 mm, T-41 WA 60T BF",
        width: 1279,
        height: 1400,
      },
    ],
  },
  {
    slug: "125x3x22-23",
    family: "cutting-wheels",
    name: "FIRETECH Cutting Wheel 125 x 3 x 22.23 mm",
    shortName: "125 x 3 x 22.23 mm",
    size: "125 x 3 x 22.23 mm",
    diameter: "125 mm",
    thickness: "3 mm",
    bore: "22.23 mm",
    spec: "As marked on the wheel",
    maxRpm: "11000",
    maxSpeed: "As marked",
    machine: "5 inch angle grinder",
    summary:
      "FIRETECH 125 x 3 x 22.23 mm cutting wheel for angle grinders. Thicker reinforced cut off disc, EN 12413, manufactured by Sharp Abrasives.",
    details:
      "The label marks this wheel 125 X 3 X 22.23. The RPM chart on the label lists 125 mm at 11000 maximum RPM. Always use a safety guard and eye protection.",
    keywords: ["125 x 3 cutting wheel", "125mm cutting disc 3mm"],
    images: [
      {
        src: "/assets/products/cut-125-3.webp",
        alt: "FIRETECH cutting wheel 125 x 3 x 22.23 mm",
        width: 640,
        height: 632,
      },
    ],
  },
  {
    slug: "180x3x22-23",
    family: "cutting-wheels",
    name: "FIRETECH Cutting Wheel 180 x 3 x 22.23 mm",
    shortName: "180 x 3 x 22.23 mm",
    size: "180 x 3 x 22.23 mm",
    diameter: "180 mm",
    thickness: "3 mm",
    bore: "22.23 mm",
    spec: "141-A30R BF",
    maxRpm: "8500",
    maxSpeed: "80 m/s",
    machine: "7 inch angle grinder",
    summary:
      "7 inch FIRETECH reinforced cutting wheel, 180 x 3 x 22.23 mm. Green cut off disc, 80 m/s, maximum RPM 8500, EN 12413.",
    details:
      "The green label lists 180 x 3.2, 180 x 3, 180 x 2.8 and 180 x 2 x 22.23 mm, specification 141-A30R BF, 80 m/s and maximum RPM 8500. This page covers the 180 x 3 x 22.23 mm cutting wheel.",
    keywords: ["7 inch cutting wheel", "180mm cutting disc", "180 x 3 cutting wheel"],
    images: [
      {
        src: "/assets/products/cut-180-green.webp",
        alt: "FIRETECH 180 x 3 x 22.23 mm green cutting wheel",
        width: 1014,
        height: 1024,
      },
    ],
  },
  {
    slug: "180x3x22-23-stainless",
    family: "cutting-wheels",
    name: "FIRETECH Stainless Steel Cutting Wheel 180 x 3 x 22.23 mm",
    shortName: "180 x 3 x 22.23 mm SS",
    size: "180 x 3 x 22.23 mm",
    diameter: "180 mm",
    thickness: "3 mm",
    bore: "22.23 mm",
    spec: "A30TBF",
    maxRpm: "8500",
    maxSpeed: "80 m/s",
    machine: "7 inch angle grinder",
    summary:
      "FIRETECH 180 x 3 x 22.23 mm cutting wheel marked for stainless steel cutting. A30TBF, 80 m/s, maximum RPM 8500, EN 12413.",
    details:
      "This black FIRETECH cutting disc is marked Size 180 x 3 x 22.23 mm, A30TBF, and FOR STAINLESS STEEL CUTTING. Maximum RPM 8500 at 80 m/s.",
    keywords: ["stainless steel cutting wheel", "180mm SS cutting disc", "inox cutting wheel"],
    images: [
      {
        src: "/assets/products/cut-180-ss.webp",
        alt: "FIRETECH 180 x 3 x 22.23 mm stainless steel cutting wheel",
        width: 1400,
        height: 1320,
      },
    ],
  },
  {
    slug: "230x1-5x22-23",
    family: "cutting-wheels",
    name: "FIRETECH Cutting Wheel 230 x 1.5 x 22.23 mm",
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
      "9 inch FIRETECH cutting wheel, 230 x 1.5 x 22.23 mm. Thin reinforced cut off disc for angle grinders, EN 12413, made in India.",
    details:
      "Marked Size 230 X 1.5 X 22.23. The label RPM chart lists 230 mm at 6500 maximum RPM. Use a safety guard and do not use a dropped or damaged wheel.",
    keywords: ["9 inch cutting wheel", "230mm cutting disc", "230 x 1.5 cutting wheel"],
    images: [
      {
        src: "/assets/products/cut-230.webp",
        alt: "FIRETECH cutting wheel 230 x 1.5 x 22.23 mm",
        width: 1012,
        height: 1024,
      },
    ],
  },
  {
    slug: "250x1-5x25-4",
    family: "cutting-wheels",
    name: "FIRETECH Cutting Wheel 250 x 1.5 x 25.4 mm",
    shortName: "250 x 1.5 x 25.4 mm",
    size: "250 x 1.5 x 25.4 mm",
    diameter: "250 mm",
    thickness: "1.5 mm",
    bore: "25.4 mm",
    spec: "As marked on the wheel",
    maxRpm: "5000",
    maxSpeed: "As marked",
    machine: "Angle grinder / cut-off machine as rated",
    summary:
      "FIRETECH 250 x 1.5 x 25.4 mm cutting wheel. Reinforced resin bonded cut off disc, EN 12413, manufactured by Sharp Abrasives.",
    details:
      "The wheel label marks Size 250 X 1.5 X 25.4. The RPM chart lists 250 mm at 5000 maximum RPM.",
    keywords: ["250mm cutting wheel", "250 x 1.5 cutting disc"],
    images: [
      {
        src: "/assets/products/cut-250.webp",
        alt: "FIRETECH cutting wheel 250 x 1.5 x 25.4 mm",
        width: 1024,
        height: 1014,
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
      "Marked grinding disc, Size 100 x 6 x 16 mm and 100 x 4 x 16 mm, T27-A24T BF, 80 m/s, maximum RPM 15300. Also shown as T27 WA 30R BF with maximum RPM 15200 on companion photos.",
    keywords: ["100mm DC wheel", "4 inch grinding wheel", "100 x 6 depressed centre wheel"],
    images: [
      {
        src: "/assets/products/dc-100.webp",
        alt: "FIRETECH depressed centre grinding wheel 100 x 6 x 16 mm",
        width: 1396,
        height: 1400,
      },
      {
        src: "/assets/products/dc-100-pair-green.webp",
        alt: "FIRETECH 100 mm DC grinding wheel, front and back view, green disc",
        width: 1152,
        height: 648,
      },
      {
        src: "/assets/products/dc-100-pair-black.webp",
        alt: "FIRETECH 100 mm DC grinding wheel, front and back view",
        width: 1126,
        height: 631,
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
        src: "/assets/products/dc-125.webp",
        alt: "FIRETECH Type 27 depressed centre grinding wheel 125 x 6 x 22.23 mm",
        width: 768,
        height: 1024,
      },
    ],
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
    spec: "T27-A 24R BF",
    maxRpm: "8500",
    maxSpeed: "80 m/s",
    machine: "7 inch angle grinder",
    summary:
      "7 inch FIRETECH depressed centre grinding wheel, 180 x 6 x 22.23 mm. Green DC wheel, Type 27, maximum RPM 8500.",
    details:
      "The green label lists Size 180 x 7 x 22.23 mm and 180 x 6 x 22.23 mm, T27-A 24R BF, 80 m/s and maximum RPM 8500. This page covers the 180 x 6 mm wheel.",
    keywords: ["180mm DC wheel", "7 inch grinding wheel", "180 x 6 depressed centre wheel"],
    images: [
      {
        src: "/assets/products/dc-180-green.webp",
        alt: "FIRETECH depressed centre grinding wheel 180 x 6 x 22.23 mm, green disc",
        width: 1008,
        height: 1024,
      },
    ],
  },
  {
    slug: "180x6-6x22-23",
    family: "depressed-centre-grinding-wheels",
    name: "FIRETECH DC Grinding Wheel 180 x 6.6 x 22.23 mm",
    shortName: "180 x 6.6 x 22.23 mm",
    size: "180 x 6.6 x 22.23 mm",
    diameter: "180 mm",
    thickness: "6.6 mm",
    bore: "22.23 mm",
    spec: "A 24T BF TYPE 27",
    maxRpm: "8500",
    maxSpeed: "80 m/s",
    machine: "7 inch angle grinder",
    summary:
      "FIRETECH Type 27 DC grinding wheel, 180 x 6.6 x 22.23 mm, marked for stainless steel and metal. Maximum RPM 8500, EN 12413.",
    details:
      "Marked Size 180 x 6.6 x 22.23, A 24T BF TYPE 27, stainless steel metal, 80 m/s and maximum RPM 8500.",
    keywords: ["180 x 6.6 grinding wheel", "stainless steel DC wheel", "Type 27 grinding disc"],
    images: [
      {
        src: "/assets/products/dc-180-66.webp",
        alt: "FIRETECH depressed centre grinding wheel 180 x 6.6 x 22.23 mm for stainless steel and metal",
        width: 1373,
        height: 1400,
      },
    ],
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
    maxSpeed: "80 m/s",
    machine: "7 inch angle grinder",
    summary:
      "FIRETECH 180 x 7 x 22.23 mm depressed centre grinding wheel, Type 27. DC wheel for weld grinding and stock removal, maximum RPM 8500.",
    details:
      "Marked Size 180 x 7 x 22.23. Specifications on the photographed wheels include A 24T BF TYPE 27, T27-A 24R BF and A 24 R BS4 LONG LIFE. Maximum RPM 8500.",
    keywords: ["180 x 7 DC wheel", "180mm grinding wheel", "7 inch DC grinding disc"],
    images: [
      {
        src: "/assets/products/dc-180-yellow.webp",
        alt: "FIRETECH depressed centre grinding wheel 180 x 7 x 22.23 mm, yellow label",
        width: 1280,
        height: 1280,
      },
      {
        src: "/assets/products/dc-180-black.webp",
        alt: "FIRETECH 180 x 7 x 22.23 mm DC grinding wheel, black disc",
        width: 1198,
        height: 1280,
      },
      {
        src: "/assets/products/dc-180-7-clear.webp",
        alt: "FIRETECH long life DC grinding wheel 180 x 7 x 22.23 mm, A 24 R BS4",
        width: 1280,
        height: 1250,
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
      "The wheel label marks Size 230 x 7 x 22.23, A 24T BF TYPE 27. The RPM chart lists 230 mm at 6500 maximum RPM.",
    keywords: ["230mm DC wheel", "9 inch grinding wheel", "230 x 7 depressed centre wheel"],
    images: [
      {
        src: "/assets/products/dc-230.webp",
        alt: "FIRETECH Type 27 depressed centre grinding wheel 230 x 7 x 22.23 mm",
        width: 1400,
        height: 1379,
      },
    ],
  },
  {
    slug: "150x1-6x31-75",
    family: "plain-grinding-wheels",
    name: "FIRETECH Plain Grinding Wheel 150 x 1.6 x 31.75 mm",
    shortName: "150 x 1.6 x 31.75 mm",
    size: "150 x 1.6 x 31.75 mm",
    diameter: "150 mm",
    thickness: "1.6 mm",
    bore: "31.75 mm",
    spec: "A60PBN",
    maxRpm: "As marked on the wheel",
    maxSpeed: "As marked",
    machine: "Grinding machine with safety guard",
    summary:
      "FIRETECH plain grinding wheel, 150 x 1.6 x 31.75 mm, specification A60PBN. Straight resin bonded wheel for general purpose grinding.",
    details:
      "Marked FIRETECH resinoid bonded grinding wheels, size 150 x 1.6 x 31.75, A60PBN. Always use a safety guard. Additional workshop photos show FIRETECH plain grinding wheels in use-ready form.",
    keywords: ["plain grinding wheel", "150mm grinding wheel", "A60PBN grinding wheel", "straight grinding wheel"],
    images: [
      {
        src: "/assets/products/plain-150.webp",
        alt: "FIRETECH plain grinding wheel 150 x 1.6 x 31.75 mm, A60PBN",
        width: 1241,
        height: 1159,
      },
      {
        src: "/assets/products/plain-side-1.webp",
        alt: "FIRETECH plain grinding wheel standing on a workshop bench, side view",
        width: 720,
        height: 1280,
      },
      {
        src: "/assets/products/plain-side-2.webp",
        alt: "FIRETECH resin bonded plain grinding wheel, angled side view",
        width: 720,
        height: 1280,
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

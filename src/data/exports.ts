export interface ExportRegion {
  region: string;
  countries: string[];
  highlight: string;
}

export interface ExportProductLine {
  id: string;
  name: string;
  category: string;
  image: string;
  packaging: string;
  specs: string[];
  description: string;
}

export const EXPORT_HERITAGE = {
  factoryAddress:
    "Thadangam Village, A. Jetty Halli Post, Dharmapuri – 636807, Tamil Nadu, India.",
  divisionName: "Agile India Exports · Aginex Business Ventures Pvt Ltd",
  sinceYear: 2013,
  summary:
    "Originated in 2013 as Agile India Exports and evolved into Aginex Business Ventures Pvt Ltd, Unigrow manufactures, processes, and exports export-grade cocopeat, organic cow dung manure, bio-fertilizers, live plants, and horticultural supplies from our Thadangam Village factory and warehouse in Dharmapuri, Tamil Nadu.",
};

export const EXPORT_REGIONS: ExportRegion[] = [
  {
    region: "Middle East (GCC)",
    countries: ["Qatar", "Bahrain", "Dubai (UAE)", "Saudi Arabia", "Kuwait"],
    highlight:
      "Bulk cocopeat blocks, organic cow dung manure, date-palm & landscape soil conditioners, and live ornamental plants.",
  },
  {
    region: "South Asia & Indian Ocean",
    countries: ["Maldives"],
    highlight:
      "Resort landscaping substrates, cocopeat grow bags, organic fertilizers, and coastal-resilient ornamental plants.",
  },
  {
    region: "Europe",
    countries: ["Austria", "Italy", "Turkey"],
    highlight:
      "Low-EC washed cocopeat blocks, horticultural substrates, and certified organic soil amendments for greenhouse growers.",
  },
  {
    region: "East & Southeast Asia",
    countries: ["Vietnam", "South Korea"],
    highlight:
      "High-expansion coir pith substrates, bio-fertilizers, neem cake powder, and agricultural commodities.",
  },
];

export const EXPORT_PRODUCTS: ExportProductLine[] = [
  {
    id: "cocopeat-blocks",
    name: "Cocopeat Blocks & Coir Substrates",
    category: "Growing Media",
    image: "/assets/images/exports/cocopeat-blocks.jpg",
    packaging: "5 kg Compressed Blocks · 650 g Briquettes · Grow Bags",
    specs: [
      "Low EC (< 0.5 mS/cm) & Washed / Unwashed grades",
      "High water retention & aeration for greenhouses",
      "Palletized or loose-loaded 20ft / 40ft HC containers",
    ],
    description:
      "Export-grade compressed cocopeat blocks and coir pith substrates processed at our Dharmapuri facility for hydroponics, nurseries, and commercial horticulture.",
  },
  {
    id: "cow-dung-manure",
    name: "Organic Cow Dung Manure & Vermicompost",
    category: "Organic Fertilizers",
    image: "/assets/images/exports/cow-dung-manure.jpg",
    packaging: "25 kg / 50 kg PP & HDPE Export Sacks · Jumbo Bags",
    specs: [
      "Sun-dried, sieved, and odor-controlled natural manure",
      "Dried cow dung cakes, powdered manure & vermicompost",
      "Rich in organic carbon & beneficial soil microbes",
    ],
    description:
      "Nutrient-dense, farm-sourced organic cow dung manure, vermicompost, and neem-enriched compost tailored for international agriculture and landscape projects.",
  },
  {
    id: "bio-fertilizers",
    name: "Bio-Fertilizers & Neem Cake Powder",
    category: "Bio-Inputs",
    image: "/assets/images/exports/bio-fertilizers.jpg",
    packaging: "1 kg / 5 kg / 25 kg Moisture-Barrier Pouches & Bags",
    specs: [
      "Azotobacter, Azospirillum, Rhizobium & Trichoderma viride",
      "Cold-pressed Neem Oil & organic Neem Cake Powder",
      "Improves root-zone immunity & nutrient uptake",
    ],
    description:
      "Microbial bio-fertilizers and botanical pest-control inputs formulated to boost crop yield and soil vitality sustainably.",
  },
  {
    id: "live-plants",
    name: "Live Plants, Aloe Vera & Medicinal Herbs",
    category: "Botanicals",
    image: "/assets/images/exports/live-plants.jpg",
    packaging: "Phytosanitary-Cleared Export Crates & Root-Ball Packs",
    specs: [
      "Ornamental palms, shrubs, indoor foliage & aloe vera",
      "Carefully conditioned for air & sea transit",
      "Accompanied by export phytosanitary documentation",
    ],
    description:
      "Healthy nursery-grown live plants, medicinal herbs, and decorative botanicals prepared for resorts, villas, and wholesale nurseries abroad.",
  },
  {
    id: "grow-bags-pots",
    name: "UV Grow Bags, Planters & Landscape Supplies",
    category: "Garden Hardware",
    image: "/assets/images/exports/grow-bags-planters.jpg",
    packaging: "Baled UV HDPE Grow Bags · Nested Planter Pallets",
    specs: [
      "UV-stabilized HDPE grow bags & terrace gardening kits",
      "Ceramic, terracotta & FRP designer planters",
      "Landscape mulch & decorative pebbles/rocks",
    ],
    description:
      "Durable gardening containers, UV grow bags, and hardscape accents supplied alongside our landscaping and export shipments.",
  },
  {
    id: "irrigation-commodities",
    name: "Irrigation Kits & Agricultural Commodities",
    category: "Agri & Turnkey",
    image: "/assets/images/exports/irrigation-commodities.jpg",
    packaging: "Coiled Drip Lines · Export Cartons & Palletized Lots",
    specs: [
      "Drip irrigation pipes, emitters, sprinklers & fittings",
      "Fresh agricultural produce, spices & banana by-products",
      "Turnkey landscape design & 3D planning support",
    ],
    description:
      "Precision water-saving irrigation components and select Indian agricultural commodities backed by Aginex Business Ventures Pvt Ltd.",
  },
];

export interface ExportDestination {
  id: string;
  country: string;
  region: "Middle East (GCC)" | "South Asia & Indian Ocean" | "Europe" | "East & Southeast Asia";
  lat: number;
  lon: number;
  transitMode: string;
  products: string[];
  note: string;
  accent: string;
}

export const EXPORT_ORIGIN = {
  city: "Dharmapuri (Thadangam)",
  country: "India",
  lat: 12.13,
  lon: 78.16,
};

export const EXPORT_DESTINATIONS: ExportDestination[] = [
  {
    id: "maldives",
    country: "Maldives",
    region: "South Asia & Indian Ocean",
    lat: 3.2,
    lon: 73.22,
    transitMode: "Sea & Air Cargo · Malé Port",
    products: [
      "Cocopeat Grow Bags & Blocks",
      "Live Plants & Coastal Palms",
      "Organic Cow Dung Manure",
      "UV Grow Bags & Planters",
    ],
    note: "Supplying island resorts and hospitality landscapes with salt-tolerant ornamentals and moisture-retaining coir substrates.",
    accent: "#34D399",
  },
  {
    id: "qatar",
    country: "Qatar",
    region: "Middle East (GCC)",
    lat: 25.35,
    lon: 51.18,
    transitMode: "20ft / 40ft HC Container · Hamad Port",
    products: [
      "5 kg Low-EC Cocopeat Blocks",
      "Organic Cow Dung Manure",
      "Bio-Fertilizers & Neem Cake",
      "Drip Irrigation Kits",
    ],
    note: "High-water-retention growing media and desert soil conditioners for urban parks, nurseries, and greenhouse farms.",
    accent: "#A3E635",
  },
  {
    id: "bahrain",
    country: "Bahrain",
    region: "Middle East (GCC)",
    lat: 26.06,
    lon: 50.55,
    transitMode: "Sea FCL / LCL · Khalifa Bin Salman Port",
    products: [
      "Washed Cocopeat Substrates",
      "Vermicompost & Cow Dung",
      "UV Grow Bags & Planters",
    ],
    note: "Tailored potting substrates and organic fertilizers supporting commercial nurseries and villa landscaping.",
    accent: "#4ADE80",
  },
  {
    id: "dubai",
    country: "Dubai (UAE)",
    region: "Middle East (GCC)",
    lat: 25.2,
    lon: 55.27,
    transitMode: "Sea & Air Freight · Jebel Ali Port",
    products: [
      "Cocopeat Blocks & Coir Pith",
      "Organic Cow Dung Manure",
      "Live Plants & Medicinal Herbs",
      "Landscape Mulch & Planters",
    ],
    note: "Regular containerized dispatches of organic manures, coir media, and conditioned botanicals for UAE landscape contractors.",
    accent: "#FBBF24",
  },
  {
    id: "saudi-arabia",
    country: "Saudi Arabia",
    region: "Middle East (GCC)",
    lat: 23.88,
    lon: 45.07,
    transitMode: "40ft HC Sea Container · Dammam / Jeddah",
    products: [
      "Bulk Cocopeat & Coir Substrates",
      "Sun-Dried Cow Dung Manure",
      "Neem Cake Powder & Bio-Inputs",
      "Drip Irrigation Hardware",
    ],
    note: "Large-volume organic soil amendments and coir substrates supporting date-palm cultivation and mega-greening projects.",
    accent: "#84CC16",
  },
  {
    id: "kuwait",
    country: "Kuwait",
    region: "Middle East (GCC)",
    lat: 29.31,
    lon: 47.48,
    transitMode: "Sea Container · Shuwaikh Port",
    products: [
      "Low-EC Cocopeat Blocks",
      "Vermicompost & Organic Manure",
      "Bio-Fertilizers (Azotobacter / Trichoderma)",
    ],
    note: "Moisture-locking organic substrates designed for arid-climate horticulture and protected agriculture.",
    accent: "#2DD4BF",
  },
  {
    id: "vietnam",
    country: "Vietnam",
    region: "East & Southeast Asia",
    lat: 14.05,
    lon: 108.27,
    transitMode: "Sea Container · Ho Chi Minh / Hai Phong",
    products: [
      "High-Expansion Coir Pith",
      "Trichoderma & Azospirillum Bio-Fertilizers",
      "Neem Cake Powder & Agri Commodities",
    ],
    note: "Supporting commercial crop growers and nurseries with microbial bio-inputs and natural pest-management amendments.",
    accent: "#60A5FA",
  },
  {
    id: "south-korea",
    country: "South Korea",
    region: "East & Southeast Asia",
    lat: 35.9,
    lon: 127.76,
    transitMode: "Sea FCL · Busan Port",
    products: [
      "Low-EC Hydroponic Cocopeat",
      "Organic Soil Amendments",
      "Agricultural Commodities & Spices",
    ],
    note: "Precision-washed, lab-tested low-EC cocopeat slabs and blocks for smart greenhouses and hydroponic farms.",
    accent: "#38BDF8",
  },
  {
    id: "austria",
    country: "Austria",
    region: "Europe",
    lat: 47.51,
    lon: 14.55,
    transitMode: "Sea + Rail Freight · European Gateway",
    products: [
      "EU-Grade Washed Cocopeat Blocks",
      "Organic Compost & Substrates",
      "Bio-Fertilizer Formulations",
    ],
    note: "Peat-free, eco-certified coir growing media replacing mined peat across European greenhouse operations.",
    accent: "#A78BFA",
  },
  {
    id: "italy",
    country: "Italy",
    region: "Europe",
    lat: 41.87,
    lon: 12.56,
    transitMode: "Sea Container · Genoa / Naples",
    products: [
      "Nursery Cocopeat Substrates",
      "Neem Cake Powder & Neem Oil",
      "Organic Horticultural Media",
    ],
    note: "Fine and coarse coir blends plus natural neem soil enhancers for Mediterranean ornamental nurseries.",
    accent: "#F472B6",
  },
  {
    id: "turkey",
    country: "Turkey",
    region: "Europe",
    lat: 38.96,
    lon: 35.24,
    transitMode: "Sea Container · Mersin / Istanbul",
    products: [
      "Compressed 5 kg Cocopeat Blocks",
      "Coir Grow Bags",
      "Bio-Fertilizers & Soil Enhancers",
    ],
    note: "High-porosity coir blocks and grow bags widely adopted in Turkish vegetable and berry greenhouses.",
    accent: "#FB923C",
  },
];

export const EXPORT_STANDARDS = [
  {
    title: "Thadangam Factory & Warehouse",
    desc: "Dedicated processing, sieving, drying, compression, and warehousing facility in Thadangam Village, Dharmapuri.",
  },
  {
    title: "Lab-Checked Moisture & EC",
    desc: "Batch-level electrical conductivity, pH, and moisture testing on cocopeat and organic manures before dispatch.",
  },
  {
    title: "Phytosanitary & Export Docs",
    desc: "Complete export documentation including Phytosanitary Certificates, Certificate of Origin, and fumigation compliance.",
  },
  {
    title: "FCL / LCL & Air Freight",
    desc: "Flexible sea-container (20ft / 40ft HC) and air-cargo dispatch tailored for Middle East, Europe, and Asian ports.",
  },
];

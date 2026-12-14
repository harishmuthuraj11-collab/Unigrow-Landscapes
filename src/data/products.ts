export interface ProductItem {
  slug: string;
  name: string;
  category: string;
  shortDesc: string;
  description: string;
  highlightTitle: string;
  highlightBody: string;
  variants: string[];
  features: { title: string; body: string }[];
  images: string[];
  availability: string;
}

export const PRODUCT_CATEGORIES = [
  "All",
  "Plant Gifts",
  "Live Plants",
  "Designer Pots and Planters",
  "Organic Manures and Fertilizers",
  "Greenhouse Materials",
  "Bio Fertilizers",
  "Garden Tools",
  "Irrigation Systems",
  "Grow Bags",
  "Cocopeat",
] as const;

export const PRODUCTS: ProductItem[] = [
  {
    slug: "plant-gifts",
    name: "Plant Gifts",
    category: "Plant Gifts",
    shortDesc:
      "Thoughtful living gifts including potted flowering plants, succulents, and indoor air-purifying plants.",
    description:
      "A plant gift is a thoughtful and environmentally friendly present that brightens living and working spaces while improving indoor air quality. Ideal for corporate gifting, housewarmings, weddings, and personal celebrations.",
    highlightTitle: "Long-Lasting Symbolism",
    highlightBody:
      "Unlike cut flowers that wither within days, living plant gifts thrive and grow as an enduring reminder of care and celebration.",
    variants: ["Tabletop Succulents", "Indoor Air-Purifying Foliage", "Potted Flowering Varieties", "Corporate Gift Hampers"],
    features: [
      {
        title: "Aesthetic Beauty",
        body: "Adds natural warmth and visual vibrancy to homes, offices, and reception desks.",
      },
      {
        title: "Improved Air Quality",
        body: "Many indoor plant gifts naturally absorb toxins while releasing fresh oxygen.",
      },
      {
        title: "Stress Reduction",
        body: "Tending living greenery brings calm and supports mental well-being.",
      },
      {
        title: "Eco-Friendly Gesture",
        body: "Reduces single-use gift packaging and promotes sustainable living.",
      },
    ],
    images: [
      "/assets/images/products/plant-gift-1.jpg",
      "/assets/images/products/plant-gift-2.jpg",
      "/assets/images/products/plant-gift-3.jpg",
    ],
    availability: "Available for Custom & Bulk Orders — Enquire for Details",
  },
  {
    slug: "live-plants",
    name: "Live Plants",
    category: "Live Plants",
    shortDesc:
      "Indoor houseplants, ornamental shrubs, flowering varieties, succulents, and shade/avenue trees.",
    description:
      "Cultivated for indoor spaces, courtyards, terrace gardens, and large landscape installations, our live plants span indoor air-purifiers, ornamental shrubs, fruit varieties, and architectural specimen trees.",
    highlightTitle: "Improved Air Quality",
    highlightBody:
      "Live foliage absorbs carbon dioxide, releases oxygen, and filters common indoor pollutants for healthier living and working environments.",
    variants: ["Indoor Houseplants", "Outdoor Ornamental Shrubs", "Avenue & Shade Trees", "Succulents & Flowering Plants"],
    features: [
      {
        title: "Enhanced Aesthetics",
        body: "Curated foliage colors, textures, and heights tailored to your property.",
      },
      {
        title: "Humidity Regulation",
        body: "Natural transpiration balances dry indoor air comfortably.",
      },
      {
        title: "Productivity & Calm",
        body: "Greenery in studios and offices helps ease fatigue and sharpen focus.",
      },
      {
        title: "Climate-Acclimated Stock",
        body: "Healthy nursery-grown specimens suited to Indian residential and commercial sites.",
      },
    ],
    images: [
      "/assets/images/products/live-plant-1.jpg",
      "/assets/images/products/live-plant-2.jpg",
      "/assets/images/products/live-plant-3.jpg",
      "/assets/images/products/live-plant-4.jpg",
      "/assets/images/products/live-plant-5.jpg",
      "/assets/images/products/live-plant-6.jpg",
    ],
    availability: "Available at Coimbatore & Dharmapuri Showrooms",
  },
  {
    slug: "designer-pots-and-planters",
    name: "Designer Pots and Planters",
    category: "Designer Pots and Planters",
    shortDesc:
      "Architectural indoor and outdoor planters crafted in durable finishes to elevate your greenery.",
    description:
      "Decorative containers crafted with aesthetics and root health in mind, featuring contemporary, rustic, and classic finishes designed for living rooms, balconies, entrance foyers, and garden patios.",
    highlightTitle: "Aesthetic Enhancement",
    highlightBody:
      "Thoughtful proportions, drainage geometry, and refined textures turn everyday foliage into focal architectural accents.",
    variants: ["Tabletop Ceramic & Fiber Pots", "Tall Architectural Planters", "Outdoor Patio Urns", "Balcony Railing Planters"],
    features: [
      {
        title: "Personalized Style",
        body: "Contemporary, classic, and earthy finishes matched to your architecture.",
      },
      {
        title: "Weather Durability",
        body: "Engineered to withstand sun, rain, and routine watering outdoors or indoors.",
      },
      {
        title: "Versatile Sizing",
        body: "Options accommodating compact desk succulents through mature specimen palms.",
      },
      {
        title: "Creative Pairings",
        body: "Matched directly with Unigrow live plants and organic potting mixes.",
      },
    ],
    images: [
      "/assets/images/products/pots-1.jpg",
      "/assets/images/products/pots-scaled.jpg",
    ],
    availability: "Available in Multiple Finishes — Enquire for Catalogue",
  },
  {
    slug: "organic-manures-and-fertilizers",
    name: "Organic Manures & Fertilizers",
    category: "Organic Manures and Fertilizers",
    shortDesc:
      "Perlite, Bone Meal, Seaweed Extract, Neem Oil, Sphagnum Moss, Potting Mix, Neem Cake, Cow Dung & Biochar.",
    description:
      "Natural plant- and animal-derived soil enrichments free from harsh synthetic chemicals. Designed to restore soil structure, microbial diversity, and sustained macro- and micro-nutrient release.",
    highlightTitle: "Improved Soil Health",
    highlightBody:
      "Enhances soil crumb structure, stimulates beneficial soil microbes, and improves long-term water and nutrient retention.",
    variants: [
      "Perlite",
      "Bone Meal",
      "Seaweed Extract",
      "Neem Oil",
      "Sphagnum Moss",
      "Enriched Potting Mix",
      "Neem Cake Powder",
      "Cow Dung Manure",
      "Bio Char",
    ],
    features: [
      {
        title: "Sustainable Nutrient Supply",
        body: "Slow-release natural nutrition minimizes leaching and root burn.",
      },
      {
        title: "Reduced Environmental Impact",
        body: "Safe for home vegetable patches, lawns, pets, and groundwater.",
      },
      {
        title: "Enhanced Nutrient Uptake",
        body: "Boosts root vigor, flowering, and fruit quality organically.",
      },
      {
        title: "Export-Grade Sourcing",
        body: "Backed by Unigrow's 2013 agricultural export heritage.",
      },
    ],
    images: [
      "/assets/images/products/organic-1.jpg",
      "/assets/images/products/organic-2.jpg",
      "/assets/images/products/organic-3.jpg",
      "/assets/images/products/organic-5.jpg",
      "/assets/images/products/organic-6.jpg",
      "/assets/images/products/organic-8.jpg",
      "/assets/images/products/organic-9.jpg",
      "/assets/images/products/organic-10.jpg",
    ],
    availability: "Retail & Wholesale Export Supply — Enquire Now",
  },
  {
    slug: "greenhouse-materials",
    name: "Greenhouse Materials",
    category: "Greenhouse Materials",
    shortDesc:
      "Shade nets, UV-stabilized glazing films, structural frames, and climate-control enclosures.",
    description:
      "Specialized structural frames, roofing, shade meshes, and glazing materials built to regulate sunlight, humidity, and temperature for year-round nursery, terrace, and commercial cultivation.",
    highlightTitle: "Controlled Environment",
    highlightBody:
      "Regulate light intensity, moisture, and airflow to protect sensitive crops and ornamental plants across changing seasons.",
    variants: ["UV Polyhouse Films", "HDPE Agro Shade Nets", "Structural Framing Components", "Insect Mesh & Ventilation Profiles"],
    features: [
      {
        title: "Year-Round Cultivation",
        body: "Extends growing seasons regardless of intense summer heat or monsoon bursts.",
      },
      {
        title: "Pest & Weather Barrier",
        body: "Reduces pest entry and physical wind/rain damage naturally.",
      },
      {
        title: "Higher Crop Uniformity",
        body: "Consistent microclimates yield healthier foliage and cleaner harvests.",
      },
      {
        title: "Long-Life UV Stabilization",
        body: "Engineered for durability under tropical South Indian sun.",
      },
    ],
    images: [
      "/assets/images/products/greenhouse-1.jpg",
      "/assets/images/products/greenhouse-2.jpg",
      "/assets/images/products/greenhouse-3.jpg",
      "/assets/images/products/greenhouse-4.jpg",
      "/assets/images/products/greenhouse-5.jpg",
    ],
    availability: "Project & Bulk Supply — Enquire for Specifications",
  },
  {
    slug: "bio-fertilizers",
    name: "Bio Fertilizers",
    category: "Bio Fertilizers",
    shortDesc:
      "Beneficial microbial formulations: Pseudomonas Fluorescens, Phosphobacteria, and Trichoderma Viride.",
    description:
      "Eco-friendly microbial inputs containing beneficial bacteria and fungi that form symbiotic relationships with plant roots—unlocking soil phosphorus, fixing nitrogen, and strengthening natural disease resistance.",
    highlightTitle: "Living Soil Biology",
    highlightBody:
      "Introduces active beneficial microorganisms into the root zone for resilient plant immunity and natural nutrient cycling.",
    variants: ["Pseudomonas Fluorescens", "Phosphobacteria", "Trichoderma Viride"],
    features: [
      {
        title: "Enhanced Nutrient Availability",
        body: "Mobilizes locked soil phosphorus and improves nitrogen uptake naturally.",
      },
      {
        title: "Reduced Chemical Dependency",
        body: "Cuts reliance on synthetic fungicides and chemical fertilizers.",
      },
      {
        title: "Root-Zone Protection",
        body: "Trichoderma and Pseudomonas help suppress common soil-borne pathogens.",
      },
      {
        title: "Sustainable Horticulture",
        body: "Supports long-term soil carbon and thriving organic beds.",
      },
    ],
    images: [
      "/assets/images/products/bio-1.jpg",
      "/assets/images/products/bio-2.jpg",
      "/assets/images/products/bio-3.jpg",
    ],
    availability: "Available for Gardens & Farms — Enquire Now",
  },
  {
    slug: "garden-tools",
    name: "Garden Tools",
    category: "Garden Tools",
    shortDesc:
      "Ergonomic secateurs, pruning shears, trowels, hedge clippers, and landscape maintenance implements.",
    description:
      "Precision hand tools and landscape implements crafted for planting, weeding, pruning, digging, and routine garden upkeep—designed for clean plant cuts and comfortable handling.",
    highlightTitle: "Precision & Efficiency",
    highlightBody:
      "Sharp, well-balanced tools protect stems from tearing while saving time during routine pruning and bed preparation.",
    variants: ["Pruning Secateurs", "Hand Trowels & Cultivators", "Hedge Shears", "Soil Scoops & Weeders"],
    features: [
      {
        title: "Ergonomic Comfort",
        body: "Balanced grips reduce wrist and hand fatigue during extended garden work.",
      },
      {
        title: "Cleaner Plant Healing",
        body: "Precision blades prevent ragged stem wounds that invite infection.",
      },
      {
        title: "Built to Last",
        body: "Durable metals and weather-ready handles suited for regular field use.",
      },
      {
        title: "Home & Pro Range",
        body: "Tools scaled for balcony hobbyists and professional ground crews alike.",
      },
    ],
    images: [
      "/assets/images/products/tools-1.jpg",
      "/assets/images/products/tools-2.jpg",
      "/assets/images/products/tools-3.jpg",
      "/assets/images/products/tools-4.jpg",
    ],
    availability: "In-Store & Enquiry Orders Available",
  },
  {
    slug: "irrigation-systems",
    name: "Irrigation Systems",
    category: "Irrigation Systems",
    shortDesc:
      "Drip kits, inline drippers, pop-up lawn sprinklers, impact sprinklers, and timer accessories.",
    description:
      "Water-saving irrigation hardware engineered for residential lawns, terrace pots, vertical walls, and agricultural plots—delivering accurate hydration directly to roots or turf.",
    highlightTitle: "Precision Water Conservation",
    highlightBody:
      "Targeted root-zone drippers and calibrated sprinklers eliminate runoff and keep plants uniformly hydrated.",
    variants: ["Inline Drip Laterals", "Terrace Micro-Drip Kits", "Impact Sprinklers", "Automated Timer Controllers"],
    features: [
      {
        title: "Water Efficiency",
        body: "Reduces water consumption significantly compared to flood or hose watering.",
      },
      {
        title: "Uniform Coverage",
        body: "Engineered nozzle spacing keeps lawns and borders evenly emerald.",
      },
      {
        title: "Modular Expansion",
        body: "Easy to extend as new planting beds or pots are added.",
      },
      {
        title: "Turnkey Installation Option",
        body: "Available as hardware supplies or with full Unigrow technician setup.",
      },
    ],
    images: [
      "/assets/images/projects/drip-irrigation.jpg",
      "/assets/images/projects/inline-drip.jpg",
      "/assets/images/projects/sprinkler-impact.jpg",
      "/assets/images/projects/sprinkler-unit.webp",
    ],
    availability: "Supply & Installation Available — Enquire Now",
  },
  {
    slug: "grow-bags",
    name: "Grow Bags",
    category: "Grow Bags",
    shortDesc:
      "Durable, breathable UV-stabilized grow bags for terrace vegetables, herbs, and ornamentals.",
    description:
      "Space-saving, portable planting containers engineered for urban balconies, rooftop kitchen gardens, and nursery propagation—combining strong drainage with healthy root aeration.",
    highlightTitle: "Improved Drainage & Root Health",
    highlightBody:
      "Breathable construction prevents waterlogging and root circling, encouraging vigorous fibrous root growth.",
    variants: ["Vegetable & Kitchen Garden Bags", "Herb & Flower Bags", "Fruit Tree & Sapling Grow Bags", "UV-Stabilized HDPE Bags"],
    features: [
      {
        title: "Better Root Aeration",
        body: "Prevents soil compaction and encourages denser feeder roots.",
      },
      {
        title: "Lightweight & Portable",
        body: "Reposition crops easily across terraces to follow seasonal sunlight.",
      },
      {
        title: "Root Temperature Buffer",
        body: "Helps moderate root-zone heat on sunlit concrete rooftops.",
      },
      {
        title: "Reusable & Clean",
        body: "Easy to sanitize and refresh between seasonal crop cycles.",
      },
    ],
    images: ["/assets/images/products/growbag-1.jpg"],
    availability: "Multiple Sizes Available — Enquire Now",
  },
  {
    slug: "cocopeat",
    name: "Cocopeat",
    category: "Cocopeat",
    shortDesc:
      "Eco-friendly coco peat blocks and raw coir pith for high moisture retention and soil aeration.",
    description:
      "A natural, renewable growing medium extracted from coconut husks. Lightweight, pH-neutral, and highly absorbent, Unigrow cocopeat conditions heavy soils, powers seed starting, and supports container and terrace gardening.",
    highlightTitle: "Superior Moisture & Aeration",
    highlightBody:
      "Holds multiple times its weight in water while maintaining open air pores so plant roots never suffocate.",
    variants: ["Coco Peat (Washed / Low-EC Blocks)", "Raw Coir Pith"],
    features: [
      {
        title: "Renewable & Peat-Free",
        body: "100% sustainable coconut husk byproduct replacing mined peat moss.",
      },
      {
        title: "pH Neutral Media",
        body: "Ideal baseline for potting mixes, seed trays, and raised beds.",
      },
      {
        title: "Clean & Pathogen-Resistant",
        body: "Low weed-seed and soil-pest load for healthier germination.",
      },
      {
        title: "Export-Proven Quality",
        body: "Part of Unigrow's flagship agricultural commodities since 2013.",
      },
    ],
    images: [
      "/assets/images/products/cocopeat-1.jpg",
      "/assets/images/products/cocopeat-5.jpg",
    ],
    availability: "Retail Packs & Export Blocks — Enquire Now",
  },
];

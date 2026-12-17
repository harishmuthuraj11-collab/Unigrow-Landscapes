export type ProjectCategory =
  | "All"
  | "Residential Landscaping"
  | "Commercial Landscaping"
  | "Garden Development"
  | "Terrace Gardens"
  | "Institutional Landscaping"
  | "Fountain Installations"
  | "Irrigation Projects"
  | "Landscape Renovation";

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Residential Landscaping",
  "Commercial Landscaping",
  "Garden Development",
  "Terrace Gardens",
  "Institutional Landscaping",
  "Fountain Installations",
  "Irrigation Projects",
  "Landscape Renovation",
];

export interface ProjectItem {
  id: string;
  name: string;
  location: string;
  category: Exclude<ProjectCategory, "All">;
  description: string;
  servicesProvided: string[];
  image: string;
  beforeImage?: string;
  featured?: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "residential-pergola-courtyard",
    name: "Evening Timber Pergola & Palm Courtyard",
    location: "Tamil Nadu, India",
    category: "Residential Landscaping",
    description:
      "Turnkey residential garden featuring a custom wooden pergola lounge, natural stepping-stone lawn pathway, palm avenue framing, and lush evergreen border hedges.",
    servicesProvided: ["Landscape Design", "Hardscape Pergola", "Lawn Turfing", "Architectural Lighting"],
    image: "/assets/images/projects/proj-pergola-courtyard.jpg",
    featured: true,
  },
  {
    id: "stone-waterfall-pond",
    name: "Natural Slate Waterfall & Koi Pond",
    location: "Coimbatore, Tamil Nadu",
    category: "Fountain Installations",
    description:
      "Multi-layered stone-clad waterfall cascade with a curved boulder pond edge, concealed recirculation filtration, and tropical fern and peace-lily border planting.",
    servicesProvided: ["Fountain Installation", "Pond Waterproofing", "Tropical Planting"],
    image: "/assets/images/projects/proj-waterfall-pond.jpg",
    featured: true,
  },
  {
    id: "flagstone-arbor-walkway",
    name: "Flagstone Garden Walkway & Rose Arbor",
    location: "Tamil Nadu, India",
    category: "Garden Development",
    description:
      "Irregular natural flagstone path bordered with dwarf mondo grass, mulched perennial beds, and a timber flowering trellis arch.",
    servicesProvided: ["Pathway Hardscaping", "Planting Bed Design", "Seasonal Color Borders"],
    image: "/assets/images/projects/proj-arbor-walkway.jpg",
    featured: true,
  },
  {
    id: "layered-shrub-border",
    name: "Layered Ornamental Shrub & Perennial Border",
    location: "Coimbatore & Dharmapuri Region",
    category: "Garden Development",
    description:
      "Multi-season ornamental shrub border combining golden foliage, flowering perennials, conical evergreens, and manicured lawn turf.",
    servicesProvided: ["Ornamental Planting", "Soil Conditioning", "Lawn Care"],
    image: "/assets/images/projects/proj-shrub-border.jpg",
    featured: true,
  },
  {
    id: "stacked-stone-fountain",
    name: "Tiered Outdoor Stone Cascade Fountain",
    location: "Tamil Nadu, India",
    category: "Fountain Installations",
    description:
      "Sculpted stacked-rock courtyard fountain with warm underwater LED accents and surrounding palm and ficus greenery.",
    servicesProvided: ["Custom Fountain Setup", "Submersible Lighting", "Surround Planting"],
    image: "/assets/images/projects/proj-stone-cascade.jpg",
    featured: true,
  },
  {
    id: "automated-drip-sprinkler",
    name: "Automated Lawn Sprinkler & Drip Network",
    location: "Tamil Nadu, India",
    category: "Irrigation Projects",
    description:
      "Zoned automated irrigation layout combining root-zone inline drip laterals and calibrated rotary sprinklers for uniform turf hydration with minimal water loss.",
    servicesProvided: ["Drip Irrigation", "Sprinkler Calibration", "Zone Automation"],
    image: "/assets/images/projects/proj-sprinkler-network.jpg",
    featured: true,
  },
  {
    id: "landscape-3d-to-build",
    name: "2D Blueprint & 3D Landscape Visualization",
    location: "Coimbatore Studio",
    category: "Landscape Renovation",
    description:
      "Complete architectural 2D masterplan and 3D visual walkthrough allowing homeowners to preview hardscape geometry, pergola placement, and planting layers before site execution.",
    servicesProvided: ["2D Architectural Plan", "3D Rendering", "Site Renovation"],
    image: "/assets/images/projects/proj-backyard-layout.jpg",
    beforeImage: "/assets/images/projects/plan-2d.jpg",
    featured: true,
  },
  {
    id: "curated-shrub-lawn",
    name: "Formal Hedge & Flowering Lawn Estate",
    location: "Tamil Nadu, India",
    category: "Institutional Landscaping",
    description:
      "Expansive manicured lawn framed with clipped ornamental shrubs, flowering beds, and shaded perimeter walkways maintained for year-round visual clarity.",
    servicesProvided: ["Institutional Lawn", "Hedge Shaping", "Annual Maintenance (AMC)"],
    image: "/assets/images/projects/proj-formal-hedge.jpg",
  },
  {
    id: "mosaic-floral-pathway",
    name: "Mosaic Stone Pathway & Terracotta Courtyard",
    location: "Tamil Nadu, India",
    category: "Terrace Gardens",
    description:
      "Artisanal inlaid stone walkway flanked by vibrant marigold beds, terracotta planter groupings, and compact container greenery.",
    servicesProvided: ["Terrace & Courtyard Design", "Planter Styling", "Seasonal Floriculture"],
    image: "/assets/images/projects/proj-garden-path.jpg",
  },
  {
    id: "commercial-lawn-grounds",
    name: "Commercial Green Campus & Lawn Maintenance",
    location: "Coimbatore, Tamil Nadu",
    category: "Commercial Landscaping",
    description:
      "Clean perimeter greenways, structured planting beds, and scheduled mowing and fertilization keeping commercial grounds welcoming year-round.",
    servicesProvided: ["Commercial Landscaping", "Lawn Mowing", "Organic Fertilization"],
    image: "/assets/images/projects/proj-commercial-campus.jpg",
  },
  {
    id: "inline-drip-beds",
    name: "Inline Root-Zone Drip System for Planting Beds",
    location: "Dharmapuri, Tamil Nadu",
    category: "Irrigation Projects",
    description:
      "Precision inline drip lateral network engineered to nourish young trees and shrub beds directly at the root collar while cutting water evaporation.",
    servicesProvided: ["Inline Drip Setup", "Pressure Regulation", "Water Conservation"],
    image: "/assets/images/projects/proj-inline-drip.jpg",
  },
  {
    id: "residential-lawn-renovation",
    name: "Residential Lawn & Planting Bed Revival",
    location: "Tamil Nadu, India",
    category: "Landscape Renovation",
    description:
      "Rejuvenated residential lawn incorporating fresh soil aeration, organic manure enrichment, structured planting beds, and pruned boundary hedges.",
    servicesProvided: ["Soil Reconditioning", "Planting Bed Rebuild", "Weed Control"],
    image: "/assets/images/projects/proj-lawn-revival.jpg",
  },
];

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  intro: string;
  heroImage: string;
  galleryImages: string[];
  iconName: "sprout" | "compass" | "droplets" | "waves" | "scissors" | "layers";
  accentBg: "green" | "brown" | "beige" | "forest";
  options: string[];
  benefits: string[];
  faqs: { q: string; a: string }[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "gardening-services",
    title: "Gardening Services",
    shortTitle: "Gardening Services",
    tagline: "Specialized garden care tailored to residential & commercial spaces.",
    summary:
      "Garden development, lawn establishment, organic soil preparation, pruning, and customized plant health care.",
    intro:
      "Explore our range of specialized garden services designed to cater to diverse outdoor needs and preferences. Whether cultivating fresh homegrown produce, creating a tranquil haven for butterflies and birds, or adorning your property with ornamental and exotic flora, our team practices eco-conscious organic care without unnecessary chemicals or water waste.",
    heroImage: "/assets/images/services/gardening-hero.jpg",
    galleryImages: [
      "/assets/images/hero/shrub-garden-04.jpg",
      "/assets/images/services/gardening-mowing.jpg",
      "/assets/images/services/gardening-landscape.jpg",
    ],
    iconName: "sprout",
    accentBg: "green",
    options: [
      "Vegetable Garden",
      "Fruit Garden",
      "Herbal Garden",
      "Butterfly Garden",
      "Organic Garden",
      "Ornamental & Exotic Garden",
      "Container & Terrace Garden",
      "Lawn Establishment & Pruning",
    ],
    benefits: [
      "Eco-conscious organic soil preparation and plant nutrition",
      "Reduced water waste through moisture-retentive planting beds",
      "Balanced flora selection suited to Tamil Nadu & South Indian climates",
      "Upfront estimates and expert horticultural supervision",
    ],
    faqs: [
      {
        q: "Can Unigrow build organic vegetable or herbal gardens on small terraces?",
        a: "Yes. We design container gardens, UV-treated grow bag setups, and cocopeat-enriched beds tailored for balconies, rooftops, and residential courtyards.",
      },
      {
        q: "Do you use chemical pesticides in residential gardens?",
        a: "We prioritize organic care using neem cake, cow dung compost, bio-fertilizers (Pseudomonas, Trichoderma), and integrated natural pest management.",
      },
    ],
  },
  {
    slug: "landscape-design-services",
    title: "Landscape Design Services",
    shortTitle: "Landscape Design",
    tagline: "Turning residential, villa, and commercial grounds into living sanctuaries.",
    summary:
      "Master landscape architecture, lawn hedges, pathways, courtyards, vertical gardens, and complete execution.",
    intro:
      "Let your outdoor space be a canvas for nature's beauty, meticulously crafted by our landscape designers. From lush courtyard sanctuaries and artistic topiary to stone rock gardens, pathways, and farmhouse developments, we combine aesthetic harmony with practical durability and water conservation.",
    heroImage: "/assets/images/hero/cottage-garden-night.jpg",
    galleryImages: [
      "/assets/images/services/landscape-design.png",
      "/assets/images/hero/walkway-path.jpg",
      "/assets/images/hero/shrub-garden-01.jpg",
    ],
    iconName: "compass",
    accentBg: "brown",
    options: [
      "Residential & Villa Landscaping",
      "Commercial & Farmhouse Development",
      "Lawn Hedge & Ground Cover",
      "Courtyard & Vertical Gardens",
      "Rock Gardens & Stone Pathways",
      "Planting Beds & Parks",
      "Flowering Gardens",
      "Topiary (Plant Shaping)",
    ],
    benefits: [
      "Seamless balance of softscape greenery and hardscape stone/wood elements",
      "Custom native and ornamental tree & shrub sourcing",
      "Climate-smart planting layouts that lower ambient heat",
      "End-to-end execution from grading to final handover",
    ],
    faqs: [
      {
        q: "Do you handle both residential homes and large commercial campuses?",
        a: "Yes, we undertake projects ranging from compact home courtyards and terrace gardens to farmlands, resorts, institutional campuses, and commercial properties.",
      },
      {
        q: "How do you begin a new landscape design project?",
        a: "We start with a site inspection and consultation, followed by 2D layout planning, plant/material selection, and turnkey execution.",
      },
    ],
  },
  {
    slug: "fountain-installations",
    title: "Fountain Installations",
    shortTitle: "Fountain Installations",
    tagline: "Serene water features, cascading waterfalls, koi ponds, and lotus pools.",
    summary:
      "Custom indoor and outdoor fountains, artificial stone waterfalls, fish ponds, and circulation systems.",
    intro:
      "Elevate the ambiance of your surroundings with captivating water features. Our expertise spans tranquil indoor fountains, sculpted outdoor stone waterfalls, thriving fish ponds, and serene lotus ponds—engineered with clean water circulation systems and ongoing servicing.",
    heroImage: "/assets/images/projects/water-bodies.jpg",
    galleryImages: [
      "/assets/images/services/fountain-feature.jpg",
      "/assets/images/projects/fountain-uy.jpg",
      "/assets/images/services/fountain-service.png",
    ],
    iconName: "waves",
    accentBg: "forest",
    options: [
      "Indoor Decorative Fountains",
      "Outdoor Garden Fountains",
      "Artificial Stone Waterfalls",
      "Fish & Koi Ponds",
      "Lotus & Aquatic Ponds",
      "Pump & Filtration Maintenance",
    ],
    benefits: [
      "Creates natural acoustic tranquility and natural evaporative cooling",
      "Engineered recirculation pumps minimize daily water top-ups",
      "Integrated warm architectural lighting for evening ambience",
      "Custom stone, slate, and natural rock finishes",
    ],
    faqs: [
      {
        q: "How does the fountain installation process work?",
        a: "After a site consultation, we recommend the right water feature scale, basin waterproofing, pump capacity, and stone finish, then handle full installation and testing.",
      },
      {
        q: "What sort of aftercare is needed for water features and ponds?",
        a: "We provide periodic filter cleaning, pump servicing, and aquatic plant care either on-call or under an Annual Maintenance Contract (AMC).",
      },
    ],
  },
  {
    slug: "irrigation-system-setup",
    title: "Irrigation System Setup",
    shortTitle: "Irrigation Systems",
    tagline: "Precision water management for lush lawns, beds, and plantations.",
    summary:
      "Automated drip irrigation, inline root-zone lines, and calibrated lawn sprinkler networks.",
    intro:
      "Ensure the health and vibrancy of your green spaces with our advanced irrigation solutions. From automated root-zone drip irrigation to strategically calibrated pop-up and impact sprinklers, every drop is delivered efficiently to conserve water while sustaining vigorous plant growth.",
    heroImage: "/assets/images/services/irrigation-feature.jpg",
    galleryImages: [
      "/assets/images/projects/drip-irrigation.jpg",
      "/assets/images/projects/inline-drip.jpg",
      "/assets/images/projects/sprinkler-impact.jpg",
    ],
    iconName: "droplets",
    accentBg: "beige",
    options: [
      "Automated Drip Irrigation",
      "Manual Drip Networks",
      "Lawn Pop-up & Impact Sprinklers",
      "Terrace & Vertical Garden Micro-Drip",
      "Timer & Zone Controller Setup",
      "Water-Efficient Distribution Audits",
    ],
    benefits: [
      "Delivers water directly to root zones, reducing evaporation and runoff",
      "Consistent hydration even while homeowners or facility staff travel",
      "Prevents fungal foliage issues caused by irregular manual overwatering",
      "Scalable for residential lawns, estates, and agricultural farms",
    ],
    faqs: [
      {
        q: "Can an automated irrigation system be added to an existing garden?",
        a: "Yes. We retrofit inline drip tubing and zoned sprinkler heads into established lawns and shrub beds with minimal disruption.",
      },
      {
        q: "What is the difference between drip and sprinkler irrigation?",
        a: "Drip irrigation targets shrub beds, hedges, pots, and trees at the root, while calibrated sprinklers provide uniform coverage across open grass lawns.",
      },
    ],
  },
  {
    slug: "garden-maintenance-services",
    title: "Garden Maintenance Services (AMC)",
    shortTitle: "Garden Maintenance",
    tagline: "Scheduled annual garden care so your outdoors stay vibrant year-round.",
    summary:
      "Lawn mowing, pruning, weed control, timed fertilization, aeration, overseeding, and seasonal dressing.",
    intro:
      "Experience effortless garden upkeep with our dedicated Annual Maintenance Contracts (AMC). From timed organic fertilization and planting bed maintenance to lawn aeration, overseeding, weed control, and plant dressing, our supervisors and gardeners keep your property immaculate every season.",
    heroImage: "/assets/images/services/maintenance-walls.jpg",
    galleryImages: [
      "/assets/images/services/gardening-mowing.jpg",
      "/assets/images/hero/shrub-garden-02.jpg",
      "/assets/images/projects/efekto-lawn.jpg",
    ],
    iconName: "scissors",
    accentBg: "green",
    options: [
      "Scheduled Lawn Mowing & Edging",
      "Plant Pruning & Hedge Shaping",
      "Timed Organic Fertilization",
      "Planting Bed Maintenance",
      "Aeration & Overseeding",
      "Lawn Weed Control Treatments",
      "Plant Dressing & Seasonal Clean-ups",
      "Pest & Plant-Health Monitoring",
    ],
    benefits: [
      "Trained gardeners and supervisors following structured visit schedules",
      "Proactive pest and nutrient monitoring prevents costly plant loss",
      "Keeps lawns dense, weed-free, and evenly manicured",
      "Flexible weekly, bi-weekly, or monthly AMC plans",
    ],
    faqs: [
      {
        q: "What does a typical Unigrow AMC package include?",
        a: "AMC packages cover routine mowing, pruning, weeding, organic fertilization, watering checks, bed dressing, and plant health inspection.",
      },
      {
        q: "Do you offer AMC for apartments, factories, and institutions?",
        a: "Yes. We maintain residential villas, gated communities, corporate campuses, schools, and industrial green belts across Tamil Nadu.",
      },
    ],
  },
  {
    slug: "professional-design-services",
    title: "Professional Design Services",
    shortTitle: "Design & 3D Plans",
    tagline: "Detailed 2D architectural blueprints and immersive 3D garden walkthroughs.",
    summary:
      "2D master plans, 3D garden visualizations, walkthrough animations, and concept consultations.",
    intro:
      "Your dream garden is a canvas of endless possibilities, and our design studio provides the blueprints that bring it to life. Our detailed 2D plans map every hardscape, plant bed, and utility line clearly, while immersive 3D renders and walkthrough animations let you step inside your finished oasis before construction begins.",
    heroImage: "/assets/images/projects/plan-3d.jpg",
    galleryImages: [
      "/assets/images/projects/plan-2d.jpg",
      "/assets/images/projects/plan-3d.jpg",
      "/assets/images/services/design-service.png",
    ],
    iconName: "layers",
    accentBg: "brown",
    options: [
      "2D Architectural Landscape Plans",
      "3D Garden Visualizations",
      "Walkthrough Animation Videos",
      "Residential Concept Masterplans",
      "Commercial Site Concepts",
      "Material & Lighting Moodboards",
    ],
    benefits: [
      "Eliminates guesswork before civil and planting work begins",
      "Accurate spatial planning for pathways, seating, pergolas, and lighting",
      "Clear visual alignment between homeowners, architects, and site crews",
      "Optimizes budget allocation across hardscape and softscape zones",
    ],
    faqs: [
      {
        q: "Can I order just 2D and 3D design visualization before deciding on execution?",
        a: "Yes. Our Design Services can be booked standalone or seamlessly combined with full Unigrow turnkey execution.",
      },
      {
        q: "What deliverables do I receive?",
        a: "Depending on your selected scope, deliverables include scaled 2D CAD/PNG plans, high-resolution 3D rendered views, and walkthrough animation videos.",
      },
    ],
  },
];

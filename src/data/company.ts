export const COMPANY = {
  name: "Unigrow Garden Shop & Landscapes",
  shortName: "UNIGROW",
  tagline: "Make Your Plants Happy and Healthy",
  foundedYear: 2013,
  evolvedYear: 2018,
  parentCompany: "Aginex Business Ventures Pvt Ltd",
  originalName: "Agile India Exports",
  founder: "Dr. P. Vimalanathan",
  logoUrl: "/assets/images/brand/unigrow-logo-circle.png",
  logoRawUrl: "/assets/images/brand/unigrow-logo.jpg",
  officialWebsite: "https://unigrowlandscapes.com/",
  email: "info@unigrowlandscapes.com",
  phones: ["+91 7904883484", "+91 6380887349"],
  whatsappNumber: "917904883484",
  whatsappAlt: "919655788773",
  offices: [
    {
      title: "Coimbatore Showroom & Office",
      address:
        "No.1, EB Colony Extension, Edayarpalayam Main Road, Vadavalli, Coimbatore – 641041, Tamil Nadu, India.",
      email: "cbe@unigrowlandscapes.com",
      phone: "+91 6380887349",
      mapQuery: "No.1, EB Colony Extension, Edayarpalayam Main Road, Vadavalli, Coimbatore 641041",
    },
    {
      title: "Dharmapuri Registered Office",
      address:
        "1/263 A, Devarasampatty, A. Jetty Halli Post, Dharmapuri – 636807, Tamil Nadu, India.",
      email: "info@unigrowlandscapes.com",
      phone: "+91 7904883484",
      mapQuery: "Devarasampatty, A. Jetty Halli Post, Dharmapuri 636807",
    },
    {
      title: "Dharmapuri Garden Shop Showroom",
      address:
        "7/217, F2, Old Hosur Bypass Road, A. Jetty Halli Post, Adhiyaman Kottai, Dharmapuri – 636807, Tamil Nadu, India.",
      email: "dpi@unigrowlandscapes.com",
      phone: "+91 7904883484",
      mapQuery: "Adhiyaman Kottai, Dharmapuri 636807",
    },
    {
      title: "Dindigul Branch",
      address:
        "1/405, Paraiyur, Mullipadi Post, Dindigul – 624005, Tamil Nadu, India.",
      email: "info@unigrowlandscapes.com",
      phone: "+91 7904883484",
      mapQuery: "Mullipadi Post, Dindigul 624005",
    },
  ],
  exportCountries: [
    "Maldives",
    "Qatar",
    "Bahrain",
    "Dubai",
    "Saudi Arabia",
    "Kuwait",
    "Vietnam",
    "Austria",
    "Italy",
    "Turkey",
    "South Korea",
  ],
  verifiedStats: [
    { label: "Happy Clients Partnered", value: 1200, suffix: "+" },
    { label: "Projects Delivered", value: 1350, suffix: "+" },
  ],
  vision:
    "To create a greener world where every outdoor space becomes a beautiful, sustainable and inspiring connection with nature.",
  mission:
    "To provide high-quality landscaping and gardening solutions through professional expertise, innovative designs, environmentally responsible practices and customer-focused service.",
  coreValues: [
    {
      title: "Quality & Reliability",
      desc: "Durable materials, healthy botanical stock, and disciplined execution on every site.",
    },
    {
      title: "Sustainable Development",
      desc: "Promoting organic soil care, cocopeat substrates, bio-fertilizers, and water-saving drip irrigation.",
    },
    {
      title: "Professional Expertise",
      desc: "Qualified landscape architects, horticulturists, operations leads, and dedicated field supervisors.",
    },
    {
      title: "Customer Satisfaction",
      desc: "Tailored 2D/3D design consultation and responsive aftercare built around your property.",
    },
    {
      title: "Innovation & Creativity",
      desc: "Blending custom water features, pergolas, pathways, and native flora into living sanctuaries.",
    },
    {
      title: "Environmental Responsibility",
      desc: "Eco-conscious plant health care with minimal chemical intervention and water conservation.",
    },
  ],
  whyChoose: [
    {
      title: "Professional Expertise",
      description:
        "Experienced gardening and landscaping specialists with deep knowledge of horticulture and outdoor development.",
    },
    {
      title: "Customized Solutions",
      description:
        "Every project is designed around the customer's property, microclimate, requirements, and preferences.",
    },
    {
      title: "Sustainable Practices",
      description:
        "We promote organic gardening, efficient drip and sprinkler irrigation, and environmentally responsible landscape management.",
    },
    {
      title: "Complete Solutions",
      description:
        "Design, 2D/3D planning, installation, garden supplies, and annual maintenance delivered through one dedicated team.",
    },
    {
      title: "Quality Commitment",
      description:
        "Focused on reliable materials, experienced workmanship, and long-term botanical health.",
    },
    {
      title: "Creative Designs",
      description:
        "Combining aesthetics, functionality, and natural elements to craft enduring outdoor environments.",
    },
  ],
  process: [
    {
      step: "01",
      title: "Consultation",
      description:
        "Understand the customer's requirements, site soil conditions, sunlight exposure, and outdoor space goals.",
    },
    {
      step: "02",
      title: "Planning & Design",
      description:
        "Develop a customized landscape plan with 2D architectural layouts, plant selection, and 3D walkthrough visualization.",
    },
    {
      step: "03",
      title: "Implementation",
      description:
        "Execute soil preparation, hardscaping, irrigation networks, water features, and planting professionally.",
    },
    {
      step: "04",
      title: "Maintenance",
      description:
        "Provide continued garden care, seasonal fertilization, pruning, and AMC support so your landscape thrives.",
    },
  ],
  socials: [
    {
      name: "Instagram",
      href: "https://www.instagram.com/unigrow_landscapes?dmpr=MjllbmcxYWVsY3Y4",
    },
    {
      name: "Facebook",
      href: "https://www.facebook.com/share/1FRbLYAyjd/",
    },
    {
      name: "YouTube",
      href: "https://youtube.com/@unigrowgardenshoplandscape9744?si=WCi-ZBsR85Cnccj5",
    },
    {
      name: "Twitter",
      href: "https://x.com/UnigrowS?s=20",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/company/unigrow-garden-shop/",
    },
  ],
};

export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

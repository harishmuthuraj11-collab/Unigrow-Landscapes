export interface TeamMember {
  name: string;
  qualification: string;
  role: string;
  group: "founder" | "management" | "technical";
  image?: string;
  bio?: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Dr. P. Vimalanathan",
    qualification: "Founder",
    role: "Founder & Managing Visionary",
    group: "founder",
    image: "/assets/images/hero/founder-vimalanathan.jpg",
    bio: "Founded Agile India Exports in 2013, evolving it into Aginex Business Ventures Pvt Ltd (2018) and Unigrow Garden Shop & Landscapes, leading 1,350+ projects for 1,200+ clients across India and international markets.",
  },
  {
    name: "Mr. P. Dhanasekaran",
    qualification: "MBA",
    role: "Director",
    group: "management",
    image: "/assets/images/team/dhanasekaran.jpg",
  },
  {
    name: "Mr. Gopu Palanimuthu",
    qualification: "BCA",
    role: "IT Head",
    group: "management",
    image: "/assets/images/team/gopu-palanimuthu.jpg",
  },
  {
    name: "Mr. Thiag Narayanan",
    qualification: "BBA",
    role: "Business Development & Procurement Head",
    group: "management",
    image: "/assets/images/team/thiag-narayanan.jpg",
  },
  {
    name: "Mrs. H.N. Radha",
    qualification: "MBA",
    role: "Finance & Accounts",
    group: "management",
    image: "/assets/images/team/radha.jpg",
  },
  {
    name: "Mr. Hari Loganathan",
    qualification: "M.Sc",
    role: "Business Development Head",
    group: "management",
    image: "/assets/images/team/hari-loganathan.jpg",
  },
  {
    name: "Mr. Vijay",
    qualification: "B. Arch",
    role: "Landscaping Architect Designer",
    group: "technical",
    image: "/assets/images/team/vijay.jpg",
  },
  {
    name: "Mr. Anbarasan",
    qualification: "Dip.",
    role: "Operations Specialist",
    group: "technical",
    image: "/assets/images/team/anbarasan.jpg",
  },
  {
    name: "Mr. Akash",
    qualification: "Dip.",
    role: "Plant Maintenance Specialist",
    group: "technical",
    image: "/assets/images/team/akash.jpg",
  },
  {
    name: "Mr. Sathish Kumar",
    qualification: "M.Sc",
    role: "Landscaper",
    group: "technical",
    image: "/assets/images/team/sathish-kumar.jpg",
  },
  {
    name: "Mr. Manivannan",
    qualification: "Dip.",
    role: "Landscaper",
    group: "technical",
    image: "/assets/images/team/manivannan.png",
  },
];

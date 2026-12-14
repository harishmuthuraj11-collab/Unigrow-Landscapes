export interface Testimonial {
  headline: string;
  quote: string;
  focus: string;
  attribution: string;
}

// Verbatim verified client reviews published on https://unigrowlandscapes.com/
export const TESTIMONIALS: Testimonial[] = [
  {
    headline: "Experienced Crew",
    quote:
      "The team at Unigrow knows their stuff! I’ve tried other gardening services before, but Unigrow’s expertise stands out. From irrigation solutions to their creative garden designs, they’ve taken my outdoor space to the next level.",
    focus: "Irrigation & Garden Design",
    attribution: "Verified Unigrow Client",
  },
  {
    headline: "Excellent Work",
    quote:
      "I’m a proud owner of a Unigrow-designed garden, and it’s my pride and joy. Their attention to detail and passion for plants shines through in every aspect. Their 3D design services not only helped me visualize the final result, but when it was brought to life, it surpassed my expectations!",
    focus: "3D Design Visualization & Execution",
    attribution: "Verified Unigrow Client",
  },
  {
    headline: "Great One",
    quote:
      "Unigrow’s maintenance services have been a game-changer for me. My garden looks better than ever, and I don’t have to worry about a thing. Their eco-friendly approach is a big plus for me, too!",
    focus: "Eco-Friendly Garden Maintenance",
    attribution: "Verified Unigrow Client",
  },
  {
    headline: "Very Good",
    quote:
      "I can’t recommend Unigrow enough! They installed a beautiful fountain in my garden that has become the centerpiece of my outdoor space. It’s a pleasure working with a team that’s so dedicated to their craft.",
    focus: "Fountain Installation & Team Support",
    attribution: "Verified Unigrow Client",
  },
];

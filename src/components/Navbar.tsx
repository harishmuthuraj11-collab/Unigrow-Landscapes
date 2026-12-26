import {
  Leaf,
  Clock,
  Phone,
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  Youtube,
} from "lucide-react";
import { COMPANY } from "../data/company";
import { ScrollMorphNavbar, type ScrollMorphNavLink } from "./ScrollMorphNavbar";

interface NavbarProps {
  onOpenQuote: (defaultService?: string) => void;
}

const NAV_LINKS: ScrollMorphNavLink[] = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/products", label: "Products" },
  { to: "/projects", label: "Projects" },
  { to: "/exports", label: "Exports" },
  { to: "/about", label: "About Us" },
  { to: "/team", label: "Team" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact Us" },
];

const SOCIAL_ICONS = [
  { name: "Instagram", Icon: Instagram },
  { name: "Facebook", Icon: Facebook },
  { name: "YouTube", Icon: Youtube },
  { name: "Twitter", Icon: Twitter },
  { name: "LinkedIn", Icon: Linkedin },
];

export function Navbar({ onOpenQuote }: NavbarProps) {
  return (
    <>
      {/* Top Utility Info Bar */}
      <div className="w-full border-b border-[#E4EBE0] bg-[#F7F9F4] text-[#4E5B4E]">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6">
          <div className="flex items-center gap-1.5 font-medium text-[#3B4A3B]">
            <Leaf className="h-3.5 w-3.5 text-[#4E6E2A]" />
            <span>Welcome to {COMPANY.name}</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-5">
            <span className="hidden md:inline-flex items-center gap-1.5 text-[#526052]">
              <Clock className="h-3.5 w-3.5 text-[#4E6E2A]" />
              <span>Mon – Sat: 8:30 AM – 6:30 PM</span>
            </span>

            <a
              href={`tel:${COMPANY.phones[0].replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 font-medium text-[#182919] hover:text-[#4E6E2A] transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-[#4E6E2A]" />
              <span>{COMPANY.phones[0]}</span>
            </a>

            <div className="hidden sm:flex items-center gap-1.5">
              {SOCIAL_ICONS.map(({ name, Icon }) => {
                const match = COMPANY.socials.find((s) => s.name === name);
                return (
                  <a
                    key={name}
                    href={match?.href || COMPANY.officialWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#1D3C20] text-white hover:bg-[#4E6E2A] transition-colors"
                  >
                    <Icon className="h-3 w-3" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Morph Navigation Bar */}
      <ScrollMorphNavbar
        links={NAV_LINKS}
        onOpenQuote={onOpenQuote}
        navHeight={72}
        compactHeight={58}
        floatOffset={14}
        maxWidth={1240}
        breakpoint={1024}
        offset={40}
      />
    </>
  );
}

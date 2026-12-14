import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";
import { COMPANY } from "../data/company";

interface NavbarProps {
  onOpenQuote: (defaultService?: string) => void;
}

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/products", label: "Products" },
  { to: "/projects", label: "Projects" },
  { to: "/team", label: "Our Team" },
  { to: "/contact", label: "Contact" },
];

export function Navbar({ onOpenQuote }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-3 sm:top-4 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className={`pointer-events-auto mx-auto flex max-w-[1320px] items-center justify-between rounded-full px-3.5 py-2 sm:px-5 sm:py-2.5 transition-all duration-300 ${
          scrolled
            ? "bg-[#073B2D]/88 shadow-[0_18px_45px_rgba(4,24,18,0.45)] border border-[#F4EBDD]/22 backdrop-blur-xl"
            : "glass-forest shadow-[0_12px_36px_rgba(4,24,18,0.32)]"
        }`}
      >
        {/* Left: Original UNIGROW logo + Company name */}
        <Link
          to="/"
          className="group flex items-center gap-2.5 sm:gap-3 focus:outline-none shrink-0"
        >
          <span className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-[#F4EBDD] p-0.5 ring-1 ring-[#F4EBDD]/40 shadow-sm transition-transform duration-300 group-hover:scale-105">
            <img
              src={COMPANY.logoUrl}
              alt="Unigrow original logo"
              className="h-full w-full rounded-full object-contain"
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-editorial text-lg sm:text-xl font-semibold tracking-wide text-[#F8F5EC]">
              UNIGROW
            </span>
            <span className="text-[10px] sm:text-[11px] tracking-[0.12em] uppercase text-[#D9C3A0]">
              Garden Shop &amp; Landscapes
            </span>
          </span>
        </Link>

        {/* Center/Right Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-1 xl:gap-2">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `relative px-3 py-1.5 text-[13.5px] font-medium tracking-wide rounded-full transition-colors duration-200 ${
                  isActive
                    ? "text-[#F8F5EC] bg-[#17634B]/75 after:absolute after:bottom-0.5 after:left-3 after:right-3 after:h-[1.5px] after:bg-[#B9D96C] after:rounded-full"
                    : "text-[#F4EBDD]/85 hover:text-[#B9D96C] hover:bg-[#17634B]/35"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Right: Highlighted Get a Quote + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenQuote()}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#D9C3A0] hover:bg-[#B9D96C] px-4 py-2 text-xs sm:text-[13px] font-semibold text-[#193D2D] shadow-sm transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
          >
            <span>Get a Quote</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F4EBDD]/20 bg-[#0D4939]/80 text-[#F8F5EC] hover:bg-[#17634B] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="pointer-events-auto lg:hidden mx-auto mt-2 max-w-[1320px] rounded-3xl glass-forest p-4 shadow-2xl border border-[#F4EBDD]/20">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[#17634B] text-[#B9D96C]"
                      : "text-[#F8F5EC] hover:bg-[#17634B]/50"
                  }`
                }
              >
                <span>{link.label}</span>
                <ArrowRight className="h-4 w-4 opacity-60" />
              </NavLink>
            ))}
            <NavLink
              to="/blog"
              className={({ isActive }) =>
                `flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#17634B] text-[#B9D96C]"
                    : "text-[#F8F5EC] hover:bg-[#17634B]/50"
                }`
              }
            >
              <span>Knowledge Centre (Blog)</span>
              <ArrowRight className="h-4 w-4 opacity-60" />
            </NavLink>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenQuote();
              }}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#B9D96C] px-5 py-3 text-sm font-semibold text-[#193D2D]"
            >
              <span>Get a Quote</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

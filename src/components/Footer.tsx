import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  Youtube,
} from "lucide-react";
import { COMPANY } from "../data/company";
import { SERVICES } from "../data/services";

const FOOTER_SOCIALS = [
  { name: "Instagram", Icon: Instagram },
  { name: "Facebook", Icon: Facebook },
  { name: "YouTube", Icon: Youtube },
  { name: "Twitter", Icon: Twitter },
  { name: "LinkedIn", Icon: Linkedin },
];

export function Footer() {
  const prefersReduced = useReducedMotion();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(
    null
  );
  const [loading, setLoading] = useState(false);

  async function handleSubscribe(e: FormEvent) {
    e.preventDefault();
    setStatus(null);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus({ ok: false, text: "Please enter a valid email address." });
      return;
    }
    setLoading(true);
    try {
      const resp = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await resp.json();
      if (resp.ok && data.ok) {
        setStatus({ ok: true, text: data.message });
        setEmail("");
      } else {
        setStatus({
          ok: false,
          text: data.error || "Unable to subscribe right now.",
        });
      }
    } catch {
      setStatus({
        ok: false,
        text: "Subscription service unreachable right now.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-auto">
      {/* Olive-Green Newsletter Strip */}
      <section className="bg-white px-4 py-8 sm:px-6">
        <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-2xl bg-[#4E6E2A] px-6 py-7 text-white shadow-[0_14px_34px_rgba(29,60,32,0.16)] sm:px-10 sm:py-8">
          <svg
            aria-hidden="true"
            viewBox="0 0 120 120"
            className="pointer-events-none absolute -left-4 bottom-0 h-28 w-28 text-white/15"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M22 110C30 76 52 46 88 24" />
            <path d="M35 84C20 75 18 58 28 45C42 52 46 68 35 84Z" />
            <path d="M56 58C44 45 45 28 58 18C70 28 70 46 56 58Z" />
            <path d="M62 72C78 65 94 70 100 84C86 92 70 86 62 72Z" />
          </svg>

          <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="lg:pl-10">
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Stay Updated with Gardening Tips &amp; Offers
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-white/85">
                Subscribe to our seasonal newsletter and never miss an update!
              </p>
            </div>

            <div className="w-full max-w-md">
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row overflow-hidden rounded-xl bg-white p-1 shadow-sm"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  aria-label="Email address for gardening tips and offers"
                  className="flex-1 bg-transparent px-4 py-2.5 text-sm text-[#182919] placeholder-[#7A8778] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1D3C20] hover:bg-[#142B16] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer shrink-0"
                >
                  <span>{loading ? "Joining..." : "Subscribe"}</span>
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
              {status && (
                <p
                  className={`mt-2 flex items-center gap-1.5 text-xs ${
                    status.ok ? "text-white" : "text-[#FDE8DF]"
                  }`}
                >
                  {status.ok && (
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  )}
                  <span>{status.text}</span>
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Template-Matched Deep Organic Charcoal-Pine Footer */}
      <footer className="relative overflow-hidden bg-[#141A13] text-white">
        <div className="relative z-10 mx-auto max-w-[1240px] px-4 pt-12 pb-4 sm:px-6">
          {/* Existing 5-Column Footer Content Preserved Unchanged */}
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 pb-6">
            {/* Brand Column */}
            <div className="lg:col-span-3 space-y-4">
              <Link to="/" className="inline-flex items-center gap-3">
                <span className="h-10 w-10 rounded-full bg-white p-0.5 shrink-0">
                  <img
                    src={COMPANY.logoUrl}
                    alt="Unigrow Garden Shop & Landscapes Logo"
                    className="h-full w-full rounded-full object-contain"
                  />
                </span>
                <div className="leading-tight">
                  <p className="text-base font-extrabold tracking-tight text-white">
                    Unigrow
                  </p>
                  <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#C9EE63]">
                    Landscapes
                  </p>
                </div>
              </Link>

              <p className="text-xs sm:text-[13px] leading-relaxed text-[#A7B5A3]">
                Founded in 2013 by {COMPANY.founder} under{" "}
                {COMPANY.parentCompany}. We cultivate healthier green spaces,
                sustainable landscapes, and export-grade horticultural supplies.
              </p>

              <div className="flex items-center gap-2 pt-1">
                {FOOTER_SOCIALS.map(({ name, Icon }) => {
                  const match = COMPANY.socials.find((s) => s.name === name);
                  return (
                    <a
                      key={name}
                      href={match?.href || COMPANY.officialWebsite}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={name}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#D7E6D4] hover:bg-[#C9EE63] hover:text-[#141A13] transition-colors"
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8E9D8A]">
                Quick Links
              </h3>
              <ul className="space-y-2 text-xs sm:text-[13px] text-[#C8D3C4]">
                {[
                  { label: "Home", to: "/" },
                  { label: "About Us", to: "/about" },
                  { label: "Services", to: "/services" },
                  { label: "Products", to: "/products" },
                  { label: "Exports", to: "/exports" },
                  { label: "Projects", to: "/projects" },
                  { label: "Contact Us", to: "/contact" },
                ].map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="hover:text-[#C9EE63] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="lg:col-span-3 space-y-3">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8E9D8A]">
                Services
              </h3>
              <ul className="space-y-2 text-xs sm:text-[13px] text-[#C8D3C4]">
                {SERVICES.map((s) => (
                  <li key={s.slug}>
                    <Link
                      to={`/services/${s.slug}`}
                      className="hover:text-[#C9EE63] transition-colors"
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8E9D8A]">
                Resources
              </h3>
              <ul className="space-y-2 text-xs sm:text-[13px] text-[#C8D3C4]">
                <li>
                  <Link
                    to="/blog"
                    className="hover:text-[#C9EE63] transition-colors"
                  >
                    Gardening Guides
                  </Link>
                </li>
                <li>
                  <Link
                    to="/team"
                    className="hover:text-[#C9EE63] transition-colors"
                  >
                    Leadership &amp; Team
                  </Link>
                </li>
                <li>
                  <Link
                    to="/products?category=Cocopeat"
                    className="hover:text-[#C9EE63] transition-colors"
                  >
                    Cocopeat Exports
                  </Link>
                </li>
                <li>
                  <Link
                    to="/products?category=Bio%20Fertilizers"
                    className="hover:text-[#C9EE63] transition-colors"
                  >
                    Bio Fertilizers
                  </Link>
                </li>
                <li>
                  <Link
                    to="/products?category=Live%20Plants"
                    className="hover:text-[#C9EE63] transition-colors"
                  >
                    Live Plants Library
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Us */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8E9D8A]">
                Contact Us
              </h3>
              <ul className="space-y-2.5 text-xs text-[#C8D3C4]">
                <li className="flex items-start gap-2">
                  <Phone className="h-3.5 w-3.5 text-[#C9EE63] shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-0.5">
                    {COMPANY.phones.map((ph) => (
                      <a
                        key={ph}
                        href={`tel:${ph.replace(/\s+/g, "")}`}
                        className="hover:text-white transition-colors"
                      >
                        {ph}
                      </a>
                    ))}
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <Mail className="h-3.5 w-3.5 text-[#C9EE63] shrink-0 mt-0.5" />
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="hover:text-white transition-colors break-all"
                  >
                    {COMPANY.email}
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="h-3.5 w-3.5 text-[#C9EE63] shrink-0 mt-0.5" />
                  <span>
                    Vadavalli, Coimbatore &amp; Adhiyaman Kottai, Dharmapuri,
                    Tamil Nadu
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Copyright & Backlink Row */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10 pt-5 text-center sm:text-left text-xs text-[#8E9D8A]">
            <p>
              &copy; {new Date().getFullYear()} {COMPANY.name} (
              {COMPANY.parentCompany}). All rights reserved.
            </p>
            <p>
              Crafted and powered by{" "}
              <a
                href="https://shriprocraft.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#C9EE63] hover:text-white underline decoration-[#C9EE63]/40 transition-colors"
              >
                Shri Pro Craft
              </a>
            </p>
          </div>
        </div>

        {/* Oversized Animated Dancing Wordmark + Lush Botanical Grass & Leaves Overlay */}
        <div
          aria-hidden="true"
          className="relative mt-2 select-none overflow-hidden pt-6"
        >
          <p className="flex items-end justify-center font-extrabold tracking-[-0.04em] leading-[0.82] text-[#EFF5E8] text-[22vw] sm:text-[18vw] lg:text-[15.5rem] whitespace-nowrap">
            {"Unigrow".split("").map((char, idx) => (
              <motion.span
                key={char + idx}
                className="inline-block origin-bottom"
                animate={
                  prefersReduced
                    ? undefined
                    : {
                        y: [0, -16, 4, -8, 0],
                        rotate: [0, -3.5, 3, -2, 0],
                        scaleY: [1, 1.04, 0.97, 1.02, 1],
                      }
                }
                transition={{
                  duration: 3.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: idx * 0.16,
                }}
              >
                {char}
              </motion.span>
            ))}
          </p>

          {/* Left Lush Grass Tuft SVG */}
          <svg
            viewBox="0 0 360 180"
            className="pointer-events-none absolute -bottom-1 left-0 h-28 sm:h-40 lg:h-48 w-auto"
            fill="none"
          >
            <path d="M12 180 C16 115 4 55 -8 10 C18 65 28 125 28 180 Z" fill="#4E6E2A" />
            <path d="M28 180 C38 110 30 42 18 0 C44 54 52 118 46 180 Z" fill="#6D9737" />
            <path d="M46 180 C58 124 68 65 86 18 C78 80 68 135 64 180 Z" fill="#3D5920" />
            <path d="M62 180 C76 112 96 60 124 22 C102 82 88 132 82 180 Z" fill="#7CA844" />
            <path d="M84 180 C92 128 118 76 146 42 C122 92 108 138 102 180 Z" fill="#527829" />
            <path d="M104 180 C118 136 142 98 168 68 C142 112 126 146 122 180 Z" fill="#88B54C" opacity="0.85" />
          </svg>

          {/* Right Lush Grass Tuft SVG */}
          <svg
            viewBox="0 0 360 180"
            className="pointer-events-none absolute -bottom-1 right-0 h-28 sm:h-40 lg:h-48 w-auto"
            fill="none"
          >
            <path d="M348 180 C342 115 354 55 366 10 C340 65 330 125 330 180 Z" fill="#4E6E2A" />
            <path d="M332 180 C322 110 330 42 342 0 C316 54 308 118 314 180 Z" fill="#6D9737" />
            <path d="M312 180 C300 124 290 65 272 18 C280 80 290 135 294 180 Z" fill="#3D5920" />
            <path d="M296 180 C282 112 262 60 234 22 C256 82 270 132 276 180 Z" fill="#7CA844" />
            <path d="M274 180 C266 128 240 76 212 42 C236 92 250 138 256 180 Z" fill="#527829" />
            <path d="M254 180 C240 136 216 98 190 68 C216 112 232 146 236 180 Z" fill="#88B54C" opacity="0.85" />
          </svg>

          {/* Subtle Floating Botanical Leaves Over Wordmark */}
          <svg
            viewBox="0 0 800 160"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
            fill="none"
          >
            <ellipse cx="220" cy="48" rx="9" ry="4" transform="rotate(-28 220 48)" fill="#6D9737" />
            <ellipse cx="248" cy="72" rx="7" ry="3.2" transform="rotate(24 248 72)" fill="#88B54C" />
            <ellipse cx="385" cy="36" rx="8" ry="3.5" transform="rotate(-42 385 36)" fill="#527829" />
            <ellipse cx="420" cy="64" rx="10" ry="4.2" transform="rotate(18 420 64)" fill="#7CA844" />
            <ellipse cx="565" cy="46" rx="7.5" ry="3.4" transform="rotate(-18 565 46)" fill="#88B54C" />
            <ellipse cx="595" cy="78" rx="9" ry="3.8" transform="rotate(35 595 78)" fill="#4E6E2A" />
          </svg>
        </div>
      </footer>
    </div>
  );
}

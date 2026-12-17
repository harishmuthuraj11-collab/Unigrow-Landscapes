import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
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
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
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
        setStatus({ ok: false, text: data.error || "Unable to subscribe right now." });
      }
    } catch {
      setStatus({ ok: false, text: "Subscription service unreachable right now." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-auto">
      {/* Olive-Green Newsletter Strip */}
      <section className="bg-white px-4 py-8 sm:px-6">
        <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-2xl bg-[#4E6E2A] px-6 py-7 text-white shadow-[0_14px_34px_rgba(29,60,32,0.16)] sm:px-10 sm:py-8">
          {/* Subtle Decorative Leaf Line Art */}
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
                  {status.ok && <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />}
                  <span>{status.text}</span>
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Deep Forest Green Footer */}
      <footer className="relative overflow-hidden bg-[#17331A] text-white">
        {/* Subtle Decorative Leaf Line Art Bottom Right */}
        <svg
          aria-hidden="true"
          viewBox="0 0 180 180"
          className="pointer-events-none absolute -bottom-4 right-2 h-40 w-40 text-white/10"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M160 170C140 120 110 75 60 35" />
          <path d="M132 132C150 118 158 96 146 78C128 88 122 112 132 132Z" />
          <path d="M104 94C116 74 110 50 92 38C78 56 84 80 104 94Z" />
          <path d="M98 118C74 114 54 126 48 146C68 154 90 140 98 118Z" />
        </svg>

        <div className="relative z-10 mx-auto max-w-[1240px] px-4 pt-12 pb-8 sm:px-6">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
            {/* Brand Column */}
            <div className="lg:col-span-3 space-y-4">
              <Link to="/" className="inline-flex items-center gap-3">
                <span className="h-11 w-11 rounded-full bg-white p-0.5 shrink-0">
                  <img
                    src={COMPANY.logoUrl}
                    alt="Unigrow Garden Shop & Landscapes Logo"
                    className="h-full w-full rounded-full object-contain"
                  />
                </span>
                <div className="leading-tight">
                  <p className="text-lg font-extrabold tracking-tight text-white">
                    Unigrow
                  </p>
                  <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#9DC183]">
                    Landscapes
                  </p>
                </div>
              </Link>

              <p className="text-xs sm:text-[13px] leading-relaxed text-[#B9C9B6]">
                Founded in 2013 by {COMPANY.founder} under {COMPANY.parentCompany}.
                We cultivate healthier green spaces, sustainable landscapes, and
                export-grade horticultural supplies.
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
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#274B2A] text-[#D7E6D4] hover:bg-[#4E6E2A] hover:text-white transition-colors"
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-sm font-bold text-white">Quick Links</h3>
              <ul className="space-y-2 text-xs sm:text-[13px] text-[#B9C9B6]">
                {[
                  { label: "Home", to: "/" },
                  { label: "About Us", to: "/about" },
                  { label: "Services", to: "/services" },
                  { label: "Products", to: "/products" },
                  { label: "Projects", to: "/projects" },
                  { label: "Contact Us", to: "/contact" },
                ].map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="lg:col-span-3 space-y-3">
              <h3 className="text-sm font-bold text-white">Services</h3>
              <ul className="space-y-2 text-xs sm:text-[13px] text-[#B9C9B6]">
                {SERVICES.map((s) => (
                  <li key={s.slug}>
                    <Link
                      to={`/services/${s.slug}`}
                      className="hover:text-white transition-colors"
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-sm font-bold text-white">Resources</h3>
              <ul className="space-y-2 text-xs sm:text-[13px] text-[#B9C9B6]">
                <li>
                  <Link to="/blog" className="hover:text-white transition-colors">
                    Gardening Guides
                  </Link>
                </li>
                <li>
                  <Link to="/team" className="hover:text-white transition-colors">
                    Leadership &amp; Team
                  </Link>
                </li>
                <li>
                  <Link
                    to="/products?category=Cocopeat"
                    className="hover:text-white transition-colors"
                  >
                    Cocopeat Exports
                  </Link>
                </li>
                <li>
                  <Link
                    to="/products?category=Bio%20Fertilizers"
                    className="hover:text-white transition-colors"
                  >
                    Bio Fertilizers
                  </Link>
                </li>
                <li>
                  <Link
                    to="/products?category=Live%20Plants"
                    className="hover:text-white transition-colors"
                  >
                    Live Plants Library
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Us */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-sm font-bold text-white">Contact Us</h3>
              <ul className="space-y-2.5 text-xs text-[#B9C9B6]">
                <li className="flex items-start gap-2">
                  <Phone className="h-3.5 w-3.5 text-[#9DC183] shrink-0 mt-0.5" />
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
                  <Mail className="h-3.5 w-3.5 text-[#9DC183] shrink-0 mt-0.5" />
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="hover:text-white transition-colors break-all"
                  >
                    {COMPANY.email}
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="h-3.5 w-3.5 text-[#9DC183] shrink-0 mt-0.5" />
                  <span>
                    Vadavalli, Coimbatore &amp; Adhiyaman Kottai, Dharmapuri, Tamil Nadu
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10 pt-6 text-center sm:text-left text-xs text-[#9BB098]">
            <p>
              &copy; {new Date().getFullYear()} {COMPANY.name} ({COMPANY.parentCompany}). All rights reserved.
            </p>
            <p>
              Crafted and powered by{" "}
              <a
                href="https://shriprocraft.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#CDE0B4] hover:text-white underline decoration-[#CDE0B4]/40 transition-colors"
              >
                Shri Pro Craft
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

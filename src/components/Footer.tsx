import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, ArrowRight, CheckCircle2 } from "lucide-react";
import { COMPANY, buildWhatsAppUrl } from "../data/company";
import { SERVICES } from "../data/services";
import { PRODUCT_CATEGORIES } from "../data/products";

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
    <footer className="relative bg-[#073B2D] text-[#F8F5EC] border-t border-[#F4EBDD]/15">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 pt-16 pb-10">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3.5">
              <span className="h-14 w-14 rounded-full bg-[#F4EBDD] p-0.5 ring-2 ring-[#B9D96C]/40 shadow-md shrink-0">
                <img
                  src={COMPANY.logoUrl}
                  alt="Unigrow Garden Shop & Landscapes Logo"
                  className="h-full w-full rounded-full object-contain"
                />
              </span>
              <div>
                <p className="font-editorial text-2xl font-semibold tracking-wide text-[#F8F5EC]">
                  UNIGROW
                </p>
                <p className="text-xs tracking-[0.14em] uppercase text-[#D9C3A0]">
                  Garden Shop &amp; Landscapes
                </p>
              </div>
            </Link>

            <p className="text-sm leading-relaxed text-[#F4EBDD]/80 max-w-sm">
              Founded in 2013 by Dr. P. Vimalanathan and part of{" "}
              <span className="text-[#F8F5EC] font-medium">{COMPANY.parentCompany}</span>.
              Transforming residential, commercial, and institutional spaces across Tamil
              Nadu while exporting horticultural supplies worldwide.
            </p>

            {/* Newsletter */}
            <div className="pt-2">
              <p className="font-mono-label text-[10.5px] text-[#B9D96C] mb-2">
                Seasonal Garden Notes
              </p>
              <form onSubmit={handleSubscribe} className="flex gap-2 max-w-sm">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  aria-label="Email address for garden notes"
                  className="flex-1 rounded-full border border-[#F4EBDD]/20 bg-[#0D4939] px-4 py-2 text-xs text-[#F8F5EC] placeholder-[#D9C3A0]/60 focus:border-[#B9D96C] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center gap-1 rounded-full bg-[#D9C3A0] hover:bg-[#B9D96C] px-4 py-2 text-xs font-semibold text-[#193D2D] transition-colors cursor-pointer"
                >
                  <span>{loading ? "..." : "Join"}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </form>
              {status && (
                <p
                  className={`mt-2 flex items-center gap-1.5 text-xs ${
                    status.ok ? "text-[#B9D96C]" : "text-amber-200"
                  }`}
                >
                  {status.ok && <CheckCircle2 className="h-3.5 w-3.5" />}
                  <span>{status.text}</span>
                </p>
              )}
            </div>
          </div>

          {/* Quick Navigation & Services */}
          <div className="sm:col-span-6 lg:col-span-2 space-y-3">
            <h3 className="font-mono-label text-[11px] text-[#D9C3A0]">Navigation</h3>
            <ul className="space-y-2 text-sm text-[#F4EBDD]/80">
              {[
                { label: "Home", to: "/" },
                { label: "About Us", to: "/about" },
                { label: "Our Services", to: "/services" },
                { label: "Products Catalogue", to: "/products" },
                { label: "Projects Gallery", to: "/projects" },
                { label: "Our Team", to: "/team" },
                { label: "Knowledge Centre", to: "/blog" },
                { label: "Contact Us", to: "/contact" },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="hover:text-[#B9D96C] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:col-span-6 lg:col-span-3 space-y-3">
            <h3 className="font-mono-label text-[11px] text-[#D9C3A0]">
              Services &amp; Products
            </h3>
            <ul className="space-y-2 text-sm text-[#F4EBDD]/80">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    to={`/services/${s.slug}`}
                    className="hover:text-[#B9D96C] transition-colors"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="pt-2 flex flex-wrap gap-1.5">
              {PRODUCT_CATEGORIES.filter((c) => c !== "All")
                .slice(0, 6)
                .map((cat) => (
                  <Link
                    key={cat}
                    to={`/products?category=${encodeURIComponent(cat)}`}
                    className="rounded-full border border-[#F4EBDD]/15 bg-[#0D4939]/70 px-2.5 py-0.5 text-[11px] text-[#D9C3A0] hover:border-[#B9D96C]/50 hover:text-[#B9D96C]"
                  >
                    {cat}
                  </Link>
                ))}
            </div>
          </div>

          {/* Offices & Direct Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono-label text-[11px] text-[#D9C3A0]">
              Offices &amp; Contact
            </h3>
            <div className="space-y-3 text-xs leading-relaxed text-[#F4EBDD]/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#B9D96C] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#F8F5EC]">Coimbatore Office</p>
                  <p>{COMPANY.offices[0].address}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#B9D96C] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#F8F5EC]">Dharmapuri Office</p>
                  <p>{COMPANY.offices[1].address}</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 pt-1">
                <Mail className="h-4 w-4 text-[#B9D96C] shrink-0" />
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="hover:text-[#B9D96C] transition-colors"
                >
                  {COMPANY.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-[#B9D96C] shrink-0 mt-0.5" />
                <div className="flex flex-col gap-0.5">
                  {COMPANY.phones.map((ph) => (
                    <a
                      key={ph}
                      href={`tel:${ph.replace(/\s+/g, "")}`}
                      className="hover:text-[#B9D96C] transition-colors"
                    >
                      {ph}
                    </a>
                  ))}
                </div>
              </div>
              <div className="pt-1">
                <a
                  href={buildWhatsAppUrl("Hello Unigrow Team, I would like to discuss a garden or landscaping enquiry.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#B9D96C]/40 bg-[#0D4939] px-3.5 py-1.5 text-xs font-medium text-[#B9D96C] hover:bg-[#B9D96C] hover:text-[#193D2D] transition-colors"
                >
                  WhatsApp Consultation Desk
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#F4EBDD]/15 pt-6 text-xs text-[#D9C3A0]/80">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY.name} ({COMPANY.parentCompany}). All
            rights reserved.
          </p>
          <div className="flex items-center gap-5">
            {COMPANY.socials.map((soc) => (
              <a
                key={soc.name}
                href={soc.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#B9D96C] transition-colors"
              >
                {soc.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

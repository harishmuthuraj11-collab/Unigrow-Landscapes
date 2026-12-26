import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Factory,
  Globe2,
  Leaf,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
} from "lucide-react";
import { COMPANY, buildWhatsAppUrl } from "../data/company";
import {
  EXPORT_HERITAGE,
  EXPORT_PRODUCTS,
  EXPORT_STANDARDS,
} from "../data/exports";
import { FadeIn } from "../components/FadeIn";
import { SectionReveal } from "../components/SectionReveal";
import { Magnet } from "../components/Magnet";
import { EnquiryForm } from "../components/EnquiryForm";
import { ExportGlobe3D } from "../components/ExportGlobe3D";

export function ExportsPage({
  onOpenQuote,
}: {
  onOpenQuote: (defaultService?: string, defaultProduct?: string) => void;
}) {
  return (
    <div className="bg-white text-[#182919] min-h-screen">
      {/* Page Hero */}
      <section className="bg-[#F5F7F0] py-12 sm:py-16 border-b border-[#E4EBE0]">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <FadeIn immediate delay={0.05} y={20}>
                <p className="inline-flex items-center gap-1.5 text-sm font-semibold italic text-[#4E6E2A]">
                  <Globe2 className="h-4 w-4" />
                  <span>{EXPORT_HERITAGE.divisionName}</span>
                </p>
              </FadeIn>

              <FadeIn immediate delay={0.15} y={30}>
                <h1 className="text-3xl sm:text-5xl font-extrabold leading-[1.12] text-[#182919]">
                  Global Horticultural &amp;{" "}
                  <span className="font-script text-[1.18em] font-bold text-[#4E6E2A]">
                    Agri Exports
                  </span>
                </h1>
              </FadeIn>

              <FadeIn immediate delay={0.25} y={20}>
                <p className="text-sm sm:text-base leading-relaxed text-[#526052] max-w-2xl">
                  {EXPORT_HERITAGE.summary}
                </p>
              </FadeIn>

              <FadeIn immediate delay={0.32} y={20} className="flex flex-wrap gap-3 pt-1">
                <Magnet padding={80} strength={10}>
                  <button
                    type="button"
                    onClick={() => onOpenQuote("Export & Bulk Supply")}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#4E6E2A] hover:bg-[#1D3C20] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors cursor-pointer"
                  >
                    <span>Request Export Quote</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </Magnet>
                <a
                  href={buildWhatsAppUrl(
                    "Hello Unigrow Export Desk, I would like to enquire about bulk export pricing and container availability."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#D4DFCA] bg-white hover:bg-[#EAEFD9] px-5 py-3 text-sm font-semibold text-[#182919] transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[#4E6E2A]" />
                  <span>WhatsApp Export Desk</span>
                </a>
              </FadeIn>
            </div>

            <FadeIn immediate delay={0.3} x={30} y={0} className="lg:col-span-5">
              <div className="rounded-3xl tpl-sage-panel p-6 sm:p-7 space-y-4">
                <div className="grid grid-cols-2 gap-3.5">
                  <div className="rounded-2xl bg-white border border-[#DCE5CA] p-4 shadow-xs">
                    <p className="text-2xl sm:text-3xl font-extrabold text-[#4E6E2A]">
                      {COMPANY.exportCountries.length}+
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#526052]">
                      Export Countries
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white border border-[#DCE5CA] p-4 shadow-xs">
                    <p className="text-2xl sm:text-3xl font-extrabold text-[#1D3C20]">
                      {EXPORT_HERITAGE.sinceYear}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#526052]">
                      Exporting Since
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl bg-white border border-[#DCE5CA] p-4 shadow-xs">
                  <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#4E6E2A]">
                    <Factory className="h-3.5 w-3.5" />
                    <span>Factory &amp; Warehouse</span>
                  </p>
                  <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[#4E5B4E]">
                    {EXPORT_HERITAGE.factoryAddress}
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Interactive 3D Global World Export Map */}
      <ExportGlobe3D onOpenQuote={onOpenQuote} />

      {/* Export Product Lines */}
      <section className="py-14 sm:py-18 mx-auto max-w-[1240px] px-4 sm:px-6">
        <SectionReveal className="max-w-2xl mb-10">
          <p className="inline-flex items-center gap-1.5 text-sm font-semibold italic text-[#4E6E2A]">
            <Leaf className="h-4 w-4" />
            <span>What We Export</span>
          </p>
          <h2 className="mt-1.5 text-3xl sm:text-4xl font-extrabold text-[#182919]">
            Export-Grade Products &amp; Substrates
          </h2>
          <p className="mt-2.5 text-sm text-[#526052] leading-relaxed">
            Processed, tested, and packed for wholesale distributors, commercial
            greenhouses, resorts, and landscaping contractors worldwide.
          </p>
        </SectionReveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {EXPORT_PRODUCTS.map((item, idx) => (
            <SectionReveal key={item.id} delay={(idx % 3) * 0.06}>
              <div className="group flex h-full flex-col overflow-hidden rounded-2xl tpl-card tpl-card-hover">
                <div className="relative h-52 overflow-hidden bg-[#F5F7F0]">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#4E6E2A] shadow-xs">
                    {item.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="text-lg font-bold text-[#182919]">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#526052]">
                      {item.description}
                    </p>

                    <div className="mt-3 rounded-xl bg-[#F7F9F3] border border-[#E4EBE0] px-3.5 py-2.5">
                      <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#4E6E2A]">
                        Export Packaging
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-[#182919]">
                        {item.packaging}
                      </p>
                    </div>

                    <ul className="mt-3.5 space-y-1.5">
                      {item.specs.map((sp) => (
                        <li
                          key={sp}
                          className="flex items-start gap-2 text-xs text-[#4E5B4E]"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#4E6E2A] shrink-0 mt-0.5" />
                          <span>{sp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#E4EBE0] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenQuote("Export & Bulk Supply", item.name)}
                      className="rounded-lg bg-[#4E6E2A] hover:bg-[#1D3C20] px-4 py-2 text-xs font-semibold text-white transition-colors cursor-pointer"
                    >
                      Enquire for Export
                    </button>
                    <a
                      href={buildWhatsAppUrl(
                        `Hello Unigrow Export Desk, I'd like export details for ${item.name}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#4E6E2A] hover:text-[#1D3C20]"
                    >
                      <span>WhatsApp</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </section>

      {/* Quality & Logistics + Direct Export Enquiry Form */}
      <section className="py-14 sm:py-18 mx-auto max-w-[1240px] px-4 sm:px-6 space-y-12">
        <div className="rounded-3xl tpl-sage-panel p-6 sm:p-10">
          <div className="max-w-2xl mb-8">
            <p className="inline-flex items-center gap-1.5 text-sm font-semibold italic text-[#4E6E2A]">
              <ShieldCheck className="h-4 w-4" />
              <span>Quality &amp; Dispatch</span>
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[#182919]">
              Export Quality &amp; Logistics Standards
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {EXPORT_STANDARDS.map((std) => (
              <div
                key={std.title}
                className="rounded-2xl bg-white border border-[#DCE5CA] p-5 shadow-xs"
              >
                <PackageCheck className="h-5 w-5 text-[#4E6E2A] mb-3" />
                <h3 className="text-base font-bold text-[#182919]">{std.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#526052]">
                  {std.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="inline-flex items-center gap-1.5 text-sm font-semibold italic text-[#4E6E2A]">
              <Leaf className="h-4 w-4" />
              <span>Trade &amp; Bulk Orders</span>
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#182919]">
              Partner With Unigrow Exports
            </h2>
            <p className="text-sm text-[#526052] leading-relaxed">
              Share your destination port, required product specifications, and
              container volume. Our Dharmapuri export desk responds with FOB/CIF
              quotations and lead times.
            </p>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4E6E2A] hover:text-[#1D3C20]"
            >
              <span>Browse Full Domestic &amp; Export Catalogue</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="lg:col-span-7 rounded-3xl tpl-card p-6 sm:p-8">
            <h3 className="text-xl font-extrabold text-[#182919] mb-2">
              Export Enquiry Form
            </h3>
            <p className="text-xs sm:text-sm text-[#526052] mb-6">
              Direct enquiry to {EXPORT_HERITAGE.divisionName}.
            </p>
            <EnquiryForm
              defaultService="Export & Bulk Supply"
              sourcePage="exports-page"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

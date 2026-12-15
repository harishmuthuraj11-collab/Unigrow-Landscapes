import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "../data/services";
import { ServiceIcon } from "../components/ServiceIcon";
import { SectionReveal } from "../components/SectionReveal";

export function ServicesPage({
  onOpenQuote,
}: {
  onOpenQuote: (defaultService?: string) => void;
}) {
  return (
    <div className="text-[#2B211A] pt-8 sm:pt-12 pb-16">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="rounded-[32px] glass-champagne p-7 sm:p-10 mb-12 max-w-4xl">
          <span className="font-mono-label text-[11px] text-[#3F5E47]">
            Rooted Services
          </span>
          <h1 className="font-editorial mt-2 text-4xl sm:text-6xl font-semibold text-[#2B211A]">
            Comprehensive Landscaping &amp;{" "}
            <span className="text-[#3F5E47] italic font-medium">
              Horticulture Solutions
            </span>
          </h1>
          <p className="mt-4 text-base text-[#5A493C] leading-relaxed">
            From initial 2D/3D garden visualization to fountain construction, precision
            irrigation, lawn development, and Annual Maintenance Contracts (AMC).
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => (
            <SectionReveal key={service.slug} delay={(idx % 3) * 0.06}>
              <div className="group flex h-full flex-col overflow-hidden rounded-[28px] glass-frosted p-2.5 hover:bg-white/85 transition-all duration-300 hover:-translate-y-1">
                <Link
                  to={`/services/${service.slug}`}
                  className="relative h-56 overflow-hidden rounded-[22px]"
                >
                  <img
                    src={service.heroImage}
                    alt={service.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2B211A]/55 via-transparent to-transparent" />
                  <span className="absolute left-4 bottom-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/90 text-[#3F5E47] shadow-lg backdrop-blur-md">
                    <ServiceIcon name={service.iconName} className="h-5 w-5" />
                  </span>
                </Link>

                <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#2B211A]">
                      {service.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#5A493C]">
                      {service.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {service.options.slice(0, 4).map((opt) => (
                        <span
                          key={opt}
                          className="rounded-full border border-[#2B211A]/10 bg-white/75 px-2.5 py-0.5 text-[11px] text-[#5A493C]"
                        >
                          {opt}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#2B211A]/10 flex items-center justify-between gap-3">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3F5E47] hover:text-[#2B211A]"
                    >
                      <span>View Service Details</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => onOpenQuote(service.title)}
                      className="rounded-full bg-[#3F5E47] hover:bg-[#2B211A] px-4 py-1.5 text-xs font-semibold text-[#FAF6F0] cursor-pointer transition-colors"
                    >
                      Enquire
                    </button>
                  </div>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </div>
  );
}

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
    <div className="bg-[#0D4939] text-[#F8F5EC] pt-28 pb-20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
        <div className="max-w-3xl mb-14">
          <span className="font-mono-label text-[11px] text-[#B9D96C]">
            Rooted Services
          </span>
          <h1 className="font-editorial mt-2 text-4xl sm:text-6xl font-semibold text-[#F8F5EC]">
            Comprehensive Landscaping &amp;{" "}
            <span className="text-[#D9C3A0] italic font-medium">
              Horticulture Solutions
            </span>
          </h1>
          <p className="mt-4 text-base text-[#F4EBDD]/85 leading-relaxed">
            From initial 2D/3D garden visualization to fountain construction, precision
            irrigation, lawn development, and Annual Maintenance Contracts (AMC).
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => (
            <SectionReveal key={service.slug} delay={(idx % 3) * 0.06}>
              <div className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-[#F4EBDD]/15 bg-[#073B2D] shadow-xl">
                <Link
                  to={`/services/${service.slug}`}
                  className="relative h-56 overflow-hidden"
                >
                  <img
                    src={service.heroImage}
                    alt={service.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#073B2D] via-transparent to-transparent" />
                  <span className="absolute left-5 bottom-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#B9D96C] text-[#193D2D] shadow-lg">
                    <ServiceIcon name={service.iconName} className="h-5 w-5" />
                  </span>
                </Link>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#F8F5EC]">
                      {service.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#F4EBDD]/80">
                      {service.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {service.options.slice(0, 4).map((opt) => (
                        <span
                          key={opt}
                          className="rounded-full border border-[#F4EBDD]/15 bg-[#0D4939]/70 px-2.5 py-0.5 text-[11px] text-[#D9C3A0]"
                        >
                          {opt}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#F4EBDD]/10 flex items-center justify-between gap-3">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B9D96C] hover:text-[#F8F5EC]"
                    >
                      <span>View Service Details</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => onOpenQuote(service.title)}
                      className="rounded-full bg-[#D9C3A0] hover:bg-[#B9D96C] px-4 py-1.5 text-xs font-semibold text-[#193D2D] cursor-pointer"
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

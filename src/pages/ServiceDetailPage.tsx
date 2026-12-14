import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2, ChevronDown, MessageCircle } from "lucide-react";
import { SERVICES } from "../data/services";
import { COMPANY, buildWhatsAppUrl } from "../data/company";
import { ServiceIcon } from "../components/ServiceIcon";
import { EnquiryForm } from "../components/EnquiryForm";

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = SERVICES.find((s) => s.slug === slug) ?? SERVICES[0];
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-[#0D4939] text-[#F8F5EC] pt-28 pb-20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-xs font-mono-label text-[#D9C3A0] hover:text-[#B9D96C] mb-6"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to All Services</span>
        </Link>

        {/* Hero Banner */}
        <div className="grid gap-10 lg:grid-cols-12 items-center mb-16">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#B9D96C] text-[#193D2D]">
                <ServiceIcon name={service.iconName} className="h-5 w-5" />
              </span>
              <span className="font-mono-label text-[11px] text-[#B9D96C]">
                Unigrow Specialized Service
              </span>
            </div>

            <h1 className="font-editorial text-4xl sm:text-6xl font-semibold leading-[1.04] text-[#F8F5EC]">
              {service.title}
            </h1>
            <p className="font-editorial text-xl text-[#D9C3A0]">{service.tagline}</p>
            <p className="text-sm sm:text-base leading-relaxed text-[#F4EBDD]/85">
              {service.intro}
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href="#service-enquiry"
                className="inline-flex items-center gap-2 rounded-full bg-[#D9C3A0] hover:bg-[#B9D96C] px-6 py-3 text-sm font-semibold text-[#193D2D] transition-colors"
              >
                <span>Request Estimate</span>
              </a>
              <a
                href={buildWhatsAppUrl(
                  `Hello Unigrow Team, I would like to enquire about ${service.title}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#B9D96C]/40 bg-[#073B2D] px-5 py-3 text-sm font-medium text-[#B9D96C] hover:bg-[#B9D96C] hover:text-[#193D2D] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Consultation</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[32px] border border-[#F4EBDD]/20 shadow-2xl">
              <img
                src={service.heroImage}
                alt={service.title}
                className="h-[360px] sm:h-[430px] w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Options & Benefits */}
        <div className="grid gap-8 lg:grid-cols-12 mb-16">
          <div className="lg:col-span-6 rounded-[28px] border border-[#F4EBDD]/15 bg-[#073B2D] p-7">
            <h2 className="font-editorial text-3xl font-semibold text-[#F8F5EC] mb-5">
              Options &amp; Scope Included
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {service.options.map((opt) => (
                <div
                  key={opt}
                  className="flex items-center gap-2.5 rounded-xl bg-[#0D4939]/80 border border-[#F4EBDD]/10 px-4 py-3 text-sm text-[#F4EBDD]"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#B9D96C] shrink-0" />
                  <span>{opt}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 rounded-[28px] bg-[#F4EBDD] text-[#193D2D] p-7">
            <h2 className="font-editorial text-3xl font-semibold text-[#193D2D] mb-5">
              Key Benefits
            </h2>
            <ul className="space-y-3.5">
              {service.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm sm:text-base">
                  <CheckCircle2 className="h-5 w-5 text-[#0D4939] shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Relevant Photographs */}
        <div className="mb-16">
          <h2 className="font-editorial text-3xl font-semibold text-[#F8F5EC] mb-6">
            Project &amp; Service Photographs
          </h2>
          <div className="grid gap-5 md:grid-cols-3">
            {service.galleryImages.map((img, i) => (
              <div
                key={img + i}
                className="overflow-hidden rounded-[24px] border border-[#F4EBDD]/15 bg-[#073B2D] h-64"
              >
                <img
                  src={img}
                  alt={`${service.title} photograph ${i + 1}`}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Process */}
        <div className="mb-16 rounded-[32px] border border-[#F4EBDD]/15 bg-[#073B2D] p-7 sm:p-10">
          <h2 className="font-editorial text-3xl font-semibold text-[#F8F5EC] mb-6">
            Our Execution Process
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COMPANY.process.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl border border-[#F4EBDD]/10 bg-[#0D4939]/70 p-5"
              >
                <span className="font-mono text-xs font-semibold text-[#B9D96C]">
                  STEP {step.step}
                </span>
                <h3 className="font-editorial mt-2 text-2xl font-semibold text-[#F8F5EC]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#F4EBDD]/80">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQs + Enquiry Form */}
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-editorial text-3xl font-semibold text-[#F8F5EC]">
              Frequently Asked Questions
            </h2>
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-[#F4EBDD]/15 bg-[#073B2D] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-3 p-5 text-left text-sm font-semibold text-[#F8F5EC] cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-[#B9D96C] shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm leading-relaxed text-[#F4EBDD]/80">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div
            id="service-enquiry"
            className="lg:col-span-7 rounded-[28px] border border-[#F4EBDD]/18 bg-[#073B2D] p-6 sm:p-8 shadow-2xl"
          >
            <h2 className="font-editorial text-3xl font-semibold text-[#F8F5EC] mb-2">
              Enquire for {service.title}
            </h2>
            <p className="text-sm text-[#F4EBDD]/80 mb-6">
              Submit your site details below for a free consultation and estimate.
            </p>
            <EnquiryForm
              defaultService={service.title}
              sourcePage={`service:${service.slug}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

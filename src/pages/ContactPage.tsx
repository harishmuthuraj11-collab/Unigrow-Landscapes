import {
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Clock,
  Leaf,
  Instagram,
  Facebook,
  Youtube,
  Twitter,
  Linkedin,
} from "lucide-react";
import { COMPANY, buildWhatsAppUrl } from "../data/company";
import { EnquiryForm } from "../components/EnquiryForm";
import { FadeIn } from "../components/FadeIn";
import { SectionReveal } from "../components/SectionReveal";

export function ContactPage() {
  return (
    <div className="bg-white text-[#182919] min-h-screen">
      {/* Header */}
      <section className="bg-[#F5F7F0] py-12 sm:py-16 border-b border-[#E4EBE0]">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="max-w-3xl">
            <FadeIn immediate delay={0.05} y={20}>
              <p className="inline-flex items-center gap-1.5 text-sm font-semibold italic text-[#4E6E2A]">
                <Leaf className="h-4 w-4" />
                <span>Connect With Unigrow</span>
              </p>
            </FadeIn>
            <FadeIn immediate delay={0.15} y={30}>
              <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold text-[#182919]">
                Let&apos;s Cultivate Your{" "}
                <span className="font-script text-[1.18em] font-bold text-[#4E6E2A]">
                  Dream Outdoor Space
                </span>
              </h1>
            </FadeIn>
            <FadeIn immediate delay={0.25} y={20}>
              <p className="mt-3 text-sm sm:text-base text-[#526052] leading-relaxed">
                Reach our Coimbatore or Dharmapuri showrooms for landscaping designs,
                fountains, irrigation setup, annual maintenance, or garden supply orders.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 py-12">
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          {/* Contact Form */}
          <SectionReveal className="lg:col-span-7 rounded-3xl tpl-card p-6 sm:p-8">
            <h2 className="text-2xl font-extrabold text-[#182919] mb-2">
              Project &amp; Product Enquiry Form
            </h2>
            <p className="text-sm text-[#526052] mb-6">
              All enquiries are logged directly to our consultation desk with a unique
              reference ID.
            </p>
            <EnquiryForm sourcePage="contact-page" />
          </SectionReveal>

          {/* Direct Contact & Offices */}
          <SectionReveal delay={0.1} className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl tpl-sage-panel p-6 space-y-4">
              <h2 className="text-xl font-extrabold text-[#182919]">
                Direct Contact
              </h2>

              <div className="space-y-3 text-sm">
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-center gap-3 rounded-xl bg-white border border-[#DCE5CA] p-3.5 hover:border-[#4E6E2A] transition-colors"
                >
                  <Mail className="h-5 w-5 text-[#4E6E2A] shrink-0" />
                  <div>
                    <p className="text-[11px] font-semibold text-[#6C786A]">Email</p>
                    <p className="font-semibold text-[#182919]">{COMPANY.email}</p>
                  </div>
                </a>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {COMPANY.phones.map((ph) => (
                    <a
                      key={ph}
                      href={`tel:${ph.replace(/\s+/g, "")}`}
                      className="flex items-center gap-3 rounded-xl bg-white border border-[#DCE5CA] p-3.5 hover:border-[#4E6E2A] transition-colors"
                    >
                      <Phone className="h-5 w-5 text-[#4E6E2A] shrink-0" />
                      <div>
                        <p className="text-[11px] font-semibold text-[#6C786A]">
                          Click to Call
                        </p>
                        <p className="font-semibold text-[#182919] text-xs sm:text-sm">
                          {ph}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>

                <a
                  href={buildWhatsAppUrl(
                    "Hello Unigrow Team, I would like to request a landscaping or garden shop quote."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-lg bg-[#1D3C20] hover:bg-[#4E6E2A] px-5 py-3 text-sm font-semibold text-white transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chat on WhatsApp</span>
                </a>

                <div className="pt-2 border-t border-[#DCE5CA]">
                  <p className="text-[11px] font-semibold text-[#6C786A] mb-2.5">
                    Connect With Us
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {[
                      { name: "Instagram", Icon: Instagram },
                      { name: "Facebook", Icon: Facebook },
                      { name: "YouTube", Icon: Youtube },
                      { name: "Twitter", Icon: Twitter },
                      { name: "LinkedIn", Icon: Linkedin },
                    ].map(({ name, Icon }) => {
                      const match = COMPANY.socials.find((s) => s.name === name);
                      return (
                        <a
                          key={name}
                          href={match?.href || COMPANY.officialWebsite}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={name}
                          title={name}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE5CA] bg-white text-[#1D3C20] hover:bg-[#4E6E2A] hover:border-[#4E6E2A] hover:text-white transition-colors shadow-xs"
                        >
                          <Icon className="h-4 w-4" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Office Locations */}
            <div className="rounded-3xl tpl-card p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-extrabold text-[#182919]">
                  Our Offices &amp; Showrooms
                </h2>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#4E6E2A]">
                  <Clock className="h-3.5 w-3.5" /> Tamil Nadu
                </span>
              </div>

              <div className="space-y-3">
                {COMPANY.offices.map((office) => (
                  <div
                    key={office.title}
                    className="rounded-xl border border-[#E4EBE0] bg-[#F7F9F3] p-4 text-xs leading-relaxed"
                  >
                    <p className="font-bold text-[#1D3C20] flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#4E6E2A]" />
                      {office.title}
                    </p>
                    <p className="mt-1 text-[#526052]">{office.address}</p>
                    <p className="mt-1 text-[#6C786A]">
                      {office.email} &middot; {office.phone}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>
        </div>

        {/* Google Maps Integration */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="overflow-hidden rounded-2xl tpl-card p-4">
            <p className="text-xs font-bold text-[#4E6E2A] mb-3">
              Coimbatore Office Map &mdash; Vadavalli, Coimbatore
            </p>
            <iframe
              title="Unigrow Coimbatore Office Location"
              src="https://maps.google.com/maps?q=Edayarpalayam%20Main%20Road%20Vadavalli%20Coimbatore%20641041&t=&z=14&ie=UTF8&iwloc=&output=embed"
              className="h-72 w-full rounded-xl border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="overflow-hidden rounded-2xl tpl-card p-4">
            <p className="text-xs font-bold text-[#4E6E2A] mb-3">
              Dharmapuri Office Map &mdash; A. Jetty Halli Post, Dharmapuri
            </p>
            <iframe
              title="Unigrow Dharmapuri Office Location"
              src="https://maps.google.com/maps?q=Jetty%20Halli%20Dharmapuri%20636807&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="h-72 w-full rounded-xl border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

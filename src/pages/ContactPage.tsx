import { Mail, MapPin, MessageCircle, Phone, Clock } from "lucide-react";
import { COMPANY, buildWhatsAppUrl } from "../data/company";
import { EnquiryForm } from "../components/EnquiryForm";

export function ContactPage() {
  return (
    <div className="text-[#2B211A] pt-8 sm:pt-12 pb-16 min-h-screen">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="rounded-[32px] glass-champagne p-6 sm:p-10 mb-12 max-w-4xl">
          <span className="font-mono-label text-[11px] text-[#3F5E47]">
            Connect With Unigrow
          </span>
          <h1 className="font-editorial mt-2 text-4xl sm:text-6xl font-semibold text-[#2B211A]">
            Let&apos;s Cultivate Your{" "}
            <span className="text-[#3F5E47] italic font-medium">
              Dream Outdoor Space
            </span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#5A493C] leading-relaxed">
            Reach our Coimbatore or Dharmapuri showrooms for landscaping designs,
            fountains, irrigation setup, annual maintenance, or garden supply orders.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 items-start">
          {/* Contact Form */}
          <div className="lg:col-span-7 rounded-[30px] glass-frosted p-6 sm:p-8">
            <h2 className="font-editorial text-3xl font-semibold text-[#2B211A] mb-2">
              Project &amp; Product Enquiry Form
            </h2>
            <p className="text-sm text-[#5A493C] mb-6">
              All enquiries are logged directly to our consultation desk with a unique
              reference ID.
            </p>
            <EnquiryForm sourcePage="contact-page" />
          </div>

          {/* Direct Contact & Offices */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-[28px] glass-frosted p-6 space-y-4">
              <h2 className="font-editorial text-2xl font-semibold text-[#2B211A]">
                Direct Contact
              </h2>

              <div className="space-y-3 text-sm">
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-center gap-3 rounded-2xl bg-white/75 border border-[#2B211A]/10 p-3.5 hover:bg-white transition-colors"
                >
                  <Mail className="h-5 w-5 text-[#3F5E47] shrink-0" />
                  <div>
                    <p className="font-mono-label text-[9.5px] text-[#7D6D5F]">Email</p>
                    <p className="font-medium text-[#2B211A]">{COMPANY.email}</p>
                  </div>
                </a>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {COMPANY.phones.map((ph) => (
                    <a
                      key={ph}
                      href={`tel:${ph.replace(/\s+/g, "")}`}
                      className="flex items-center gap-3 rounded-2xl bg-white/75 border border-[#2B211A]/10 p-3.5 hover:bg-white transition-colors"
                    >
                      <Phone className="h-5 w-5 text-[#3F5E47] shrink-0" />
                      <div>
                        <p className="font-mono-label text-[9.5px] text-[#7D6D5F]">
                          Click to Call
                        </p>
                        <p className="font-medium text-[#2B211A]">{ph}</p>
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
                  className="flex items-center justify-center gap-2 rounded-full bg-[#3F5E47] hover:bg-[#2B211A] px-5 py-3 text-sm font-semibold text-[#FAF6F0] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Office Locations */}
            <div className="rounded-[28px] glass-frosted p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-editorial text-2xl font-semibold text-[#2B211A]">
                  Our Offices &amp; Showrooms
                </h2>
                <span className="inline-flex items-center gap-1 text-[11px] text-[#3F5E47] font-medium">
                  <Clock className="h-3.5 w-3.5" /> Tamil Nadu
                </span>
              </div>

              <div className="space-y-3">
                {COMPANY.offices.map((office) => (
                  <div
                    key={office.title}
                    className="rounded-2xl border border-[#2B211A]/10 bg-white/70 p-4 text-xs leading-relaxed"
                  >
                    <p className="font-semibold text-[#3F5E47] flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" />
                      {office.title}
                    </p>
                    <p className="mt-1 text-[#5A493C]">{office.address}</p>
                    <p className="mt-1 text-[#7D6D5F]">
                      {office.email} &middot; {office.phone}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Google Maps Integration */}
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <div className="overflow-hidden rounded-[28px] glass-frosted p-4">
            <p className="font-mono-label text-[10.5px] text-[#3F5E47] mb-3">
              Coimbatore Office Map &mdash; Vadavalli, Coimbatore
            </p>
            <iframe
              title="Unigrow Coimbatore Office Location"
              src="https://maps.google.com/maps?q=Edayarpalayam%20Main%20Road%20Vadavalli%20Coimbatore%20641041&t=&z=14&ie=UTF8&iwloc=&output=embed"
              className="h-72 w-full rounded-2xl border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="overflow-hidden rounded-[28px] glass-frosted p-4">
            <p className="font-mono-label text-[10.5px] text-[#3F5E47] mb-3">
              Dharmapuri Office Map &mdash; A. Jetty Halli Post, Dharmapuri
            </p>
            <iframe
              title="Unigrow Dharmapuri Office Location"
              src="https://maps.google.com/maps?q=Jetty%20Halli%20Dharmapuri%20636807&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="h-72 w-full rounded-2xl border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

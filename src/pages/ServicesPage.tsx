import { Leaf } from "lucide-react";
import { SERVICES } from "../data/services";
import { FadeIn } from "../components/FadeIn";
import { ScrollCardStack, type ScrollStackCard } from "../components/ScrollCardStack";

const STACK_IMAGES_BY_SLUG: Record<string, string> = {
  "gardening-services": "/assets/images/services/stack-gardening.jpg",
  "landscape-design-services": "/assets/images/services/stack-landscape-design.jpg",
  "fountain-installations": "/assets/images/services/stack-fountain.jpg",
  "irrigation-system-setup": "/assets/images/services/stack-irrigation.jpg",
  "garden-maintenance-services": "/assets/images/services/stack-maintenance.jpg",
  "professional-design-services": "/assets/images/services/stack-professional-design.jpg",
};

export function ServicesPage({
  onOpenQuote,
}: {
  onOpenQuote: (defaultService?: string) => void;
}) {
  const stackCards: ScrollStackCard[] = SERVICES.map((service) => ({
    service,
    image: STACK_IMAGES_BY_SLUG[service.slug] || service.heroImage,
  }));

  return (
    <div className="bg-white text-[#182919]">
      {/* Page Header */}
      <section className="bg-[#F5F7F0] py-12 sm:py-16 border-b border-[#E4EBE0]">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="max-w-3xl">
            <FadeIn immediate delay={0.05} y={20}>
              <p className="inline-flex items-center gap-1.5 text-sm font-semibold italic text-[#4E6E2A]">
                <Leaf className="h-4 w-4" />
                <span>What We Offer</span>
              </p>
            </FadeIn>
            <FadeIn immediate delay={0.15} y={30}>
              <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold text-[#182919] leading-[1.12]">
                Comprehensive Landscaping &amp;{" "}
                <span className="font-script text-[1.18em] font-bold text-[#4E6E2A]">
                  Horticulture Solutions
                </span>
              </h1>
            </FadeIn>
            <FadeIn immediate delay={0.25} y={20}>
              <p className="mt-4 text-sm sm:text-base text-[#526052] leading-relaxed">
                From initial 2D/3D garden visualization to fountain construction, precision
                irrigation, lawn development, and Annual Maintenance Contracts (AMC).
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Scroll Card Stack Showcase */}
      <ScrollCardStack cards={stackCards} onOpenQuote={onOpenQuote} />
    </div>
  );
}

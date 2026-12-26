import { useEffect } from "react";
import { X } from "lucide-react";
import { EnquiryForm } from "./EnquiryForm";
import { COMPANY } from "../data/company";

interface QuoteModalProps {
  open: boolean;
  defaultService?: string;
  defaultProduct?: string;
  onClose: () => void;
}

export function QuoteModal({
  open,
  defaultService,
  defaultProduct,
  onClose,
}: QuoteModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Request a Free Consultation or Quote"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#182919]/50 backdrop-blur-sm p-4 overflow-y-auto"
    >
      <div className="relative w-full max-w-2xl rounded-3xl border border-[#E4EBE0] bg-white p-6 sm:p-8 shadow-2xl my-8 text-[#182919]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E4EBE0] bg-[#F7F9F4] text-[#182919] hover:bg-[#EAEFD9] cursor-pointer transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <img
            src={COMPANY.logoUrl}
            alt="Unigrow"
            className="h-10 w-10 rounded-full bg-[#F7F9F4] p-0.5 border border-[#E4EBE0] object-contain"
          />
          <div>
            <p className="text-xs font-semibold text-[#4E6E2A]">
              Unigrow Consultation Desk
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-[#182919]">
              {defaultProduct
                ? `Enquire: ${defaultProduct}`
                : "Get a Free Consultation & Quote"}
            </h2>
          </div>
        </div>

        <p className="text-sm text-[#526052] mb-5">
          Share your outdoor space or supply requirements and our Coimbatore / Dharmapuri
          horticulture team will prepare a tailored plan.
        </p>

        <EnquiryForm
          compact
          defaultService={defaultService}
          defaultProduct={defaultProduct}
          sourcePage="quote-modal"
        />
      </div>
    </div>
  );
}

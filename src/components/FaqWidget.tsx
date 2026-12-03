"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle, X } from "lucide-react";
import { FAQ_ITEMS } from "@/data/scentara";

export function FaqWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [openItemId, setOpenItemId] = useState<string>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenItemId((prev) => (prev === id ? "" : id));
  };

  return (
    <div className="fixed right-5 bottom-5 z-50 flex flex-col items-end sm:right-7 sm:bottom-7">
      {/* Interactive FAQ Panel */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby="scentara-faq-title"
          className="animate-modal-pop mb-4 w-[calc(100vw-2.5rem)] max-w-[390px] overflow-hidden rounded-[24px] border border-[#D3E8E7] bg-white shadow-[0_20px_50px_rgba(19,56,56,0.18)]"
        >
          {/* Header */}
          <div className="relative overflow-hidden bg-scentara-feature-dark px-5 py-4 text-white">
            <div
              aria-hidden="true"
              className="animate-float-slow pointer-events-none absolute -top-10 -right-8 h-28 w-28 rounded-full bg-white/10"
            />
            <div className="relative flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#8AD6D1] bg-white p-1">
                  <img
                    src="/images/mascot-scentara.svg"
                    alt="Maskot Scentara"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <div className="inline-flex items-center gap-1 text-[10px] font-bold tracking-[0.08em] text-[#DBF2F1] uppercase">
                    <HelpCircle className="h-3 w-3" />
                    Tanya Scentara
                  </div>
                  <h3
                    id="scentara-faq-title"
                    className="text-[17px] leading-tight font-extrabold text-white"
                  >
                    Pertanyaan Umum (FAQ)
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Tutup daftar FAQ"
                className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-[#DBF2F1] text-[#184848] transition-colors hover:bg-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Accordion List */}
          <div className="max-h-[60vh] space-y-2.5 overflow-y-auto bg-[#F3FBFA] p-4">
            {FAQ_ITEMS.map((item) => {
              const expanded = openItemId === item.id;
              return (
                <div
                  key={item.id}
                  className={`rounded-[18px] border transition-colors ${
                    expanded
                      ? "border-[#359FA0] bg-white shadow-scentara-sm"
                      : "border-[#D3E8E7] bg-white/90 hover:border-[#8AD6D1]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={expanded}
                    className="flex w-full items-start justify-between gap-3 px-4 py-3 text-left"
                  >
                    <div>
                      <span className="inline-block rounded-full bg-[#DBF2F1] px-2.5 py-0.5 text-[10px] font-bold text-[#287778]">
                        {item.tag}
                      </span>
                      <div className="mt-1.5 text-[13px] leading-[1.4] font-bold text-[#133838]">
                        {item.question}
                      </div>
                    </div>
                    <ChevronDown
                      className={`mt-1 h-4 w-4 shrink-0 text-[#287778] transition-transform duration-300 ${
                        expanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {expanded && (
                    <div className="border-t border-[#D3E8E7]/60 px-4 pt-2.5 pb-3.5 text-[12px] leading-[1.6] font-medium text-[#4A6A69]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Floating Circular Mascot FAQ Button */}
      <div className="group relative flex items-center gap-2.5">
        {!isOpen && (
          <span className="pointer-events-none hidden translate-x-2 rounded-[14px] border border-[#D3E8E7] bg-white px-3 py-1.5 text-[12px] font-bold text-[#184848] opacity-0 shadow-scentara-bubble transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 sm:inline-flex">
            Ada pertanyaan? Cek FAQ
          </span>
        )}

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Tutup FAQ Scentara" : "Buka daftar FAQ Scentara"}
          aria-expanded={isOpen}
          className="relative flex h-[66px] w-[66px] items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#359FA0]"
        >
          {/* Ambient pulsing ring when closed */}
          {!isOpen && (
            <span
              aria-hidden="true"
              className="animate-ring-ping absolute inset-0 rounded-full bg-[#359FA0]/30"
            />
          )}

          {/* Circular mascot wrapper */}
          <span
            className={`relative flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#359FA0] bg-white p-1.5 shadow-[0_8px_24px_rgba(19,56,56,0.18)] transition-all duration-300 group-hover:-translate-y-1 group-hover:scale-105 ${
              isOpen ? "ring-4 ring-[#DBF2F1]" : ""
            }`}
          >
            <img
              src="/images/mascot-scentara.svg"
              alt="Maskot FAQ Scentara"
              className={`h-11 w-11 object-contain ${
                isOpen ? "" : "animate-mascot-bob"
              }`}
            />
          </span>

          {/* FAQ badge pill anchored on bottom edge */}
          <span className="absolute -bottom-1 rounded-full bg-scentara-cta px-2.5 py-0.5 text-[10px] font-extrabold tracking-[0.06em] text-white shadow-scentara-base">
            {isOpen ? "TUTUP" : "FAQ"}
          </span>
        </button>
      </div>
    </div>
  );
}

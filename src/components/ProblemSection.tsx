import { AlertTriangle, Clock3, Droplet } from "lucide-react";
import { PAIN_POINTS } from "@/data/scentara";
import { RevealOnScroll } from "./RevealOnScroll";

const ICONS = {
  cloying: AlertTriangle,
  overspraying: Droplet,
  fatigue: Clock3,
} as const;

export function ProblemSection() {
  return (
    <section id="masalah" className="relative overflow-hidden bg-white py-16 md:py-24">
      <div
        aria-hidden="true"
        className="animate-float-reverse pointer-events-none absolute -top-12 right-8 h-48 w-48 rounded-full bg-[#DBF2F1]/60"
      />
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -bottom-16 -left-16 h-52 w-52 rounded-full bg-[#EBF5F6]/80"
      />

      <div className="relative mx-auto max-w-[1200px] px-5 md:px-8 lg:px-12">
        <RevealOnScroll className="max-w-[680px]">
          <span className="inline-flex rounded-full bg-[#DBF2F1] px-3.5 py-1.5 text-[11px] font-bold tracking-[0.08em] text-[#287778] uppercase">
            Latar Belakang Masalah
          </span>
          <h2 className="mt-4 text-[30px] leading-[1.2] font-extrabold text-[#133838] md:text-[38px]">
            Banyak koleksi parfum, tapi tetap bingung setiap pagi?
          </h2>
          <p className="mt-3 text-[16px] leading-[1.6] font-medium text-[#4A6A69]">
            Dari wawancara bersama mahasiswa S1 Universitas Indonesia, masalah utama bukan
            kurangnya pilihan parfum—melainkan tiga hambatan harian ini.
          </p>
        </RevealOnScroll>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {PAIN_POINTS.map((point, idx) => {
            const Icon = ICONS[point.id as keyof typeof ICONS];
            return (
              <RevealOnScroll key={point.id} delayMs={idx * 90} className="h-full">
                <article className="group flex h-full flex-col justify-between rounded-[20px] border border-[#F5F5F5] bg-[#FFFFFF] p-6 shadow-scentara-card-hover hover:border-[#8AD6D1]">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className="flex h-11 w-11 items-center justify-center rounded-[14px] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                        style={{ backgroundColor: point.accentBg, color: point.accentFg }}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span
                        className="rounded-full px-3 py-1 text-[11px] font-semibold"
                        style={{ backgroundColor: point.accentBg, color: point.accentFg }}
                      >
                        {point.tag}
                      </span>
                    </div>

                    <h3 className="mt-5 text-[19px] leading-[1.35] font-extrabold text-[#133838]">
                      {point.title}
                    </h3>
                    <p className="mt-3 text-[14px] leading-[1.6] font-normal text-[#4A6A69]">
                      {point.description}
                    </p>
                  </div>

                  <div className="mt-5 rounded-[14px] bg-[#F3FBFA] px-3.5 py-2.5 text-[12px] font-semibold text-[#287778] transition-colors duration-200 group-hover:bg-[#DBF2F1]">
                    Dampak: {point.impact}
                  </div>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}

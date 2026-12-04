"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle2, Clock3, Droplet, Sparkles } from "lucide-react";
import { PAIN_POINTS } from "@/data/scentara";
import { RevealOnScroll } from "./RevealOnScroll";

const ICONS = {
  cloying: AlertTriangle,
  overspraying: Droplet,
  fatigue: Clock3,
} as const;

type ComparisonMode = "before" | "after";

export function ProblemSection() {
  const [mode, setMode] = useState<ComparisonMode>("before");
  const isAfter = mode === "after";

  return (
    <section id="masalah" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8 lg:px-12">
        <RevealOnScroll className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[650px]">
            <span className="inline-flex rounded-full bg-[#DBF2F1] px-3.5 py-1.5 text-[11px] font-bold tracking-[0.08em] text-[#287778] uppercase">
              {isAfter ? "Transformasi Bersama Scentara" : "Latar Belakang Masalah"}
            </span>
            <h2 className="mt-4 text-[30px] leading-[1.2] font-extrabold text-[#133838] md:text-[38px]">
              {isAfter
                ? "Dari bingung setiap pagi jadi 1 keputusan pasti < 1 menit."
                : "Banyak koleksi parfum, tapi tetap bingung setiap pagi?"}
            </h2>
            <p className="mt-3 text-[16px] leading-[1.6] font-medium text-[#4A6A69]">
              {isAfter
                ? "Lihat bagaimana pendekatan kontekstual Scentara membalikkan tiga hambatan harian mahasiswa UI menjadi rutinitas pagi yang cepat dan hemat."
                : "Dari wawancara bersama mahasiswa S1 Universitas Indonesia, masalah utama bukan kurangnya pilihan parfum—melainkan tiga hambatan harian ini."}
            </p>
          </div>

          {/* Interactive Before / After Toggle */}
          <div
            role="tablist"
            aria-label="Perbandingan sebelum dan sesudah memakai Scentara"
            className="inline-flex w-fit shrink-0 items-center rounded-full border border-[#D3E8E7] bg-[#F3FBFA] p-1 shadow-scentara-sm"
          >
            <button
              type="button"
              role="tab"
              aria-selected={!isAfter}
              onClick={() => setMode("before")}
              className={`rounded-full px-4 py-2 text-[12px] font-bold transition-all duration-200 ${
                !isAfter
                  ? "bg-white text-[#133838] shadow-scentara-sm"
                  : "text-[#4A6A69] hover:text-[#133838]"
              }`}
            >
              Tanpa Scentara
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={isAfter}
              onClick={() => setMode("after")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12px] font-bold transition-all duration-200 ${
                isAfter
                  ? "bg-scentara-cta text-white shadow-scentara-sm"
                  : "text-[#287778] hover:text-[#133838]"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              Dengan Scentara
            </button>
          </div>
        </RevealOnScroll>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {PAIN_POINTS.map((point, idx) => {
            const Icon = isAfter
              ? CheckCircle2
              : ICONS[point.id as keyof typeof ICONS];
            return (
              <RevealOnScroll key={point.id} delayMs={idx * 90} className="h-full">
                <article
                  onClick={() => setMode((prev) => (prev === "before" ? "after" : "before"))}
                  title={
                    isAfter
                      ? "Klik untuk lihat kondisi sebelum Scentara"
                      : "Klik untuk lihat solusi Scentara"
                  }
                  className={`group flex h-full cursor-pointer flex-col justify-between rounded-[20px] border p-6 shadow-scentara-card-hover transition-all duration-300 ${
                    isAfter
                      ? "border-[#8AD6D1] bg-[#F3FBFA]/65 hover:border-[#359FA0]"
                      : "border-[#F5F5F5] bg-[#FFFFFF] hover:border-[#8AD6D1]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className="flex h-11 w-11 items-center justify-center rounded-[14px] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                        style={{
                          backgroundColor: isAfter ? "#DBF2F1" : point.accentBg,
                          color: isAfter ? "#287778" : point.accentFg,
                        }}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span
                        className="rounded-full px-3 py-1 text-[11px] font-semibold transition-colors duration-200"
                        style={{
                          backgroundColor: isAfter ? "#DBF2F1" : point.accentBg,
                          color: isAfter ? "#287778" : point.accentFg,
                        }}
                      >
                        {isAfter ? `Solusi · ${point.tag}` : point.tag}
                      </span>
                    </div>

                    <h3 className="mt-5 text-[19px] leading-[1.35] font-extrabold text-[#133838]">
                      {isAfter ? point.solutionTitle : point.title}
                    </h3>
                    <p className="mt-3 text-[14px] leading-[1.6] font-normal text-[#4A6A69]">
                      {isAfter ? point.solutionDescription : point.description}
                    </p>
                  </div>

                  <div
                    className={`mt-5 rounded-[14px] px-3.5 py-2.5 text-[12px] font-semibold transition-colors duration-200 ${
                      isAfter
                        ? "bg-scentara-feature-dark text-white"
                        : "bg-[#F3FBFA] text-[#287778] group-hover:bg-[#DBF2F1]"
                    }`}
                  >
                    {isAfter
                      ? `Hasil: ${point.solutionImpact}`
                      : `Dampak: ${point.impact}`}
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

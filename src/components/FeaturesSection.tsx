"use client";

import { useState } from "react";
import {
  BookOpen,
  CalendarClock,
  Check,
  CloudSun,
  Compass,
  Droplets,
  Lightbulb,
  MapPin,
  Sparkles,
  SprayCan,
  Wind,
  X,
} from "lucide-react";
import {
  ENCYCLOPEDIA_SAMPLES,
  NOTE_DETAILS,
  type NoteDetail,
} from "@/data/scentara";
import { AromaChip } from "./AromaChip";

type PyramidTier = "top" | "middle" | "base";

const PYRAMID_TIERS: Record<
  PyramidTier,
  {
    label: string;
    window: string;
    color: string;
    notes: { name: string; icon: string }[];
  }
> = {
  top: {
    label: "TOP NOTES",
    window: "Tercium 0–30 menit",
    color: "#287778",
    notes: [
      { name: "Bergamot", icon: "/images/note-bergamot.svg" },
      { name: "Pear", icon: "/images/note-pear.svg" },
      { name: "Green", icon: "/images/note-green.svg" },
    ],
  },
  middle: {
    label: "MIDDLE NOTES",
    window: "Tercium 30 menit–3 jam",
    color: "#94483E",
    notes: [
      { name: "Peony", icon: "/images/note-peony.svg" },
      { name: "Jasmine", icon: "/images/note-jasmine.svg" },
    ],
  },
  base: {
    label: "BASE NOTES",
    window: "Bertahan 3 jam ke atas",
    color: "#6B4A2B",
    notes: [{ name: "Musk", icon: "/images/note-musk.svg" }],
  },
};

const SPRAY_POINTS = [
  { num: 1, spot: "Belakang telinga", qty: "1 semprot" },
  { num: 2, spot: "Leher", qty: "1 semprot" },
  { num: 3, spot: "Dada", qty: "1 semprot" },
  { num: 4, spot: "Area pakaian / hijab", qty: "1 semprot" },
  { num: 5, spot: "Pergelangan tangan", qty: "1 semprot" },
];

export function FeaturesSection() {
  const [activeTier, setActiveTier] = useState<PyramidTier>("top");
  const [selectedNote, setSelectedNote] = useState<NoteDetail | null>(null);

  const tierInfo = PYRAMID_TIERS[activeTier];

  return (
    <section id="fitur" className="bg-scentara-page py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="max-w-[720px]">
          <span className="inline-flex rounded-full bg-[#DBF2F1] px-3.5 py-1.5 text-[11px] font-bold tracking-[0.08em] text-[#287778] uppercase">
            5 Fitur Inti MVP Scentara
          </span>
          <h2 className="mt-4 text-[30px] leading-[1.2] font-extrabold text-[#133838] md:text-[40px]">
            Bukan sekadar katalog notes—Scentara memandu keputusan &amp; takaranmu.
          </h2>
          <p className="mt-3 text-[16px] leading-[1.6] font-medium text-[#4A6A69]">
            Lima fitur prioritas hasil validasi bersama mahasiswa UI dirancang agar proses
            memilih hingga menyemprotkan parfum terasa praktis, hemat, dan bebas cemas.
          </p>
        </div>

        {/* Features 1 & 2 Grid */}
        <div className="mt-12 grid gap-7 lg:grid-cols-2">
          {/* MVP 1: Rekomendasi Berbasis Cuaca Lokal Real-Time */}
          <article className="flex flex-col justify-between rounded-[24px] border border-[#F5F5F5] bg-white p-6 shadow-scentara-card md:p-7">
            <div>
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#DBF2F1] text-[#287778]">
                  <CloudSun className="h-5 w-5" />
                </span>
                <div>
                  <span className="text-[11px] font-bold tracking-[0.08em] text-[#359FA0] uppercase">
                    Fitur MVP 01
                  </span>
                  <h3 className="text-[20px] font-extrabold text-[#133838]">
                    Rekomendasi Berbasis Cuaca Lokal Real-Time
                  </h3>
                </div>
              </div>

              <p className="mt-4 text-[14px] leading-[1.6] text-[#4A6A69]">
                Terhubung langsung dengan data suhu &amp; kelembapan Depok/Jakarta setiap
                pagi, lalu menyaring koleksimu menjadi{" "}
                <strong className="font-semibold text-[#133838]">
                  satu rekomendasi paling aman
                </strong>{" "}
                agar tidak memicu efek menyengat (<em>cloying</em>) saat cuaca terik.
              </p>
            </div>

            {/* Visual Preview from 14_Cuaca_Lokal v2 */}
            <div className="mt-6 space-y-4">
              <div className="relative overflow-hidden rounded-[24px] bg-scentara-feature-dark p-5 text-white">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-10 h-40 w-40 rounded-full bg-white/10"
                />
                <div className="relative flex items-center justify-between gap-4">
                  <div>
                    <div className="text-[12px] font-semibold text-[#DBF2F1]">
                      Depok · Terasa seperti 31°C
                    </div>
                    <div className="mt-1 text-[42px] leading-none font-extrabold">
                      28°C
                    </div>
                    <div className="mt-2 flex items-center gap-3 text-[12px] font-medium text-[#DBF2F1]">
                      <span className="inline-flex items-center gap-1">
                        <Droplets className="h-3.5 w-3.5" /> Lembap 70%
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Wind className="h-3.5 w-3.5" /> 8 km/j
                      </span>
                    </div>
                  </div>
                  <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
                    <span className="h-14 w-14 rounded-full bg-[#F7D77A]" />
                    <span className="absolute right-0 bottom-0 h-7 w-14 rounded-full bg-white/95" />
                  </div>
                </div>
              </div>

              {/* Cloying Risk Meter */}
              <div className="rounded-[18px] border border-[#D3E8E7] bg-[#F3FBFA] p-4">
                <div className="flex items-center justify-between text-[12px]">
                  <span className="font-semibold text-[#4A6A69]">
                    Risiko aroma menyengat (cloying)
                  </span>
                  <span className="font-extrabold text-[#B87A2E]">Sedang</span>
                </div>
                <div className="relative mt-2.5 h-2.5 w-full rounded-full bg-scentara-cloying-spectrum">
                  <span
                    className="absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border-[3px] border-[#B87A2E] bg-white"
                    style={{ left: "54%" }}
                  />
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-[#287778]">Cocok:</span>
                    <AromaChip category="Fresh" />
                    <AromaChip category="Citrus" />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-[#94483E]">Hindari:</span>
                    <AromaChip category="Sweet" />
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* MVP 2: Penyesuaian Konteks Ruangan */}
          <article className="flex flex-col justify-between rounded-[24px] border border-[#F5F5F5] bg-white p-6 shadow-scentara-card md:p-7">
            <div>
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#EBF5F6] text-[#287778]">
                  <Compass className="h-5 w-5" />
                </span>
                <div>
                  <span className="text-[11px] font-bold tracking-[0.08em] text-[#359FA0] uppercase">
                    Fitur MVP 02
                  </span>
                  <h3 className="text-[20px] font-extrabold text-[#133838]">
                    Penyesuaian Konteks Ruangan (AC vs Outdoor)
                  </h3>
                </div>
              </div>

              <p className="mt-4 text-[14px] leading-[1.6] text-[#4A6A69]">
                Menyeimbangkan daya tahan di perjalanan panas/transit (KRL, Bikun, motor)
                dengan kesopanan jejak aroma saat duduk berjam-jam di kelas ber-AC tertutup
                melalui pengaturan <em>Sillage, Projection,</em> dan <em>Longevity</em>.
              </p>
            </div>

            {/* Visual Preview from 12_Konteks_Ruangan v2 */}
            <div className="mt-6 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                {[
                  { name: "Kelas ber-AC", desc: "Ruang tertutup, dingin", active: true },
                  { name: "Laboratorium", desc: "Ruang sempit & ventilasi", active: false },
                  { name: "Outdoor kampus", desc: "Panas, angin, jalan kaki", active: false },
                  { name: "Transit", desc: "KRL / Bikun / motor", active: true },
                ].map((room) => (
                  <div
                    key={room.name}
                    className={`relative rounded-[18px] p-3.5 transition-colors ${
                      room.active
                        ? "border-2 border-[#359FA0] bg-[#DBF2F1]"
                        : "border border-[#D3E8E7] bg-white"
                    }`}
                  >
                    {room.active && (
                      <span className="absolute top-2.5 right-2.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#359FA0] text-white">
                        <Check className="h-3 w-3 stroke-[3]" />
                      </span>
                    )}
                    <div className="text-[13px] font-bold text-[#133838]">{room.name}</div>
                    <div className="mt-0.5 text-[11px] text-[#4A6A69]">{room.desc}</div>
                  </div>
                ))}
              </div>

              {/* SPL Adjustment Card */}
              <div className="rounded-[18px] border border-[#D3E8E7] bg-[#F3FBFA] p-4 space-y-2.5">
                {[
                  { label: "Sillage (jejak)", val: "Rendah", pct: 32, color: "#359FA0" },
                  { label: "Projection (pancaran)", val: "Sedang", pct: 50, color: "#E3A93A" },
                  { label: "Longevity (ketahanan)", val: "Tinggi", pct: 85, color: "#287778" },
                ].map((spl) => (
                  <div key={spl.label}>
                    <div className="flex justify-between text-[12px]">
                      <span className="font-semibold text-[#133838]">{spl.label}</span>
                      <span className="font-extrabold" style={{ color: spl.color }}>
                        {spl.val}
                      </span>
                    </div>
                    <div className="mt-1 h-2 w-full rounded-[4px] bg-[#DBF2F1]">
                      <div
                        className="h-2 rounded-[4px]"
                        style={{ width: `${spl.pct}%`, backgroundColor: spl.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>

        {/* Features 3 & 4 Grid */}
        <div className="mt-7 grid gap-7 lg:grid-cols-2">
          {/* MVP 3: Integrasi Jadwal Harian & Agenda Mahasiswa */}
          <article className="flex flex-col justify-between rounded-[24px] border border-[#F5F5F5] bg-white p-6 shadow-scentara-card md:p-7">
            <div>
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#F6DFCB] text-[#8A4F25]">
                  <CalendarClock className="h-5 w-5" />
                </span>
                <div>
                  <span className="text-[11px] font-bold tracking-[0.08em] text-[#359FA0] uppercase">
                    Fitur MVP 03
                  </span>
                  <h3 className="text-[20px] font-extrabold text-[#133838]">
                    Integrasi Jadwal Harian &amp; Agenda Mahasiswa
                  </h3>
                </div>
              </div>

              <p className="mt-4 text-[14px] leading-[1.6] text-[#4A6A69]">
                Catat jadwal kuliah, presentasi formal, hingga rapat organisasi malam.
                Scentara menyelaraskan aroma dari koleksimu dan memberi saran{" "}
                <strong className="font-semibold text-[#133838]">transisi aroma</strong>{" "}
                jika ada dua acara kontras dalam sehari.
              </p>
            </div>

            {/* Visual Preview from 06_Agenda_Harian v2 & 13_Transisi_Aroma v2 */}
            <div className="mt-6 space-y-3">
              {[
                {
                  start: "08.00",
                  end: "10.00",
                  title: "Kuliah",
                  place: "A3.02, Kampus",
                  chip: "Fresh" as const,
                  accent: "#359FA0",
                },
                {
                  start: "13.00",
                  end: "15.00",
                  title: "Presentasi Formal",
                  place: "Gedung B, Lt. 2",
                  chip: "Woody" as const,
                  accent: "#B87A2E",
                },
                {
                  start: "19.00",
                  end: "21.00",
                  title: "Acara Organisasi",
                  place: "Ruang UKM",
                  chip: "Floral" as const,
                  accent: "#C4574A",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-center justify-between rounded-[20px] border border-[#D3E8E7]/70 bg-white px-4 py-3 shadow-scentara-card"
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className="h-11 w-1.5 rounded-[3px]"
                      style={{ backgroundColor: item.accent }}
                    />
                    <div className="w-12">
                      <div className="text-[15px] font-extrabold text-[#133838]">
                        {item.start}
                      </div>
                      <div className="text-[12px] text-[#4A6A69]">{item.end}</div>
                    </div>
                    <span className="h-10 w-[1px] bg-[#D3E8E7]" />
                    <div>
                      <div className="text-[15px] font-bold text-[#133838]">
                        {item.title}
                      </div>
                      <div className="flex items-center gap-1 text-[12px] text-[#4A6A69]">
                        <MapPin className="h-3 w-3 text-[#359FA0]" />
                        <span>{item.place}</span>
                      </div>
                    </div>
                  </div>
                  <AromaChip category={item.chip} />
                </div>
              ))}

              <div className="rounded-[18px] bg-scentara-banner-dark px-4 py-3 text-white">
                <div className="text-[11px] font-bold tracking-[0.06em] text-[#8AD6D1] uppercase">
                  Transisi Aroma Otomatis
                </div>
                <div className="mt-1 text-[13px] font-semibold text-[#F3FBFA]">
                  Pagi–Sore: <span className="font-extrabold text-white">Luna Bloom</span>{" "}
                  → Malam: <span className="font-extrabold text-white">Oak Whisper</span>
                </div>
              </div>
            </div>
          </article>

          {/* MVP 4: Panduan Takaran & Titik Semprot */}
          <article className="flex flex-col justify-between rounded-[24px] border border-[#F5F5F5] bg-white p-6 shadow-scentara-card md:p-7">
            <div>
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#F8E3E0] text-[#94483E]">
                  <SprayCan className="h-5 w-5" />
                </span>
                <div>
                  <span className="text-[11px] font-bold tracking-[0.08em] text-[#359FA0] uppercase">
                    Fitur MVP 04
                  </span>
                  <h3 className="text-[20px] font-extrabold text-[#133838]">
                    Panduan Takaran &amp; Titik Semprot
                  </h3>
                </div>
              </div>

              <p className="mt-4 text-[14px] leading-[1.6] text-[#4A6A69]">
                Takaran semprot presisi sesuai konsentrasi (<strong>EDT</strong>,{" "}
                <strong>EDP</strong>, <strong>Extrait</strong>) serta visualisasi titik
                prioritas—termasuk opsi area pakaian/hijab—untuk ketahanan 8–10 jam tanpa{" "}
                <em>overspraying</em>.
              </p>
            </div>

            {/* Visual Preview from 03_Panduan_Takaran v2 */}
            <div className="mt-6 space-y-4">
              <div className="flex items-center gap-4 rounded-[20px] border border-[#D3E8E7]/70 bg-[#F3FBFA] p-3.5">
                <div className="flex h-16 w-24 shrink-0 items-center justify-center rounded-[16px] bg-scentara-feature-dark text-[24px] font-extrabold text-white">
                  3–5×
                </div>
                <div>
                  <div className="text-[14px] font-bold text-[#133838]">
                    Takaran Ideal Aktivitas Kampus
                  </div>
                  <div className="mt-0.5 text-[12px] text-[#4A6A69]">
                    EDP · Tahan 6–8 jam · Hemat cairan hingga 30–40%.
                  </div>
                </div>
              </div>

              <div className="grid items-center gap-4 rounded-[20px] border border-[#D3E8E7]/70 bg-white p-4 sm:grid-cols-12">
                <div className="flex justify-center sm:col-span-5">
                  <img
                    src="/images/body-spray-guide.svg"
                    alt="Ilustrasi Titik Semprot Parfum Scentara"
                    className="h-40 w-auto object-contain"
                  />
                </div>
                <div className="space-y-2 sm:col-span-7">
                  {SPRAY_POINTS.map((p) => (
                    <div
                      key={p.num}
                      className="flex items-center justify-between text-[12px]"
                    >
                      <div className="flex items-center gap-2">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#E07A6B] text-[11px] font-bold text-white">
                          {p.num}
                        </span>
                        <span className="font-bold text-[#133838]">{p.spot}</span>
                      </div>
                      <span className="font-semibold text-[#C4574A]">{p.qty}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tips Card (#FBF0C8) */}
              <div className="flex items-start gap-3 rounded-[20px] bg-[#FBF0C8] p-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-[#E3A93A] text-white">
                  <Lightbulb className="h-4 w-4" />
                </span>
                <div className="text-[12px] leading-[1.5] text-[#5B4608]">
                  <span className="font-bold text-[#7A5B0A]">Tips Aplikasi:</span>{" "}
                  Semprot dari jarak 15–20 cm setelah mandi saat kulit lembap, dan jangan
                  digosok agar struktur <em>notes</em> tetap utuh.
                </div>
              </div>
            </div>
          </article>
        </div>

        {/* MVP 5: Ensiklopedia Notes, Piramida Aroma, Brand Lokal & Narasi */}
        <article
          id="ensiklopedia"
          className="mt-7 rounded-[28px] border border-[#F5F5F5] bg-white p-6 shadow-scentara-card md:p-8 lg:p-10"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left: Feature Explanation + Interactive Aroma Pyramid */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#E8E2F1] text-[#5B4B7A]">
                  <BookOpen className="h-5 w-5" />
                </span>
                <div>
                  <span className="text-[11px] font-bold tracking-[0.08em] text-[#359FA0] uppercase">
                    Fitur MVP 05
                  </span>
                  <h3 className="text-[22px] font-extrabold text-[#133838] md:text-[24px]">
                    Ensiklopedia Notes &amp; Piramida Aroma
                  </h3>
                </div>
              </div>

              <p className="mt-4 text-[14px] leading-[1.65] text-[#4A6A69] md:text-[15px]">
                Pusat katalog &amp; rak koleksi digital (<em>Full Bottle</em> &amp;{" "}
                <em>Decant</em>) yang meleburkan{" "}
                <strong className="font-semibold text-[#133838]">
                  basis data merek lokal Indonesia (HMNS, Kahf, Alchemist, SAFF &amp; Co.)
                </strong>{" "}
                dan desainer global—lengkap dengan{" "}
                <strong className="font-semibold text-[#133838]">
                  deskripsi aroma berbasis narasi suasana nyata
                </strong>{" "}
                agar mudah dipahami pengguna awam.
              </p>

              {/* Interactive Aroma Pyramid Component (Figma #144:341) */}
              <div className="mt-6 rounded-[20px] border border-[#D3E8E7] bg-[#F3FBFA] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[15px] font-bold text-[#133838]">
                    Piramida Aroma Interaktif
                  </span>
                  <div className="flex gap-1.5">
                    {(["top", "middle", "base"] as const).map((tier) => (
                      <button
                        key={tier}
                        type="button"
                        onClick={() => setActiveTier(tier)}
                        className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase transition-colors ${
                          activeTier === tier
                            ? "bg-scentara-cta text-white"
                            : "border border-[#D3E8E7] bg-white text-[#4A6A69] hover:bg-[#EBF5F6]"
                        }`}
                      >
                        {tier}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-5 grid items-center gap-5 sm:grid-cols-12">
                  {/* Visual 3-tier Pyramid */}
                  <div className="flex flex-col items-center gap-1.5 sm:col-span-5">
                    <button
                      type="button"
                      onClick={() => setActiveTier("top")}
                      className={`flex h-10 w-20 items-center justify-center rounded-t-[16px] rounded-b-[6px] text-[11px] font-extrabold transition-all ${
                        activeTier === "top"
                          ? "scale-105 bg-[#359FA0] text-white shadow-scentara-base"
                          : "bg-[#DBF2F1] text-[#287778] hover:bg-[#C0E1E2]"
                      }`}
                    >
                      TOP
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTier("middle")}
                      className={`flex h-11 w-32 items-center justify-center rounded-[8px] text-[11px] font-extrabold transition-all ${
                        activeTier === "middle"
                          ? "scale-105 bg-[#E07A6B] text-white shadow-scentara-base"
                          : "bg-[#F8E3E0] text-[#94483E] hover:opacity-90"
                      }`}
                    >
                      MIDDLE
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTier("base")}
                      className={`flex h-11 w-44 items-center justify-center rounded-[8px] rounded-b-[14px] text-[11px] font-extrabold transition-all ${
                        activeTier === "base"
                          ? "scale-105 bg-[#8A4F25] text-white shadow-scentara-base"
                          : "bg-[#EEE3D5] text-[#6B4A2B] hover:opacity-90"
                      }`}
                    >
                      BASE
                    </button>
                  </div>

                  {/* Active Tier Details */}
                  <div className="sm:col-span-7">
                    <div
                      className="text-[11px] font-bold tracking-[0.06em] uppercase"
                      style={{ color: tierInfo.color }}
                    >
                      {tierInfo.label}
                    </div>
                    <div className="mt-0.5 text-[12px] text-[#4A6A69]">
                      {tierInfo.window}
                    </div>
                    <div className="mt-3 space-y-2">
                      {tierInfo.notes.map((n) => {
                        const modalData = NOTE_DETAILS.find(
                          (item) => item.name.toLowerCase() === n.name.toLowerCase()
                        );
                        return (
                          <button
                            key={n.name}
                            type="button"
                            onClick={() => modalData && setSelectedNote(modalData)}
                            className="flex w-full items-center justify-between rounded-[19px] bg-white px-2.5 py-1.5 text-left shadow-scentara-sm transition-transform hover:translate-x-0.5"
                          >
                            <span className="flex items-center gap-2.5">
                              <img
                                src={n.icon}
                                alt={n.name}
                                className="h-7 w-7 rounded-full object-contain"
                              />
                              <span className="text-[13px] font-bold text-[#133838]">
                                {n.name}
                              </span>
                            </span>
                            <span className="pr-1.5 text-[11px] font-semibold text-[#287778]">
                              Detail →
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Clickable Fragrance Notes Pills (Figma #134:257) */}
              <div className="mt-5">
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-bold text-[#133838]">
                    Ketuk Notes untuk Penjelasan Narasi &amp; Parfum Serupa:
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {NOTE_DETAILS.map((note) => (
                    <button
                      key={note.id}
                      type="button"
                      onClick={() => setSelectedNote(note)}
                      className="inline-flex items-center gap-2 rounded-full bg-white py-[5px] pr-3.5 pl-[6px] text-[13px] font-bold text-[#133838] shadow-scentara-pill transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#359FA0]"
                    >
                      <span
                        className="flex h-[34px] w-[34px] items-center justify-center rounded-full"
                        style={{ backgroundColor: note.tileBg }}
                      >
                        <img
                          src={note.icon}
                          alt={note.name}
                          className="h-5 w-5 object-contain"
                        />
                      </span>
                      <span>{note.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Katalog Lokal & Koleksi Pribadi Preview */}
            <div className="space-y-3.5 lg:col-span-6">
              <div className="flex items-center justify-between">
                <span className="text-[15px] font-bold text-[#133838]">
                  Contoh Katalog Lokal &amp; Rak Koleksi Pribadi
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#DBF2F1] px-3 py-1 text-[11px] font-bold text-[#287778]">
                  <Sparkles className="h-3 w-3" /> Lokal + Global
                </span>
              </div>

              {ENCYCLOPEDIA_SAMPLES.map((perfume) => (
                <div
                  key={perfume.name}
                  className="rounded-[20px] border border-[#D3E8E7]/70 bg-[#F3FBFA]/60 p-4 shadow-scentara-sm"
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className="flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-[18px] p-2"
                      style={{ backgroundColor: perfume.thumbBg }}
                    >
                      <img
                        src={perfume.thumb}
                        alt={perfume.name}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h4 className="text-[17px] font-extrabold text-[#133838]">
                            {perfume.name}
                          </h4>
                          <div className="text-[12px] font-semibold text-[#287778]">
                            {perfume.brand} · {perfume.concentration}
                          </div>
                        </div>
                        <div className="flex gap-1.5">
                          {perfume.chips.map((c) => (
                            <AromaChip key={c} category={c} />
                          ))}
                        </div>
                      </div>

                      <p className="mt-2 text-[12px] leading-[1.5] text-[#4A6A69]">
                        <span className="font-bold text-[#184848]">Narasi:</span>{" "}
                        {perfume.narrative}
                      </p>

                      {/* Liquid Level Track matching 15_Koleksi_Saya v2 */}
                      <div className="mt-2.5 flex items-center gap-3">
                        <span className="shrink-0 text-[11px] font-medium text-[#4A6A69]">
                          {perfume.volume}
                        </span>
                        <div className="h-1.5 flex-1 rounded-[3px] bg-[#DBF2F1]">
                          <div
                            className="h-1.5 rounded-[3px]"
                            style={{
                              width: `${perfume.levelPct}%`,
                              backgroundColor: perfume.levelColor,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </article>
      </div>

      {/* Note Modal matching Figma "Note Modal / Bergamot" (#133:405) */}
      {selectedNote && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#133838]/45 p-5 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="note-modal-title"
          onClick={() => setSelectedNote(null)}
        >
          <div
            className="relative w-full max-w-[380px] rounded-[24px] bg-white p-6 shadow-scentara-card-hover"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedNote(null)}
              aria-label="Tutup detail note"
              className="absolute top-5 right-5 flex h-[34px] w-[34px] items-center justify-center rounded-full bg-[#DBF2F1] text-[#184848] transition-colors hover:bg-[#C0E1E2]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-4">
              <div
                className="flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-[18px]"
                style={{ backgroundColor: selectedNote.tileBg }}
              >
                <img
                  src={selectedNote.icon}
                  alt={selectedNote.name}
                  className="h-10 w-10 object-contain"
                />
              </div>
              <div>
                <div className="text-[12px] font-bold text-[#4A6A69]">
                  {selectedNote.family}
                </div>
                <h4
                  id="note-modal-title"
                  className="text-[28px] leading-[1.2] font-bold text-[#133838]"
                >
                  {selectedNote.name}
                </h4>
              </div>
            </div>

            <p className="mt-4 text-[14px] leading-[20px] font-medium text-[#4A6A69]">
              {selectedNote.description}
            </p>

            <div className="my-4 h-[1px] w-full bg-[#D3E8E7]" />

            <div className="text-[12px] font-bold text-[#359FA0]">
              Parfum Lain dengan Notes Serupa
            </div>
            <div className="mt-3 grid grid-cols-4 gap-2.5">
              {selectedNote.similarPerfumes.map((sim) => (
                <div key={sim.name} className="text-center">
                  <div
                    className="mx-auto flex h-16 w-16 items-center justify-center rounded-[20px] text-[11px] font-extrabold text-[#133838]"
                    style={{ backgroundColor: sim.tileBg }}
                  >
                    {sim.brand}
                  </div>
                  <div className="mt-1.5 text-[11px] leading-tight font-bold text-[#133838]">
                    {sim.name}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

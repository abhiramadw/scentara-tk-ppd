import {
  ArrowRight,
  Clock,
  CloudSun,
  Droplets,
  MapPin,
  Sparkles,
  Sun,
  Wind,
} from "lucide-react";
import { AromaChip } from "./AromaChip";

const HERO_METRICS = [
  { value: "< 1 Menit", label: "Keputusan parfum setiap pagi" },
  { value: "0% Cloying", label: "Selaras cuaca & kelas ber-AC" },
  { value: "30–40%", label: "Penghematan cairan parfum" },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-scentara-page pt-10 pb-16 md:pt-14 md:pb-24 lg:pt-16 lg:pb-28">
      {/* Animated organic background circles matching Figma deco 1 & deco 2 */}
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -top-16 -right-16 h-72 w-72 rounded-full bg-[#8AD6D1]/25"
      />
      <div
        aria-hidden="true"
        className="animate-float-reverse pointer-events-none absolute top-44 -left-20 h-56 w-56 rounded-full bg-[#8AD6D1]/18"
      />
      <div
        aria-hidden="true"
        className="animate-pulse-soft pointer-events-none absolute bottom-10 left-1/3 h-40 w-40 rounded-full bg-[#DBF2F1]/70"
      />

      <div className="relative mx-auto grid max-w-[1200px] items-center gap-12 px-5 md:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        {/* Copy & Value Proposition */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#DBF2F1] px-3.5 py-1.5 text-[11px] font-bold tracking-[0.08em] text-[#287778] uppercase shadow-scentara-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#359FA0]" />
            Asisten Wewangian Mahasiswa S1 UI
          </div>

          <h1 className="mt-5 text-[36px] leading-[1.1] font-extrabold tracking-[-0.02em] text-[#133838] sm:text-[48px] lg:text-[56px]">
            Satu parfum pasti untuk harimu di kampus.
          </h1>

          <p className="mt-5 max-w-[540px] text-[16px] leading-[1.6] font-medium text-[#4A6A69] md:text-[18px]">
            Berhenti menebak-nebak botol parfum setiap pagi. Scentara memadukan{" "}
            <span className="font-semibold text-[#184848]">
              cuaca lokal real-time Depok &amp; Jakarta
            </span>
            , konteks{" "}
            <span className="font-semibold text-[#184848]">
              ruang kelas ber-AC vs outdoor
            </span>
            , dan agenda kuliahmu—untuk mencegah aroma menyengat (<em>cloying</em>)
            serta pemakaian boros (<em>overspraying</em>).
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href="#simulasi"
              className="inline-flex h-[54px] items-center justify-center gap-2.5 rounded-[28px] bg-scentara-cta px-7 text-[16px] font-bold text-white shadow-scentara-base transition-all duration-300 hover:-translate-y-1 hover:shadow-scentara-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#359FA0]"
            >
              Simulasikan Rekomendasi
              <ArrowRight className="h-5 w-5" />
            </a>
            <a
              href="#fitur"
              className="inline-flex h-[52px] items-center justify-center rounded-[24px] border-[1.5px] border-[#359FA0] bg-white px-6 text-[15px] font-bold text-[#287778] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#EBF5F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#359FA0]"
            >
              Pelajari 5 Fitur MVP
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-4">
            {HERO_METRICS.map((item) => (
              <div
                key={item.value}
                className="rounded-[20px] border border-[#F5F5F5] bg-white p-3.5 shadow-scentara-card-hover hover:border-[#8AD6D1] sm:p-4"
              >
                <div className="text-[17px] font-extrabold text-[#133838] sm:text-[20px]">
                  {item.value}
                </div>
                <div className="mt-1 text-[11px] leading-[1.4] font-medium text-[#4A6A69] sm:text-[12px]">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Authentic Figma Mobile App Mockup Frame ("Home" #64:707) */}
        <div className="flex justify-center lg:col-span-6 lg:justify-end">
          <div className="group relative w-full max-w-[390px] overflow-hidden rounded-[32px] border-[6px] border-white bg-gradient-to-b from-[#DBF2F1] to-[#FFFFFF] shadow-[0_20px_50px_rgba(19,56,56,0.12)] transition-transform duration-500 hover:-translate-y-1.5">
            {/* Top Curved Weather Hero */}
            <div className="relative overflow-hidden rounded-b-[40px] bg-scentara-hero-mint px-5 pt-6 pb-12 shadow-scentara-md">
              <img
                src="/images/hero-bg-texture.png"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25 mix-blend-soft-light"
              />
              <CloudSun
                aria-hidden="true"
                className="animate-pulse-soft pointer-events-none absolute -top-2 -right-3 h-36 w-36 text-white/20"
              />

              <div className="relative z-10">
                <div className="flex items-center gap-1.5 text-[14px] font-semibold text-[#184848]">
                  <MapPin className="h-3.5 w-3.5 text-[#184848]" />
                  <span>Depok · Kampus UI</span>
                </div>

                <h2 className="mt-1.5 text-[24px] leading-[32px] font-bold text-[#133838]">
                  Welcome, Nadin!
                </h2>

                <div className="mt-3 flex items-center gap-5">
                  <span className="text-shadow-temp text-[48px] leading-[48px] font-bold text-[#133838]">
                    28°C
                  </span>
                  <span className="h-8 w-[3px] rounded-full bg-[#184848]/80" />
                  <div>
                    <div className="text-[14px] leading-[20px] font-semibold text-[#184848]">
                      Cerah Berawan
                    </div>
                    <div className="text-[14px] leading-[20px] font-medium text-[#184848]">
                      Lembap 70%
                    </div>
                  </div>
                </div>

                {/* Weather Glass Chips */}
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/70 bg-white/60 px-2.5 py-1 text-[11px] font-semibold text-[#184848] backdrop-blur-xs transition-transform duration-200 hover:scale-105">
                    <Droplets className="h-3.5 w-3.5" />
                    Hujan 10%
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/70 bg-white/60 px-2.5 py-1 text-[11px] font-semibold text-[#184848] backdrop-blur-xs transition-transform duration-200 hover:scale-105">
                    <Wind className="h-3.5 w-3.5" />8 km/j
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/70 bg-white/60 px-2.5 py-1 text-[11px] font-semibold text-[#184848] backdrop-blur-xs transition-transform duration-200 hover:scale-105">
                    <Sun className="h-3.5 w-3.5" />
                    UV 6
                  </span>
                </div>
              </div>
            </div>

            {/* Mascot + Speech Bubble overlapping hero */}
            <div className="relative z-20 -mt-10 flex items-end justify-end gap-2 px-5">
              <div className="animate-mascot-bob mb-3 inline-flex items-center gap-1.5 rounded-[14px] bg-white px-3.5 py-1.5 text-[12px] font-bold text-[#184848] shadow-scentara-bubble">
                <Sparkles className="h-3.5 w-3.5 text-[#359FA0]" />
                <span>Today&apos;s Scent</span>
              </div>
              <img
                src="/images/mascot-scentara.svg"
                alt="Maskot Scentara"
                className="animate-mascot-bob h-[92px] w-[77px] object-contain drop-shadow-sm"
              />
            </div>

            {/* Main Recommendation Card (#76:1755) */}
            <div className="px-5 pt-1 pb-5">
              <div className="overflow-hidden rounded-[24px] border border-[#F5F5F5] bg-[#F3FBFA] shadow-scentara-card-hover hover:border-[#8AD6D1]">
                <div className="relative flex items-center gap-3 px-4 pt-5 pb-4">
                  <div className="relative -ml-3 flex h-[138px] w-[112px] shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-105">
                    <img
                      src="/images/perfume-coco-chanel-6c81d1.png"
                      alt="Botol Parfum Coco Chanel"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="min-w-0 flex-1 space-y-2.5">
                    <div>
                      <div className="text-[22px] leading-[28px] font-bold text-[#287778]">
                        Coco Chanel
                      </div>
                      <div className="text-[13px] font-semibold text-[#4A6A69]">
                        Eau de Parfum · 3–4× semprot
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <AromaChip category="Floral" />
                      <AromaChip category="Fresh" />
                    </div>
                    <p className="text-[12px] leading-[16px] font-medium text-[#4A6A69]">
                      Perpaduan floral dengan wangi fresh yang sopan untuk ruang kelas ber-AC.
                    </p>
                  </div>
                </div>
                <a
                  href="#simulasi"
                  className="flex h-[36px] items-center justify-end gap-1.5 bg-[#308F90] px-4 text-[12px] font-semibold text-[#EBF5F6] transition-colors hover:bg-[#287778]"
                >
                  <span>Lihat Panduan &amp; Simulasi</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              {/* Compact Agenda Hari Ini preview matching Home */}
              <div className="mt-5">
                <div className="flex items-center justify-between">
                  <span className="text-[15px] font-bold text-[#133838]">
                    Agenda Hari Ini
                  </span>
                  <span className="text-[12px] font-semibold text-[#287778]">
                    Selaras Jadwal
                  </span>
                </div>
                <div className="mt-2.5 space-y-2">
                  {[
                    { title: "Kuliah", place: "Kampus · Kelas ber-AC", time: "08.00" },
                    { title: "Presentasi", place: "Gedung B", time: "13.00" },
                  ].map((agenda) => (
                    <div
                      key={agenda.title}
                      className="flex items-center justify-between rounded-[16px] border border-[#D3E8E7]/70 bg-white px-3.5 py-2.5 shadow-scentara-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8AD6D1]"
                    >
                      <div>
                        <div className="text-[13px] font-bold text-[#304B49]">
                          {agenda.title}
                        </div>
                        <div className="flex items-center gap-1 text-[11px] font-medium text-[#68A19D]">
                          <MapPin className="h-3 w-3" />
                          <span>{agenda.place}</span>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-[64px] bg-[#FFFAED] px-2.5 py-1 text-[12px] font-bold text-[#999076]">
                        <Clock className="h-3 w-3" />
                        {agenda.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

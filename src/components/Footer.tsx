import { ArrowUpRight, Sparkles } from "lucide-react";
import { DropLoveButton } from "./DropLoveButton";
import { RevealOnScroll } from "./RevealOnScroll";

export function Footer() {
  return (
    <footer className="bg-scentara-page pt-10 pb-12 md:pt-14">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8 lg:px-12">
        {/* Closing Banner matching Home banner / Tambah koleksi (#92:50) */}
        <RevealOnScroll>
          <div className="relative rounded-[28px] bg-scentara-banner-dark p-7 text-white shadow-scentara-md md:p-10">
            <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px]">
              <div
                aria-hidden="true"
                className="animate-float-slow absolute -top-14 right-12 h-44 w-44 rounded-full bg-[#5CC9C7]/20"
              />
              <div
                aria-hidden="true"
                className="animate-float-reverse absolute -bottom-12 -right-6 h-32 w-32 rounded-full bg-[#8AD6D1]/20"
              />
            </div>

            <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="flex items-center gap-5">
                <img
                  src="/images/mascot-scentara.svg"
                  alt="Maskot Scentara"
                  className="animate-mascot-bob hidden h-24 w-20 shrink-0 object-contain sm:block"
                />
                <div className="max-w-[540px]">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold tracking-[0.06em] text-[#DBF2F1] uppercase">
                    <Sparkles className="h-3.5 w-3.5" />
                    Bukan Sekadar Wangi, Tapi Tahu Cara Pakainya
                  </div>
                  <h2 className="mt-3 text-[24px] leading-[1.25] font-extrabold text-white md:text-[30px]">
                    Temukan satu parfum yang paling cocok untuk harimu bersama Scentara.
                  </h2>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#DBF2F1]">
                    Dirancang khusus untuk ritme kuliah mahasiswa S1 Universitas Indonesia—dari
                    cuaca Depok/Jakarta, kelas ber-AC, hingga pengelolaan koleksi botol penuh
                    maupun decant.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <DropLoveButton />
                <a
                  href="#simulasi"
                  className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-white px-6 text-[14px] font-bold text-[#184848] shadow-scentara-base transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#DBF2F1]"
                >
                  Coba Simulasi Sekarang
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </RevealOnScroll>

        {/* Footer Bottom Links & Credits */}
        <div className="mt-10 flex flex-col justify-between gap-6 border-t border-[#D3E8E7] pt-8 md:flex-row md:items-center">
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] bg-scentara-cta">
              <img
                src="/images/mascot-scentara.svg"
                alt="Logo Scentara"
                className="h-6 w-6 object-contain"
              />
            </span>
            <div>
              <div className="text-[16px] font-extrabold text-[#133838]">Scentara</div>
              <p className="mt-0.5 text-[12px] text-[#4A6A69]">
                Asisten wewangian digital kontekstual berbasis cuaca lokal, ruangan, dan
                agenda harian.
              </p>
            </div>
          </div>

          <nav
            className="flex flex-wrap gap-x-6 gap-y-2 text-[13px] font-semibold text-[#287778]"
            aria-label="Navigasi footer"
          >
            <a href="#" className="transition-colors hover:text-[#133838]">
              Beranda
            </a>
            <a href="#masalah" className="transition-colors hover:text-[#133838]">
              Masalah
            </a>
            <a href="#fitur" className="transition-colors hover:text-[#133838]">
              5 Fitur MVP
            </a>
            <a href="#ensiklopedia" className="transition-colors hover:text-[#133838]">
              Ensiklopedia Notes
            </a>
            <a href="#simulasi" className="transition-colors hover:text-[#133838]">
              Simulasi
            </a>
          </nav>

          <div className="text-[12px] leading-[1.5] text-[#4A6A69] md:text-right">
            <div className="font-bold text-[#133838]">
              Tim Scentara · Kelompok B01
            </div>
            <div>Proyek Pengelolaan Produk Digital · Universitas Indonesia (2026)</div>
          </div>
        </div>
      </div>
    </footer>
  );
}

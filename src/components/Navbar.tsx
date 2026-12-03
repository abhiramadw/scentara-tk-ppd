"use client";

import { useState } from "react";
import { Menu, Sparkles, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#masalah", label: "Masalah" },
  { href: "#fitur", label: "Fitur MVP" },
  { href: "#ensiklopedia", label: "Ensiklopedia" },
  { href: "#simulasi", label: "Simulasi" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-[76px] border-b border-[#D3E8E7]/70 bg-[#F3FBFA]/85 backdrop-blur-md shadow-scentara-navbar">
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-5 md:px-8 lg:px-12">
        <a
          href="#"
          className="flex items-center gap-2.5 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#359FA0]"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-[14px] bg-scentara-cta shadow-scentara-base">
            <img
              src="/images/mascot-scentara.svg"
              alt="Ikon Maskot Scentara"
              className="h-7 w-7 object-contain"
            />
          </span>
          <span className="text-[20px] font-extrabold tracking-[-0.02em] text-[#133838]">
            Scentara
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Navigasi utama">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[14px] font-semibold text-[#404040] transition-colors hover:text-[#287778] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#359FA0]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#simulasi"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-scentara-cta px-6 text-[14px] font-bold text-white shadow-scentara-base transition-all hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#359FA0]"
          >
            <Sparkles className="h-4 w-4" />
            Coba Simulasi
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Tutup menu navigasi" : "Buka menu navigasi"}
          aria-expanded={open}
          className="flex h-10 w-10 items-center justify-center rounded-[20px] bg-white text-[#133838] shadow-scentara-card md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-b border-[#D3E8E7] bg-[#FFFFFF] px-5 py-4 shadow-scentara-card md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Navigasi mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-[14px] px-3 py-2 text-[14px] font-semibold text-[#133838] hover:bg-[#EBF5F6] hover:text-[#287778]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#simulasi"
              onClick={() => setOpen(false)}
              className="mt-1 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-scentara-cta px-6 text-[14px] font-bold text-white"
            >
              <Sparkles className="h-4 w-4" />
              Coba Simulasi
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

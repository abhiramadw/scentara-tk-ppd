import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Scentara — Asisten Wewangian Digital Kontekstual untuk Mahasiswa UI",
  description:
    "Satu rekomendasi parfum pasti setiap pagi sesuai cuaca lokal real-time, konteks ruangan ber-AC atau outdoor, dan agenda kuliahmu — lengkap dengan panduan takaran dan titik semprot.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={plusJakartaSans.variable}>
      <body className="min-h-screen bg-[#F3FBFA] text-[#133838] antialiased selection:bg-[#DBF2F1] selection:text-[#133838]">
        {children}
      </body>
    </html>
  );
}

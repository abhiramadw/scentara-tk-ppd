"use client";

import { useState } from "react";
import {
  BookOpen,
  CalendarClock,
  Check,
  CloudRain,
  CloudSun,
  Compass,
  Droplets,
  Lightbulb,
  MapPin,
  Sparkles,
  SprayCan,
  Sun,
  Wind,
  X,
} from "lucide-react";
import {
  ENCYCLOPEDIA_SAMPLES,
  NOTE_DETAILS,
  type AromaCategory,
  type NoteDetail,
} from "@/data/scentara";
import { AromaChip } from "./AromaChip";
import { RevealOnScroll } from "./RevealOnScroll";

type PyramidTier = "top" | "middle" | "base";
type WeatherPresetKey = "cerah" | "terik" | "hujan";
type ConcentrationKey = "EDT" | "EDP" | "Extrait";
type SprayModeKey = "kulit" | "pakaian";
type FilterKey = "Semua" | "Floral" | "Fresh" | "Woody" | "Citrus";

const WEATHER_PRESETS: Record<
  WeatherPresetKey,
  {
    label: string;
    subtitle: string;
    temp: string;
    humidity: string;
    wind: string;
    riskLabel: string;
    riskColor: string;
    riskPct: number;
    good: AromaCategory[];
    avoid: AromaCategory;
  }
> = {
  cerah: {
    label: "Depok 28°C",
    subtitle: "Depok · Terasa seperti 31°C",
    temp: "28°C",
    humidity: "Lembap 70%",
    wind: "8 km/j",
    riskLabel: "Sedang",
    riskColor: "#B87A2E",
    riskPct: 54,
    good: ["Fresh", "Citrus"],
    avoid: "Sweet",
  },
  terik: {
    label: "Terik 33°C",
    subtitle: "Depok · Siang panas terik",
    temp: "33°C",
    humidity: "Lembap 78%",
    wind: "6 km/j",
    riskLabel: "Tinggi",
    riskColor: "#C4574A",
    riskPct: 82,
    good: ["Citrus", "Fresh"],
    avoid: "Warm",
  },
  hujan: {
    label: "Hujan 24°C",
    subtitle: "Jakarta · Sejuk & mendung",
    temp: "24°C",
    humidity: "Lembap 86%",
    wind: "14 km/j",
    riskLabel: "Rendah",
    riskColor: "#287778",
    riskPct: 24,
    good: ["Woody", "Warm"],
    avoid: "Fresh",
  },
};

const ROOM_PRESETS = [
  { id: "ac", name: "Kelas ber-AC", desc: "Ruang tertutup, dingin" },
  { id: "lab", name: "Laboratorium", desc: "Ruang sempit & ventilasi" },
  { id: "outdoor", name: "Outdoor kampus", desc: "Panas, angin, jalan kaki" },
  { id: "transit", name: "Transit", desc: "KRL / Bikun / motor" },
] as const;

const AGENDA_DAYS = [
  { id: "sen", day: "Sen", date: "13", fullLabel: "Senin, 13 Mei", count: 2, defaultAgenda: "kuliah", hasDot: true },
  { id: "sel", day: "Sel", date: "14", fullLabel: "Selasa, 14 Mei", count: 3, defaultAgenda: "kuliah", hasDot: true },
  { id: "rab", day: "Rab", date: "15", fullLabel: "Rabu, 15 Mei", count: 2, defaultAgenda: "presentasi", hasDot: true },
  { id: "kam", day: "Kam", date: "16", fullLabel: "Kamis, 16 Mei", count: 1, defaultAgenda: "kuliah", hasDot: false },
  { id: "jum", day: "Jum", date: "17", fullLabel: "Jumat, 17 Mei", count: 2, defaultAgenda: "organisasi", hasDot: true },
];

const AGENDA_ITEMS = [
  {
    id: "kuliah",
    start: "08.00",
    end: "10.00",
    title: "Kuliah",
    place: "A3.02, Kampus",
    chip: "Fresh" as const,
    accent: "#359FA0",
    note: "Aroma ringan agar fokus belajar dan sopan di ruang ber-AC.",
  },
  {
    id: "presentasi",
    start: "13.00",
    end: "15.00",
    title: "Presentasi Formal",
    place: "Gedung B, Lt. 2",
    chip: "Woody" as const,
    accent: "#B87A2E",
    note: "Profil woody rapi dan berwibawa untuk tampil meyakinkan.",
  },
  {
    id: "organisasi",
    start: "19.00",
    end: "21.00",
    title: "Acara Organisasi",
    place: "Ruang UKM",
    chip: "Floral" as const,
    accent: "#C4574A",
    note: "Touch-up 1–2× di kerah sebelum acara malam dimulai.",
  },
];

const CONCENTRATION_GUIDE: Record<
  ConcentrationKey,
  { sprays: string; title: string; subtitle: string }
> = {
  EDT: {
    sprays: "4–6×",
    title: "Eau de Toilette (5–15%)",
    subtitle: "Tahan 4–5 jam · cocok untuk aktivitas outdoor cepat.",
  },
  EDP: {
    sprays: "3–5×",
    title: "Eau de Parfum (15–20%)",
    subtitle: "Tahan 6–8 jam · hemat cairan hingga 30–40%.",
  },
  Extrait: {
    sprays: "2–3×",
    title: "Extrait de Parfum (20–30%)",
    subtitle: "Tahan 8–10+ jam · cukup semprot tipis di titik nadi.",
  },
};

interface SprayPointItem {
  num: number;
  x: number;
  y: number;
  spot: string;
  qty: string;
  detail: string;
  quote: string;
}

const SPRAY_MODE_META: Record<
  SprayModeKey,
  { label: string; distance: string; summary: string }
> = {
  kulit: {
    label: "Kulit / Nadi",
    distance: "Jarak 10–15 cm",
    summary: "Memanfaatkan panas alami titik nadi agar aroma berkembang bertahap.",
  },
  pakaian: {
    label: "Pakaian / Hijab",
    distance: "Jarak 15–20 cm",
    summary: "Aman untuk kulit sensitif & hijab—beri jarak agar tidak meninggalkan noda.",
  },
};

const SPRAY_POINTS_BY_MODE: Record<SprayModeKey, SprayPointItem[]> = {
  kulit: [
    {
      num: 1,
      x: 70,
      y: 27,
      spot: "Belakang telinga",
      qty: "1 semprot",
      detail: "Hangat & tidak langsung terpapar angin, awet saat masuk kelas ber-AC.",
      quote: "Semprot 1× di belakang telinga ya—area ini hangat jadi aromanya naik lembut tanpa menyengat!",
    },
    {
      num: 2,
      x: 50,
      y: 42,
      spot: "Leher",
      qty: "1 semprot",
      detail: "Membantu proyeksi lembut saat berdiskusi atau presentasi.",
      quote: "Di leher cukup 1 semprot dari jarak 10–15 cm supaya tetap sopan saat duduk sebelahan di kelas.",
    },
    {
      num: 3,
      x: 50,
      y: 61,
      spot: "Dada",
      qty: "1 semprot",
      detail: "Terkunci oleh suhu tubuh di balik baju sepanjang jam kuliah.",
      quote: "Bagian dada itu titik paling awet! Suhu tubuh bantu aromamu bertahan seharian.",
    },
    {
      num: 4,
      x: 31,
      y: 55,
      spot: "Bahu / Kerah dalam",
      qty: "1 semprot",
      detail: "Alternatif tambahan agar transisi dari outdoor panas ke AC tetap halus.",
      quote: "Kalau cuaca Depok lagi terik, cukup tambah 1 semprot tipis di area bahu ini saja.",
    },
    {
      num: 5,
      x: 84,
      y: 84,
      spot: "Pergelangan tangan",
      qty: "1 semprot",
      detail: "Jangan digosok setelah disemprot agar top notes tetap utuh.",
      quote: "Ingat! Setelah semprot di pergelangan tangan, jangan digosok ya supaya top notes nggak pecah.",
    },
  ],
  pakaian: [
    {
      num: 1,
      x: 70,
      y: 27,
      spot: "Sisi luar hijab / kerah",
      qty: "1 semprot",
      detail: "Semprot dari jarak 15–20 cm agar kabut parfum menyebar merata di kain.",
      quote: "Untuk hijab atau kerah, beri jarak 15–20 cm ya supaya tidak menggumpal di satu titik.",
    },
    {
      num: 2,
      x: 50,
      y: 42,
      spot: "Lipatan kerah depan",
      qty: "1 semprot",
      detail: "Menghasilkan jejak aroma bersih setiap kali bergerak tanpa menusuk hidung.",
      quote: "Lipatan kerah depan bikin aromamu tercium rapi saat presentasi tanpa langsung menyengat.",
    },
    {
      num: 3,
      x: 50,
      y: 61,
      spot: "Dada baju bagian luar",
      qty: "1 semprot",
      detail: "Serat kain menahan molekul parfum lebih lama saat beraktivitas di kampus.",
      quote: "Kain menahan parfum lebih lama lho—jadi nggak perlu semprot ulang berkali-kali!",
    },
    {
      num: 4,
      x: 31,
      y: 55,
      spot: "Bahu outer / almamater",
      qty: "1 semprot",
      detail: "Aman bagi pemilik kulit sensitif dan menghindari noda pada kain berwarna terang.",
      quote: "Kulit sensitif? Arahkan ke bahu outer dengan jarak aman supaya kain tetap bersih bebas noda.",
    },
    {
      num: 5,
      x: 84,
      y: 84,
      spot: "Ujung lengan pakaian",
      qty: "1 semprot",
      detail: "Memberi kesan segar tipis saat mencatat atau berjabat tangan.",
      quote: "1 semprot tipis di ujung lengan bikin suasana segar tiap kali kamu menggerakkan tangan.",
    },
  ],
};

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

const FILTER_OPTIONS: FilterKey[] = ["Semua", "Floral", "Fresh", "Woody", "Citrus"];

export function FeaturesSection() {
  const [weatherPreset, setWeatherPreset] = useState<WeatherPresetKey>("cerah");
  const [selectedRooms, setSelectedRooms] = useState<string[]>(["ac", "transit"]);
  const [activeDayId, setActiveDayId] = useState<string>("sel");
  const [activeAgendaId, setActiveAgendaId] = useState<string>("kuliah");
  const [concentration, setConcentration] = useState<ConcentrationKey>("EDP");
  const [sprayMode, setSprayMode] = useState<SprayModeKey>("kulit");
  const [activeSprayPoint, setActiveSprayPoint] = useState<number>(1);
  const [hoveredSprayPoint, setHoveredSprayPoint] = useState<number | null>(null);
  const [isCharHovered, setIsCharHovered] = useState(false);
  const [isCharPinned, setIsCharPinned] = useState(false);
  const [activeTier, setActiveTier] = useState<PyramidTier>("top");
  const [catalogFilter, setCatalogFilter] = useState<FilterKey>("Semua");
  const [selectedNote, setSelectedNote] = useState<NoteDetail | null>(null);

  const weather = WEATHER_PRESETS[weatherPreset];
  const concInfo = CONCENTRATION_GUIDE[concentration];
  const tierInfo = PYRAMID_TIERS[activeTier];
  const activeAgenda =
    AGENDA_ITEMS.find((a) => a.id === activeAgendaId) ?? AGENDA_ITEMS[0];
  const activeDay =
    AGENDA_DAYS.find((d) => d.id === activeDayId) ?? AGENDA_DAYS[1];
  const sprayPoints = SPRAY_POINTS_BY_MODE[sprayMode];
  const activePointObj =
    sprayPoints.find((p) => p.num === activeSprayPoint) ?? sprayPoints[0];
  const previewPointObj =
    sprayPoints.find((p) => p.num === (hoveredSprayPoint ?? activeSprayPoint)) ??
    activePointObj;
  const showCharSpeech = isCharHovered || isCharPinned || hoveredSprayPoint !== null;

  const hasAcOrLab = selectedRooms.includes("ac") || selectedRooms.includes("lab");
  const hasOutdoor = selectedRooms.includes("outdoor") || selectedRooms.includes("transit");

  const splMeters = [
    {
      label: "Sillage (jejak)",
      val: hasAcOrLab && !hasOutdoor ? "Sangat Rendah" : hasAcOrLab ? "Rendah" : "Sedang",
      pct: hasAcOrLab && !hasOutdoor ? 24 : hasAcOrLab ? 35 : 62,
      color: "#359FA0",
    },
    {
      label: "Projection (pancaran)",
      val: hasOutdoor && !hasAcOrLab ? "Tinggi" : "Sedang",
      pct: hasOutdoor && !hasAcOrLab ? 74 : 50,
      color: "#E3A93A",
    },
    {
      label: "Longevity (ketahanan)",
      val: hasOutdoor ? "Tinggi" : "Sedang–Tinggi",
      pct: hasOutdoor ? 88 : 72,
      color: "#287778",
    },
  ];

  const toggleRoom = (id: string) => {
    setSelectedRooms((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((item) => item !== id) : prev;
      }
      return [...prev, id];
    });
  };

  const filteredCatalog =
    catalogFilter === "Semua"
      ? ENCYCLOPEDIA_SAMPLES
      : ENCYCLOPEDIA_SAMPLES.filter((item) => item.chips.includes(catalogFilter));

  return (
    <section
      id="fitur"
      className="relative overflow-hidden bg-scentara-page py-16 md:py-24"
    >
      {/* Floating ambient circles */}
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute top-24 -right-20 h-72 w-72 rounded-full bg-[#8AD6D1]/22"
      />
      <div
        aria-hidden="true"
        className="animate-float-reverse pointer-events-none absolute bottom-32 -left-24 h-64 w-64 rounded-full bg-[#8AD6D1]/18"
      />

      <div className="relative mx-auto max-w-[1200px] px-5 md:px-8 lg:px-12">
        {/* Section Heading */}
        <RevealOnScroll className="max-w-[720px]">
          <span className="inline-flex rounded-full bg-[#DBF2F1] px-3.5 py-1.5 text-[11px] font-bold tracking-[0.08em] text-[#287778] uppercase">
            5 Fitur Inti MVP Scentara
          </span>
          <h2 className="mt-4 text-[30px] leading-[1.2] font-extrabold text-[#133838] md:text-[40px]">
            Bukan sekadar katalog notes—Scentara memandu keputusan &amp; takaranmu.
          </h2>
          <p className="mt-3 text-[16px] leading-[1.6] font-medium text-[#4A6A69]">
            Lima fitur prioritas hasil validasi bersama mahasiswa UI—silakan klik langsung
            elemen pada setiap kartu di bawah untuk mencoba interaksinya.
          </p>
        </RevealOnScroll>

        {/* Features 1 & 2 Grid */}
        <div className="mt-12 grid gap-7 lg:grid-cols-2">
          {/* MVP 1: Rekomendasi Berbasis Cuaca Lokal Real-Time */}
          <RevealOnScroll delayMs={40}>
            <article className="group flex h-full flex-col gap-6 rounded-[24px] border border-[#F5F5F5] bg-white p-6 shadow-scentara-card-hover hover:border-[#8AD6D1] md:p-7">
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#DBF2F1] text-[#287778] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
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
                  agar tidak memicu efek menyengat (<em>cloying</em>).
                </p>
              </div>

              <div className="space-y-4">
                {/* Interactive Weather Switcher */}
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(WEATHER_PRESETS) as WeatherPresetKey[]).map((key) => {
                    const active = key === weatherPreset;
                    const Icon =
                      key === "terik" ? Sun : key === "hujan" ? CloudRain : CloudSun;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setWeatherPreset(key)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold transition-all ${
                          active
                            ? "bg-scentara-cta text-white shadow-scentara-sm"
                            : "border border-[#D3E8E7] bg-[#F3FBFA] text-[#4A6A69] hover:bg-[#EBF5F6]"
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {WEATHER_PRESETS[key].label}
                      </button>
                    );
                  })}
                </div>

                <div className="relative overflow-hidden rounded-[24px] bg-scentara-feature-dark p-5 text-white">
                  <div
                    aria-hidden="true"
                    className="animate-float-slow pointer-events-none absolute -top-12 -right-10 h-40 w-40 rounded-full bg-white/10"
                  />
                  <div className="relative flex items-center justify-between gap-4">
                    <div>
                      <div className="text-[12px] font-semibold text-[#DBF2F1]">
                        {weather.subtitle}
                      </div>
                      <div className="mt-1 text-[42px] leading-none font-extrabold">
                        {weather.temp}
                      </div>
                      <div className="mt-2 flex items-center gap-3 text-[12px] font-medium text-[#DBF2F1]">
                        <span className="inline-flex items-center gap-1">
                          <Droplets className="h-3.5 w-3.5" /> {weather.humidity}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Wind className="h-3.5 w-3.5" /> {weather.wind}
                        </span>
                      </div>
                    </div>
                    <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
                      <span className="animate-pulse-soft h-14 w-14 rounded-full bg-[#F7D77A]" />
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
                    <span
                      className="font-extrabold transition-colors duration-300"
                      style={{ color: weather.riskColor }}
                    >
                      {weather.riskLabel}
                    </span>
                  </div>
                  <div className="relative mt-2.5 h-2.5 w-full rounded-full bg-scentara-cloying-spectrum">
                    <span
                      className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] bg-white transition-all duration-500 ease-out"
                      style={{
                        left: `${weather.riskPct}%`,
                        borderColor: weather.riskColor,
                      }}
                    />
                  </div>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-[#287778]">Cocok:</span>
                      {weather.good.map((c) => (
                        <AromaChip key={c} category={c} />
                      ))}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-[#94483E]">Hindari:</span>
                      <AromaChip category={weather.avoid} />
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </RevealOnScroll>

          {/* MVP 2: Penyesuaian Konteks Ruangan */}
          <RevealOnScroll delayMs={100}>
            <article className="group flex h-full flex-col gap-6 rounded-[24px] border border-[#F5F5F5] bg-white p-6 shadow-scentara-card-hover hover:border-[#8AD6D1] md:p-7">
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#EBF5F6] text-[#287778] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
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
                  Ketuk pilihan ruangan di bawah untuk melihat bagaimana Scentara
                  menyeimbangkan <em>Sillage, Projection,</em> dan <em>Longevity</em>{" "}
                  antara ruang ber-AC tertutup dan area <em>outdoor</em>.
                </p>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  {ROOM_PRESETS.map((room) => {
                    const active = selectedRooms.includes(room.id);
                    return (
                      <button
                        key={room.id}
                        type="button"
                        onClick={() => toggleRoom(room.id)}
                        className={`relative rounded-[18px] p-3.5 text-left transition-all duration-200 hover:-translate-y-0.5 ${
                          active
                            ? "border-2 border-[#359FA0] bg-[#DBF2F1]"
                            : "border border-[#D3E8E7] bg-white hover:bg-[#F3FBFA]"
                        }`}
                      >
                        {active && (
                          <span className="absolute top-2.5 right-2.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#359FA0] text-white">
                            <Check className="h-3 w-3 stroke-[3]" />
                          </span>
                        )}
                        <div className="pr-5 text-[13px] font-bold text-[#133838]">
                          {room.name}
                        </div>
                        <div className="mt-0.5 text-[11px] text-[#4A6A69]">
                          {room.desc}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-2.5 rounded-[18px] border border-[#D3E8E7] bg-[#F3FBFA] p-4">
                  {splMeters.map((spl) => (
                    <div key={spl.label}>
                      <div className="flex justify-between text-[12px]">
                        <span className="font-semibold text-[#133838]">{spl.label}</span>
                        <span className="font-extrabold" style={{ color: spl.color }}>
                          {spl.val}
                        </span>
                      </div>
                      <div className="mt-1 h-2 w-full rounded-[4px] bg-[#DBF2F1]">
                        <div
                          className="h-2 rounded-[4px] transition-all duration-500 ease-out"
                          style={{ width: `${spl.pct}%`, backgroundColor: spl.color }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </RevealOnScroll>
        </div>

        {/* Features 3 & 4 Grid */}
        <div className="mt-7 grid gap-7 lg:grid-cols-2">
          {/* MVP 3: Integrasi Jadwal Harian & Agenda Mahasiswa */}
          <RevealOnScroll delayMs={40}>
            <article className="group flex h-full flex-col justify-between gap-5 rounded-[24px] border border-[#F5F5F5] bg-white p-6 shadow-scentara-card-hover hover:border-[#8AD6D1] md:p-7">
              <div className="space-y-5">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#F6DFCB] text-[#8A4F25] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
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
                    Pilih hari dan jadwal kegiatan di bawah untuk melihat bagaimana Scentara
                    menyelaraskan aroma serta menyarankan{" "}
                    <strong className="font-semibold text-[#133838]">transisi aroma</strong>{" "}
                    untuk acara malam.
                  </p>
                </div>

                {/* Mini Day Strip matching Figma 06_Agenda_Harian v2 */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="font-bold text-[#133838]">{activeDay.fullLabel}</span>
                    <span className="font-medium text-[#4A6A69]">
                      {activeDay.count} kegiatan terjadwal
                    </span>
                  </div>
                  <div className="grid grid-cols-5 gap-2">
                    {AGENDA_DAYS.map((d) => {
                      const isSelected = d.id === activeDayId;
                      return (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() => {
                            setActiveDayId(d.id);
                            setActiveAgendaId(d.defaultAgenda);
                          }}
                          className={`flex flex-col items-center justify-center rounded-[16px] py-2 transition-all duration-200 hover:-translate-y-0.5 ${
                            isSelected
                              ? "bg-scentara-feature-dark text-white shadow-scentara-sm"
                              : "border border-[#D3E8E7] bg-[#F3FBFA] text-[#133838] hover:bg-[#EBF5F6]"
                          }`}
                        >
                          <span
                            className={`text-[11px] font-semibold ${
                              isSelected ? "text-[#DBF2F1]" : "text-[#4A6A69]"
                            }`}
                          >
                            {d.day}
                          </span>
                          <span className="text-[16px] leading-tight font-extrabold">
                            {d.date}
                          </span>
                          <span
                            className={`mt-0.5 h-1.5 w-1.5 rounded-full ${
                              !d.hasDot
                                ? "bg-transparent"
                                : isSelected
                                  ? "bg-white"
                                  : "bg-[#359FA0]"
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-3">
                  {AGENDA_ITEMS.map((item) => {
                    const active = item.id === activeAgendaId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveAgendaId(item.id)}
                        className={`flex w-full items-center justify-between rounded-[20px] px-4 py-3 text-left transition-all duration-200 hover:-translate-y-0.5 ${
                          active
                            ? "border-2 border-[#359FA0] bg-[#DBF2F1]/45 shadow-scentara-card"
                            : "border border-[#D3E8E7]/70 bg-white shadow-scentara-sm hover:bg-[#F3FBFA]"
                        }`}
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
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-[18px] bg-scentara-banner-dark px-4 py-3.5 text-white">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-[11px] font-bold tracking-[0.06em] text-[#8AD6D1] uppercase">
                    Catatan Agenda: {activeAgenda.title}
                  </div>
                  <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold text-[#DBF2F1]">
                    {activeAgenda.start}–{activeAgenda.end} WIB
                  </span>
                </div>
                <div className="mt-1.5 text-[13px] font-semibold text-[#F3FBFA]">
                  {activeAgenda.note}
                </div>
              </div>
            </article>
          </RevealOnScroll>

          {/* MVP 4: Panduan Takaran & Titik Semprot */}
          <RevealOnScroll delayMs={100}>
            <article className="group flex h-full flex-col justify-between gap-4 rounded-[24px] border border-[#F5F5F5] bg-white p-6 shadow-scentara-card-hover hover:border-[#8AD6D1] md:p-7">
              <div className="space-y-4">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#F8E3E0] text-[#94483E] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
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
                    Pilih konsentrasi parfummu (<strong>EDT</strong>, <strong>EDP</strong>,{" "}
                    <strong>Extrait</strong>) dan ketuk titik semprot untuk menghindari{" "}
                    <em>overspraying</em> serta menghemat pemakaian hingga 30–40%.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex gap-1">
                    {(["EDT", "EDP", "Extrait"] as const).map((conc) => (
                      <button
                        key={conc}
                        type="button"
                        onClick={() => setConcentration(conc)}
                        className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
                          concentration === conc
                            ? "bg-scentara-cta text-white shadow-scentara-sm"
                            : "border border-[#D3E8E7] bg-[#F3FBFA] text-[#4A6A69] hover:bg-[#EBF5F6]"
                        }`}
                      >
                        {conc}
                      </button>
                    ))}
                  </div>

                  <div className="inline-flex rounded-full border border-[#D3E8E7] bg-[#F3FBFA] p-0.5">
                    {(["kulit", "pakaian"] as const).map((modeKey) => {
                      const active = sprayMode === modeKey;
                      return (
                        <button
                          key={modeKey}
                          type="button"
                          onClick={() => setSprayMode(modeKey)}
                          className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition-all ${
                            active
                              ? "bg-[#133838] text-white"
                              : "text-[#4A6A69] hover:text-[#133838]"
                          }`}
                        >
                          {SPRAY_MODE_META[modeKey].label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-[20px] border border-[#D3E8E7]/70 bg-[#F3FBFA] p-3.5">
                  <div className="flex h-14 w-20 shrink-0 items-center justify-center rounded-[14px] bg-scentara-feature-dark text-[22px] font-extrabold text-white transition-all duration-300">
                    {concInfo.sprays}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span className="text-[14px] font-bold text-[#133838]">
                        {concInfo.title}
                      </span>
                      <span className="rounded-full bg-[#DBF2F1] px-2 py-0.5 text-[10px] font-bold text-[#287778]">
                        {SPRAY_MODE_META[sprayMode].distance}
                      </span>
                    </div>
                    <div className="mt-0.5 text-[12px] text-[#4A6A69]">
                      {concInfo.subtitle}
                    </div>
                  </div>
                </div>

                <div className="grid items-center gap-4 rounded-[20px] border border-[#D3E8E7]/70 bg-white p-4 sm:grid-cols-12">
                  {/* Interactive Body Illustration with Hover Chat Bubble & Pulsing Hotspots */}
                  <div className="flex flex-col items-center sm:col-span-5">
                    <div
                      onMouseEnter={() => setIsCharHovered(true)}
                      onMouseLeave={() => {
                        setIsCharHovered(false);
                        setHoveredSprayPoint(null);
                      }}
                      onClick={() => setIsCharPinned((prev) => !prev)}
                      className="group/char relative mx-auto aspect-[220/249] w-[164px] cursor-pointer select-none"
                    >
                      {/* Speech / Chat Bubble when hovering or interacting with the character */}
                      <div
                        role="status"
                        aria-live="polite"
                        className={`pointer-events-none absolute bottom-[calc(100%+10px)] left-1/2 z-30 w-[228px] -translate-x-1/2 rounded-[16px] border border-[#8AD6D1] bg-white px-3.5 py-2.5 text-left shadow-scentara-md transition-all duration-200 ${
                          showCharSpeech
                            ? "translate-y-0 scale-100 opacity-100"
                            : "translate-y-2 scale-95 opacity-0"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold tracking-[0.06em] text-[#287778] uppercase">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#359FA0]" />
                            Scentara Buddy
                          </span>
                          <span className="rounded-full bg-[#DBF2F1] px-2 py-0.5 text-[10px] font-bold text-[#287778]">
                            {concentration} · {concInfo.sprays}
                          </span>
                        </div>
                        <p className="mt-1.5 text-[11.5px] leading-[1.45] font-medium text-[#133838]">
                          &ldquo;{previewPointObj.quote}&rdquo;
                        </p>
                        <span
                          aria-hidden="true"
                          className="absolute -bottom-2 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rotate-45 border-r border-b border-[#8AD6D1] bg-white"
                        />
                      </div>

                      <img
                        src="/images/body-spray-guide.svg"
                        alt="Ilustrasi Titik Semprot Parfum Scentara"
                        className="h-full w-full object-contain transition-transform duration-300 group-hover/char:scale-[1.04]"
                      />

                      {/* Interactive Hotspots 1-5 on the Character */}
                      {sprayPoints.map((p) => {
                        const isActive =
                          p.num === activeSprayPoint || p.num === hoveredSprayPoint;
                        return (
                          <button
                            key={p.num}
                            type="button"
                            aria-label={`Pilih titik semprot ${p.num}: ${p.spot}`}
                            onMouseEnter={() => {
                              setHoveredSprayPoint(p.num);
                              setIsCharHovered(true);
                            }}
                            onMouseLeave={() => setHoveredSprayPoint(null)}
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveSprayPoint(p.num);
                            }}
                            style={{ left: `${p.x}%`, top: `${p.y}%` }}
                            className={`absolute z-10 flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white text-[10px] font-extrabold text-white shadow-scentara-sm transition-all duration-200 ${
                              isActive
                                ? "scale-125 bg-[#C4574A] ring-4 ring-[#F8E3E0]"
                                : "bg-[#E07A6B]/95 hover:scale-115 hover:bg-[#C4574A]"
                            }`}
                          >
                            {isActive && (
                              <span
                                aria-hidden="true"
                                className="animate-ring-ping pointer-events-none absolute inset-0 rounded-full bg-[#E07A6B]"
                              />
                            )}
                            <span className="relative z-10">{p.num}</span>
                          </button>
                        );
                      })}
                    </div>

                    <span className="mt-1 text-center text-[10.5px] font-medium text-[#4A6A69]">
                      Hover karakter &amp; ketuk titik 1–5
                    </span>
                  </div>

                  <div className="space-y-1.5 sm:col-span-7">
                    {sprayPoints.map((p) => {
                      const active = p.num === activeSprayPoint;
                      return (
                        <button
                          key={p.num}
                          type="button"
                          onMouseEnter={() => setHoveredSprayPoint(p.num)}
                          onMouseLeave={() => setHoveredSprayPoint(null)}
                          onClick={() => setActiveSprayPoint(p.num)}
                          className={`flex w-full items-center justify-between rounded-[12px] px-2.5 py-1.5 text-left text-[12px] transition-all ${
                            active
                              ? "bg-[#F8E3E0]/75 ring-1 ring-[#E07A6B]"
                              : "hover:bg-[#F3FBFA]"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span
                              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white transition-transform ${
                                active ? "scale-110 bg-[#C4574A]" : "bg-[#E07A6B]"
                              }`}
                            >
                              {p.num}
                            </span>
                            <span className="font-bold text-[#133838]">{p.spot}</span>
                          </div>
                          <span className="shrink-0 font-semibold text-[#C4574A]">
                            {p.qty}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-[20px] bg-[#FBF0C8] p-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-[#E3A93A] text-white">
                  <Lightbulb className="h-4 w-4" />
                </span>
                <div className="text-[12px] leading-[1.5] text-[#5B4608]">
                  <span className="font-bold text-[#7A5B0A]">
                    Titik #{activePointObj.num} ({activePointObj.spot}):
                  </span>{" "}
                  {activePointObj.detail}
                  <div className="mt-0.5 text-[11px] font-medium text-[#7A5B0A]/90">
                    {SPRAY_MODE_META[sprayMode].summary}
                  </div>
                </div>
              </div>
            </article>
          </RevealOnScroll>
        </div>

        {/* MVP 5: Ensiklopedia Notes, Piramida Aroma, Brand Lokal & Narasi */}
        <RevealOnScroll delayMs={60}>
          <article
            id="ensiklopedia"
            className="mt-7 rounded-[28px] border border-[#F5F5F5] bg-white p-6 shadow-scentara-card-hover hover:border-[#8AD6D1] md:p-8 lg:p-10"
          >
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
              {/* Left: Feature Explanation + Interactive Aroma Pyramid */}
              <div className="space-y-5 lg:col-span-6">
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
                    basis data merek lokal Indonesia (HMNS, Kahf, Alchemist, SAFF &amp;
                    Co.)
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
                          className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase transition-all ${
                            activeTier === tier
                              ? "bg-scentara-cta text-white shadow-scentara-sm"
                              : "border border-[#D3E8E7] bg-white text-[#4A6A69] hover:bg-[#EBF5F6]"
                          }`}
                        >
                          {tier}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 grid items-center gap-5 sm:grid-cols-12">
                    <div className="flex flex-col items-center gap-1.5 sm:col-span-5">
                      <button
                        type="button"
                        onClick={() => setActiveTier("top")}
                        className={`flex h-10 w-20 items-center justify-center rounded-t-[16px] rounded-b-[6px] text-[11px] font-extrabold transition-all duration-300 ${
                          activeTier === "top"
                            ? "scale-105 bg-[#359FA0] text-white shadow-scentara-base"
                            : "bg-[#DBF2F1] text-[#287778] hover:scale-102 hover:bg-[#C0E1E2]"
                        }`}
                      >
                        TOP
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTier("middle")}
                        className={`flex h-11 w-32 items-center justify-center rounded-[8px] text-[11px] font-extrabold transition-all duration-300 ${
                          activeTier === "middle"
                            ? "scale-105 bg-[#E07A6B] text-white shadow-scentara-base"
                            : "bg-[#F8E3E0] text-[#94483E] hover:scale-102"
                        }`}
                      >
                        MIDDLE
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTier("base")}
                        className={`flex h-11 w-44 items-center justify-center rounded-[8px] rounded-b-[14px] text-[11px] font-extrabold transition-all duration-300 ${
                          activeTier === "base"
                            ? "scale-105 bg-[#8A4F25] text-white shadow-scentara-base"
                            : "bg-[#EEE3D5] text-[#6B4A2B] hover:scale-102"
                        }`}
                      >
                        BASE
                      </button>
                    </div>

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
                              className="flex w-full items-center justify-between rounded-[19px] bg-white px-2.5 py-1.5 text-left shadow-scentara-sm transition-all duration-200 hover:translate-x-1 hover:shadow-scentara-pill"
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

                {/* Clickable Fragrance Notes Pills */}
                <div>
                  <div className="text-[13px] font-bold text-[#133838]">
                    Ketuk Notes untuk Penjelasan Narasi &amp; Parfum Serupa:
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {NOTE_DETAILS.map((note) => (
                      <button
                        key={note.id}
                        type="button"
                        onClick={() => setSelectedNote(note)}
                        className="inline-flex items-center gap-2 rounded-full bg-white py-[5px] pr-3.5 pl-[6px] text-[13px] font-bold text-[#133838] shadow-scentara-pill transition-all duration-200 hover:-translate-y-1 hover:shadow-scentara-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#359FA0]"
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

              {/* Right: Filterable Katalog Lokal & Koleksi Pribadi Preview */}
              <div className="space-y-3.5 lg:col-span-6">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[15px] font-bold text-[#133838]">
                      Katalog Lokal &amp; Rak Koleksi Pribadi
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#DBF2F1] px-3 py-1 text-[11px] font-bold text-[#287778]">
                      <Sparkles className="h-3 w-3" /> Lokal + Global
                    </span>
                  </div>

                  {/* Interactive Filter Chips matching 05_Ensiklopedia_Parfum v2 */}
                  <div className="flex flex-wrap gap-2">
                    {FILTER_OPTIONS.map((filter) => {
                      const active = catalogFilter === filter;
                      return (
                        <button
                          key={filter}
                          type="button"
                          onClick={() => setCatalogFilter(filter)}
                          className={`rounded-full px-3.5 py-1.5 text-[12px] transition-all duration-200 ${
                            active
                              ? "bg-scentara-cta font-bold text-white shadow-scentara-sm"
                              : "border-2 border-[#359FA0] bg-white font-semibold text-[#359FA0] hover:bg-[#EBF5F6]"
                          }`}
                        >
                          {filter}
                        </button>
                      );
                    })}
                  </div>

                  <div className="space-y-3">
                    {filteredCatalog.map((perfume) => (
                      <div
                        key={perfume.name}
                        className="group rounded-[20px] border border-[#D3E8E7]/70 bg-[#F3FBFA]/70 p-3.5 shadow-scentara-card-hover hover:border-[#8AD6D1] hover:bg-white"
                      >
                        <div className="flex items-start gap-3.5">
                          <div
                            className="flex h-[70px] w-[70px] shrink-0 items-center justify-center rounded-[16px] p-2 transition-transform duration-300 group-hover:scale-105"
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
                                <h4 className="text-[16px] font-extrabold text-[#133838]">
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

                            <p className="mt-1.5 text-[12px] leading-[1.45] text-[#4A6A69]">
                              <span className="font-bold text-[#184848]">Narasi:</span>{" "}
                              {perfume.narrative}
                            </p>

                            <div className="mt-2 flex items-center gap-3">
                              <span className="shrink-0 text-[11px] font-medium text-[#4A6A69]">
                                {perfume.volume}
                              </span>
                              <div className="h-1.5 flex-1 rounded-[3px] bg-[#DBF2F1]">
                                <div
                                  className="h-1.5 rounded-[3px] transition-all duration-500"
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

                {/* Compact Collection Format & Local Brand Summary Bar right below the cards */}
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-[16px] border border-[#D3E8E7] bg-[#F3FBFA] px-4 py-2.5 text-[11.5px]">
                  <div>
                    <span className="font-bold text-[#133838]">
                      Brand Lokal &amp; Decant:
                    </span>{" "}
                    <span className="text-[#4A6A69]">
                      HMNS, Kahf, Alchemist, SAFF &amp; Co. (2–100 mL)
                    </span>
                  </div>
                  <span className="rounded-full bg-[#DBF2F1] px-2.5 py-0.5 text-[11px] font-bold text-[#287778]">
                    {filteredCatalog.length} contoh tampil
                  </span>
                </div>
              </div>
            </div>
          </article>
        </RevealOnScroll>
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
            className="animate-modal-pop relative w-full max-w-[380px] rounded-[24px] bg-white p-6 shadow-scentara-card-hover"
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
                    className="mx-auto flex h-16 w-16 items-center justify-center rounded-[20px] text-[11px] font-extrabold text-[#133838] transition-transform duration-200 hover:scale-105"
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

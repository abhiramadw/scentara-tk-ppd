export type AromaCategory = "Floral" | "Fresh" | "Woody" | "Warm" | "Citrus" | "Sweet";

export interface AromaChipStyle {
  bg: string;
  fg: string;
}

export const AROMA_CHIP_STYLES: Record<AromaCategory, AromaChipStyle> = {
  Floral: { bg: "#F8E3E0", fg: "#94483E" },
  Fresh: { bg: "#DBF2F1", fg: "#287778" },
  Woody: { bg: "#EEE3D5", fg: "#6B4A2B" },
  Warm: { bg: "#F6DFCB", fg: "#8A4F25" },
  Citrus: { bg: "#FBF0C8", fg: "#7A5B0A" },
  Sweet: { bg: "#E8E2F1", fg: "#5B4B7A" },
};

export interface NoteDetail {
  id: string;
  name: string;
  family: string;
  icon: string;
  tileBg: string;
  description: string;
  similarPerfumes: { name: string; brand: string; tileBg: string }[];
}

export const NOTE_DETAILS: NoteDetail[] = [
  {
    id: "bergamot",
    name: "Bergamot",
    family: "Citrus Notes",
    icon: "/images/note-bergamot.svg",
    tileBg: "#FBF0C8",
    description:
      "Segar dan cerah dengan sedikit rasa pahit, seperti kulit jeruk yang baru dikupas di pagi hari.",
    similarPerfumes: [
      { name: "Citrus Bloom", brand: "Scentara Pick", tileBg: "#FBF0C8" },
      { name: "Orgsm", brand: "HMNS", tileBg: "#DBF2F1" },
      { name: "Aqua Veil", brand: "Alchemist", tileBg: "#EBF5F6" },
      { name: "Green Tea Mist", brand: "SAFF & Co.", tileBg: "#DDF3E2" },
    ],
  },
  {
    id: "pear",
    name: "Pear",
    family: "Fruity Notes",
    icon: "/images/note-pear.svg",
    tileBg: "#E7F3C9",
    description:
      "Manis lembut dan berair, seperti gigitan pertama buah pir yang renyah dan bersih.",
    similarPerfumes: [
      { name: "Luna Bloom", brand: "Alchemist", tileBg: "#F8E3E0" },
      { name: "Rose Petal", brand: "SAFF & Co.", tileBg: "#FCE1EA" },
      { name: "Green Tea Mist", brand: "Kahf", tileBg: "#DDF3E2" },
      { name: "Aqua Veil", brand: "HMNS", tileBg: "#DBF2F1" },
    ],
  },
  {
    id: "green",
    name: "Green",
    family: "Green Notes",
    icon: "/images/note-green.svg",
    tileBg: "#DDF3E2",
    description:
      "Aroma daun dan rumput yang baru dipotong, memberi kesan sejuk, ringan, dan alami.",
    similarPerfumes: [
      { name: "Green Tea Mist", brand: "SAFF & Co.", tileBg: "#DDF3E2" },
      { name: "Invigorating", brand: "Kahf", tileBg: "#DBF2F1" },
      { name: "Citrus Bloom", brand: "HMNS", tileBg: "#FBF0C8" },
      { name: "Oak Whisper", brand: "Alchemist", tileBg: "#EEE3D5" },
    ],
  },
  {
    id: "peony",
    name: "Peony",
    family: "Floral Notes",
    icon: "/images/note-peony.svg",
    tileBg: "#F8E3E0",
    description:
      "Bunga lembut yang segar dan sedikit manis, seperti taman kampus setelah hujan turun.",
    similarPerfumes: [
      { name: "Luna Bloom", brand: "Alchemist", tileBg: "#F8E3E0" },
      { name: "Coco Chanel", brand: "Chanel", tileBg: "#F8E3E0" },
      { name: "Rose Petal", brand: "SAFF & Co.", tileBg: "#FCE1EA" },
      { name: "Velvet Musk", brand: "HMNS", tileBg: "#E8E2F1" },
    ],
  },
  {
    id: "jasmine",
    name: "Jasmine",
    family: "Floral Notes",
    icon: "/images/note-jasmine.svg",
    tileBg: "#FFF3D6",
    description:
      "Floral putih yang hangat dan elegan, dengan wangi manis lembut yang menenangkan.",
    similarPerfumes: [
      { name: "Coco Chanel", brand: "Chanel", tileBg: "#F8E3E0" },
      { name: "Pink Lava", brand: "Alchemist", tileBg: "#FCE1EA" },
      { name: "Velvet Musk", brand: "HMNS", tileBg: "#E8E2F1" },
      { name: "Oak Whisper", brand: "Kahf", tileBg: "#EEE3D5" },
    ],
  },
  {
    id: "musk",
    name: "Musk",
    family: "Musky Notes",
    icon: "/images/note-musk.svg",
    tileBg: "#E8E2F1",
    description:
      "Hangat, bersih, dan lembut seperti kulit habis mandi, memberi jejak aroma yang tahan lama.",
    similarPerfumes: [
      { name: "Velvet Musk", brand: "HMNS", tileBg: "#E8E2F1" },
      { name: "Oak Whisper", brand: "Alchemist", tileBg: "#EEE3D5" },
      { name: "Coco Chanel", brand: "Chanel", tileBg: "#F8E3E0" },
      { name: "True Brotherhood", brand: "Kahf", tileBg: "#DBF2F1" },
    ],
  },
];

export const PAIN_POINTS = [
  {
    id: "cloying",
    tag: "Cuaca & Ruangan",
    title: "Aroma Menyengat (Cloying) di Kelas Ber-AC",
    description:
      "Parfum manis atau pekat yang dipakai saat cuaca terik Depok/Jakarta berubah terlalu menyengat ketika masuk ke ruang kelas ber-AC tertutup atau transportasi publik.",
    impact: "Risiko mengganggu teman sekelas & rasa tidak percaya diri.",
    solutionTitle: "Aroma Tetap Segar & Aman dari KRL hingga Kelas Ber-AC",
    solutionDescription:
      "Scentara membaca suhu serta kelembapan Depok/Jakarta setiap pagi dan memberi peringatan cloying sebelum aroma bentrok di ruangan ber-AC tertutup.",
    solutionImpact: "0% risiko menyengat & lebih percaya diri di kelas.",
    accentBg: "#F8E3E0",
    accentFg: "#94483E",
  },
  {
    id: "overspraying",
    tag: "Literasi & Takaran",
    title: "Minim Literasi Notes & Kebiasaan Overspraying",
    description:
      "Istilah teknis seperti bergamot atau vetiver sulit dibayangkan, sementara ketidaktahuan dosis EDT, EDP, maupun Extrait membuat pemakaian boros dan cepat habis.",
    impact: "Pemakaian boros hingga 30–40% akibat asal semprot.",
    solutionTitle: "Takaran Presisi EDT, EDP & Extrait di Titik Nadi",
    solutionDescription:
      "Istilah teknis diubah menjadi narasi suasana sehari-hari, disertai batas jumlah semprotan aman dan peta titik semprot sesuai konsentrasi parfum.",
    solutionImpact: "Hemat cairan parfum hingga 30–40% tanpa tebak-tebakan.",
    accentBg: "#FBF0C8",
    accentFg: "#7A5B0A",
  },
  {
    id: "fatigue",
    tag: "Decision Fatigue",
    title: "Kelelahan Memilih & Koleksi Tidak Terpakai",
    description:
      "Menatap beberapa botol penuh dan decant setiap pagi membuat bingung menyesuaikan aroma dengan jadwal kuliah, presentasi, hingga acara malam—berujung memakai parfum yang sama terus.",
    impact: "Habis 5–10 menit setiap pagi & koleksi terbengkalai.",
    solutionTitle: "1 Rekomendasi Pasti dalam < 1 Menit Setiap Pagi",
    solutionDescription:
      "Agenda kuliah, presentasi, dan kegiatan malam otomatis dipasangkan dengan rak Full Bottle maupun Decant milikmu agar semua botol terpakai merata.",
    solutionImpact: "Keputusan < 1 menit & rotasi koleksi lebih seimbang.",
    accentBg: "#DBF2F1",
    accentFg: "#287778",
  },
];

export interface WeatherOption {
  id: "cerah" | "terik" | "hujan";
  label: string;
  temp: string;
  condition: string;
  humidity: string;
  rain: string;
  wind: string;
  uv: string;
  cloyingRiskLabel: string;
  cloyingPositionPct: number;
}

export interface RoomOption {
  id: "ac" | "outdoor" | "transit";
  label: string;
  subtitle: string;
}

export interface AgendaOption {
  id: "kuliah" | "presentasi" | "transisi";
  label: string;
  timeRange: string;
  location: string;
}

export const WEATHER_OPTIONS: WeatherOption[] = [
  {
    id: "cerah",
    label: "Cerah Berawan",
    temp: "28°C",
    condition: "Cerah Berawan",
    humidity: "70%",
    rain: "10%",
    wind: "8 km/j",
    uv: "6",
    cloyingRiskLabel: "Sedang",
    cloyingPositionPct: 54,
  },
  {
    id: "terik",
    label: "Panas Terik",
    temp: "33°C",
    condition: "Panas Terik",
    humidity: "78%",
    rain: "5%",
    wind: "6 km/j",
    uv: "9",
    cloyingRiskLabel: "Tinggi",
    cloyingPositionPct: 82,
  },
  {
    id: "hujan",
    label: "Mendung / Hujan",
    temp: "24°C",
    condition: "Hujan Ringan",
    humidity: "86%",
    rain: "75%",
    wind: "14 km/j",
    uv: "2",
    cloyingRiskLabel: "Rendah",
    cloyingPositionPct: 24,
  },
];

export const ROOM_OPTIONS: RoomOption[] = [
  { id: "ac", label: "Kelas ber-AC", subtitle: "Ruang tertutup, dingin" },
  { id: "outdoor", label: "Outdoor kampus", subtitle: "Panas, angin, jalan kaki" },
  { id: "transit", label: "Transit KRL / Bikun", subtitle: "Mobilitas indoor & outdoor" },
];

export const AGENDA_OPTIONS: AgendaOption[] = [
  { id: "kuliah", label: "Kuliah Reguler", timeRange: "08.00 – 14.00", location: "Gedung A3.02, Depok" },
  { id: "presentasi", label: "Presentasi Formal", timeRange: "13.00 – 15.00", location: "Gedung B Lt. 2" },
  { id: "transisi", label: "Kuliah + Acara Malam", timeRange: "08.00 – 20.00", location: "Kampus → Ruang UKM" },
];

export interface SimulationResult {
  perfumeName: string;
  brand: string;
  concentration: "Eau de Toilette" | "Eau de Parfum" | "Extrait de Parfum";
  ownership: string;
  chips: AromaCategory[];
  thumb: string;
  thumbBg: string;
  narrative: string;
  reason: string;
  sprays: string;
  duration: string;
  placementPoints: { spot: string; count: string }[];
  sillage: { label: string; pct: number; color: string };
  projection: { label: string; pct: number; color: string };
  longevity: { label: string; pct: number; color: string };
  notes: { top: string[]; middle: string[]; base: string[] };
  tip: string;
  transitionNote?: string;
}

export function computeSimulation(
  weatherId: WeatherOption["id"],
  roomId: RoomOption["id"],
  agendaId: AgendaOption["id"]
): SimulationResult {
  // Rule-based contextual recommendation tailored to Scentara PRD logic
  if (agendaId === "transisi") {
    return {
      perfumeName: "Luna Bloom → Oak Whisper",
      brand: "Alchemist (Koleksi Pribadi)",
      concentration: "Eau de Parfum",
      ownership: "Full Bottle 50 mL + Decant 5 mL",
      chips: ["Floral", "Fresh", "Woody"],
      thumb: "/images/thumb-luna-bloom.svg",
      thumbBg: "#F8E3E0",
      narrative:
        "Pagi dimulai dengan kesegaran pir & peony seperti taman setelah hujan, lalu beralih ke kayu cendana hangat yang tenang untuk acara malam.",
      reason:
        "Agenda kontras pagi–malam membutuhkan strategi transisi: aroma segar yang sopan di kelas ber-AC saat pagi, dan touch-up decant hangat di malam hari.",
      sprays: "3× pagi + 2× malam",
      duration: "10–12 jam total (2 fase)",
      placementPoints: [
        { spot: "Belakang telinga", count: "1 semprot" },
        { spot: "Leher / kerah baju", count: "1 semprot" },
        { spot: "Pergelangan tangan", count: "1 semprot" },
      ],
      sillage: { label: "Rendah–Sedang", pct: 42, color: "#359FA0" },
      projection: { label: "Sedang", pct: 55, color: "#E3A93A" },
      longevity: { label: "Tinggi", pct: 88, color: "#287778" },
      notes: {
        top: ["Bergamot", "Pear"],
        middle: ["Peony", "Jasmine"],
        base: ["Musk", "Sandalwood"],
      },
      tip: "Bawa decant 5 mL Oak Whisper di tas. Semprot ulang 1–2× di leher atau bahu pakaian sebelum acara malam dimulai.",
      transitionNote: "Pagi–Sore: Luna Bloom · Malam (19.00+): Oak Whisper",
    };
  }

  if (weatherId === "terik" || roomId === "outdoor") {
    return {
      perfumeName: "Citrus Bloom",
      brand: "HMNS · Alpha Series",
      concentration: "Eau de Toilette",
      ownership: "Full Bottle · 100 mL",
      chips: ["Citrus", "Fresh"],
      thumb: "/images/thumb-citrus-bloom.svg",
      thumbBg: "#FBF0C8",
      narrative:
        "Wangi segar seperti kulit jeruk yang baru dikupas di pagi hari dan angin sejuk setelah mandi—ringan tanpa terasa menusuk di tengah terik.",
      reason:
        "Suhu tinggi dan aktivitas outdoor memicu penguapan cepat sekaligus risiko cloying pada aroma manis. Citrus & green notes menjaga kesegaran tetap bersih.",
      sprays: "4–5×",
      duration: "4–6 jam (outdoor aktif)",
      placementPoints: [
        { spot: "Belakang telinga", count: "1 semprot" },
        { spot: "Area pakaian / jaket", count: "2 semprot" },
        { spot: "Pergelangan tangan", count: "1 semprot" },
      ],
      sillage: { label: "Sedang", pct: 56, color: "#359FA0" },
      projection: { label: "Sedang", pct: 52, color: "#E3A93A" },
      longevity: { label: "Sedang", pct: 64, color: "#287778" },
      notes: {
        top: ["Bergamot", "Lemon", "Green"],
        middle: ["Green Tea", "Neroli"],
        base: ["White Musk"],
      },
      tip: "Fokuskan 2 semprot di area pakaian/kerah luar agar aroma tidak cepat menguap terkena keringat saat jalan kaki atau naik motor.",
    };
  }

  if (agendaId === "presentasi" || (weatherId === "hujan" && roomId === "ac")) {
    return {
      perfumeName: "Oak Whisper",
      brand: "Kahf / Alchemist Woody",
      concentration: "Extrait de Parfum",
      ownership: "Decant · 10 mL",
      chips: ["Woody", "Warm"],
      thumb: "/images/thumb-oak-whisper.svg",
      thumbBg: "#EEE3D5",
      narrative:
        "Seperti aroma buku di perpustakaan kampus yang tenang dan kayu cendana hangat—rapi, berwibawa, dan menenangkan ruangan.",
      reason:
        "Udara sejuk atau ruang presentasi ber-AC cocok dengan profil woody yang rapi dan konsentrat tinggi sehingga cukup 2–3 semprot tanpa mengganggu audiens.",
      sprays: "2–3×",
      duration: "8–10 jam",
      placementPoints: [
        { spot: "Belakang telinga", count: "1 semprot" },
        { spot: "Dada / kemeja dalam", count: "1 semprot" },
        { spot: "Pergelangan tangan", count: "1 semprot" },
      ],
      sillage: { label: "Rendah (Sopan)", pct: 32, color: "#359FA0" },
      projection: { label: "Sedang", pct: 48, color: "#E3A93A" },
      longevity: { label: "Sangat Tinggi", pct: 92, color: "#287778" },
      notes: {
        top: ["Cardamom", "Bergamot"],
        middle: ["Cedarwood", "Jasmine"],
        base: ["Sandalwood", "Musk"],
      },
      tip: "Karena konsentrasi Extrait cukup pekat, cukup semprot 2–3× dari jarak 15–20 cm dan jangan digosok agar top notes tidak rusak.",
    };
  }

  // Default balanced campus pick: Luna Bloom / Coco Chanel style
  return {
    perfumeName: "Luna Bloom",
    brand: "SAFF & Co. / Alchemist",
    concentration: "Eau de Parfum",
    ownership: "Full Bottle · 50 mL",
    chips: ["Floral", "Fresh"],
    thumb: "/images/thumb-luna-bloom.svg",
    thumbBg: "#F8E3E0",
    narrative:
      "Perpaduan floral lembut dengan wangi fresh seperti taman kampus yang sejuk di pagi hari—bersih, rapi, dan ramah di ruang kelas tertutup.",
    reason:
      "Cerah berawan 28°C dengan aktivitas di ruang kelas ber-AC atau transit butuh aroma fresh-floral berdaya pancar terkendali agar awet tanpa cloying.",
    sprays: "3–4×",
    duration: "6–8 jam",
    placementPoints: [
      { spot: "Belakang telinga", count: "1 semprot" },
      { spot: "Leher", count: "1 semprot" },
      { spot: "Dada / area hijab", count: "1 semprot" },
      { spot: "Pergelangan tangan", count: "1 semprot" },
    ],
    sillage: { label: "Rendah", pct: 35, color: "#359FA0" },
    projection: { label: "Sedang", pct: 50, color: "#E3A93A" },
    longevity: { label: "Tinggi", pct: 84, color: "#287778" },
    notes: {
      top: ["Bergamot", "Pear", "Green"],
      middle: ["Peony", "Jasmine"],
      base: ["Musk"],
    },
    tip: "Semprot dari jarak 15–20 cm setelah mandi saat kulit masih lembap; untuk pengguna berhijab atau kulit sensitif, arahkan 1 semprot ke area pakaian/bahu.",
  };
}

export const ENCYCLOPEDIA_SAMPLES = [
  {
    name: "Luna Bloom",
    brand: "Alchemist · Lokal",
    concentration: "Eau de Parfum",
    chips: ["Floral", "Fresh"] as AromaCategory[],
    thumb: "/images/thumb-luna-bloom.svg",
    thumbBg: "#F8E3E0",
    notes: "Pear, Peony, White Musk",
    narrative: "Segar dan lembut seperti taman kampus setelah hujan pagi.",
    volume: "Full Bottle · 50 mL",
    levelPct: 80,
    levelColor: "#359FA0",
  },
  {
    name: "Citrus Bloom",
    brand: "HMNS · Lokal",
    concentration: "Eau de Toilette",
    chips: ["Citrus", "Fresh"] as AromaCategory[],
    thumb: "/images/thumb-citrus-bloom.svg",
    thumbBg: "#FBF0C8",
    notes: "Bergamot, Lemon, Green Tea",
    narrative: "Cerah seperti kulit jeruk segar, aman di cuaca terik Depok.",
    volume: "Full Bottle · 100 mL",
    levelPct: 92,
    levelColor: "#359FA0",
  },
  {
    name: "Oak Whisper",
    brand: "Kahf / SAFF & Co. · Lokal",
    concentration: "Extrait de Parfum",
    chips: ["Woody", "Warm"] as AromaCategory[],
    thumb: "/images/thumb-oak-whisper.svg",
    thumbBg: "#EEE3D5",
    notes: "Sandalwood, Cedar, Musk",
    narrative: "Wangi buku di perpustakaan yang tenang dan berwibawa.",
    volume: "Decant · 5 mL",
    levelPct: 32,
    levelColor: "#E07A6B",
  },
  {
    name: "Velvet Musk",
    brand: "HMNS · Lokal",
    concentration: "Eau de Parfum",
    chips: ["Floral", "Woody"] as AromaCategory[],
    thumb: "/images/thumb-luna-bloom.svg",
    thumbBg: "#E8E2F1",
    notes: "Peony, Jasmine, White Musk",
    narrative: "Lembut & bersih seperti pakaian hangat, aman hingga sore hari.",
    volume: "Decant · 10 mL",
    levelPct: 68,
    levelColor: "#359FA0",
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  tag: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "diff",
    tag: "Konsep Produk",
    question: "Apa bedanya Scentara dengan Fragrantica atau Parfumo?",
    answer:
      "Platform seperti Fragrantica berfokus pada katalog statis berbasis empat musim (Spring/Summer/Fall/Winter). Scentara dirancang khusus untuk iklim tropis Indonesia dengan memadukan cuaca lokal real-time Depok/Jakarta, konteks ruangan (kelas ber-AC vs outdoor), dan agenda kuliah harian untuk memberi satu rekomendasi pasti setiap pagi.",
  },
  {
    id: "local-decant",
    tag: "Koleksi & Lokal",
    question: "Apakah Scentara mendukung parfum merek lokal dan ukuran decant?",
    answer:
      "Ya! Basis data Scentara memuat merek lokal populer seperti HMNS, Kahf, Alchemist, dan SAFF & Co. di samping merek global. Kamu bisa mencatat koleksi Full Bottle maupun Decant (2 mL, 5 mL, 10 mL, 15 mL) lengkap dengan perkiraan sisa cairan.",
  },
  {
    id: "cloying",
    tag: "Cuaca & Ruangan",
    question: "Bagaimana Scentara mencegah aroma menyengat (cloying) di kelas ber-AC?",
    answer:
      "Saat memilih rekomendasi, Scentara menghitung suhu serta kelembapan lokal dan memetakannya dengan profil Sillage, Projection, dan Longevity (SPL) parfum. Aroma manis/pekat dihindari saat siang terik agar tetap nyaman di ruang kelas tertutup maupun transportasi umum.",
  },
  {
    id: "dosage",
    tag: "Takaran Semprot",
    question: "Bagaimana cara kerja Panduan Takaran & Titik Semprot?",
    answer:
      "Scentara menyesuaikan jumlah semprotan berdasarkan konsentrasi parfum (EDT, EDP, atau Extrait), durasi aktivitas, dan kepadatan ruangan. Panduan juga menampilkan titik semprot prioritas di tubuh (belakang telinga, leher, pergelangan tangan) maupun area pakaian/hijab agar wangi awet tanpa overspraying.",
  },
  {
    id: "pricing",
    tag: "Free & Pro",
    question: "Apakah Scentara gratis digunakan?",
    answer:
      "Lima fitur inti MVP—rekomendasi cuaca lokal, konteks ruangan, agenda harian, panduan takaran & titik semprot, serta ensiklopedia notes & koleksi pribadi—disiapkan dalam paket Scentara Free. Paket Scentara Pro (rencana Rp100.000/tahun) ditujukan untuk fitur lanjutan seperti rotasi koleksi otomatis 7 hari dan riwayat lengkap.",
  },
];

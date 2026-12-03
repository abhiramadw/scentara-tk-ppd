# Scentara Web Landing Page — Design System & Content Architecture

Dokumen ini mengadaptasi seluruh *design tokens*, gaya visual, dan materi fitur dari file Figma **Scentara (Copy)** (`fileKey: nKKQA8zZqMplXUtsjVziVS`) agar siap digunakan untuk membangun **website landing page Scentara** yang responsif (desktop, tablet, dan mobile).

> **Prinsip Adaptasi Web:** Seluruh identitas visual—palet warna *Foundation* & semantik, keluarga font `Plus Jakarta Sans`, skala radius membulat (*pill & soft-card*), elevasi bayangan teal-tinted, gaya badge aroma, serta karakter maskot—dipertahankan persis dari Figma, sementara layout, tipografi *display*, navigasi, dan hierarki layar aplikasi mobile (`390px`) diterjemahkan menjadi struktur *landing page* web.

---

## 1. Peta Materi Figma ke Struktur Landing Page Web

Karena file Figma berisi **22 layar aplikasi mobile + 6 Note Modal + 2 Component Set**, konten dan fitur aplikasinya dipetakan ke bagian-bagian (*sections*) *landing page* sebagai berikut:

| Section Landing Page | Sumber Referensi dari Figma | Tujuan & Elemen Konten di Web |
| :--- | :--- | :--- |
| **1. Top Navigation Bar** | `Navigation` (`64:1215`) & brand styling `Home` | Navbar *sticky* transparan-kaca di atas halaman: Logo/ikon Scentara, tautan menu (`Fitur`, `Cara Kerja`, `Ensiklopedia`, `Scentara Pro`), dan tombol CTA pill (`Daftar` / `Mulai Sekarang`). *(Menggantikan bottom tab bar mobile).* |
| **2. Hero Section** | `Home` (`64:707`), `Home — Opsi B/C`, `10_Onboarding v2` (`115:228`) | Headline utama (*`"Satu parfum untuk harimu."`*), subjudul nilai produk (cuaca, ruangan, agenda kuliah/harian), CTA utama `"Mulai"` + CTA sekunder `"Lihat Fitur"`, maskot `mascot C` dengan *speech bubble* `"Today's Scent"`, *weather glass chips* (`28°C`, `Hujan 10%`, `8 km/j`, `UV 6`), dan *app mockup preview* kartu `Coco Chanel` / `Luna Bloom`. |
| **3. Value Proposition / Mengapa Scentara** | `14_Cuaca_Lokal v2` (`116:228`), `12_Konteks_Ruangan v2` (`115:407`) | Grid 3–4 kartu fitur inti: (1) **Adaptif Cuaca Lokal** (suhu, kelembapan, risiko *cloying*), (2) **Konteks Ruangan** (*Kelas ber-AC, Laboratorium, Outdoor, Transit* + meter *Sillage/Projection/Longevity*), (3) **Selaras Agenda Harian**. |
| **4. Showcase Fitur Interaktif (Bento / Split Tabs)** | `02_Detail_Parfum v2`, `03_Panduan_Takaran v2`, `06_Agenda_Harian v2`, `13_Transisi_Aroma v2`, `Note Modal/*` | Menampilkan keunggulan produk dalam tata letak *split layout* atau *bento grid*: **Piramida Aroma** (`Top/Middle/Base Notes`), **Fragrance Note Pills** interaktif, **Panduan Takaran Semprot** (`3–5×` + titik semprot), serta **Transisi Aroma Pagi–Malam** & **Agenda Harian**. |
| **5. Preview Katalog & Manajemen Koleksi** | `05_Ensiklopedia_Parfum v2` (`107:49`), `15_Koleksi_Saya v2` (`116:354`) | Cuplikan *Ensiklopedia Parfum* dengan filter chips kategori aroma (`Semua`, `Floral`, `Woody`, `Fresh`, `Sweet`, `Citrus`) dan contoh kartu parfum (`Citrus Bloom`, `Luna Bloom`, `Oak Whisper`) lengkap dengan progress bar isi botol (`Full Bottle` & `Decant`). |
| **6. Scentara Pro (Pricing & Benefits)** | `16_Scentara_Pro v2` (`116:550`), `20_Rotasi_Koleksi v2`, `21_Riwayat_Rekomendasi v2` | Bagian penawaran paket **Free vs Scentara Pro (`Rp100.000 / tahun`)**: kartu hero gradien teal gelap + badge emas `PRO`, daftar benefit (*Rotasi koleksi cerdas 7 hari*, *Riwayat rekomendasi lengkap*, *Akses fitur baru lebih awal*), dan preview jadwal rotasi mingguan. |
| **7. Closing CTA Banner & Footer** | `Home` banner (`92:50`), `18_Pro_Aktif v2`, `11_Daftar v2` | Banner ajakan penuh dengan gradien teal gelap + aksen lingkaran dekoratif & ilustrasi bukit mint, tombol CTA putih/gradien, dan footer informatif (tautan navigasi, Syarat & Ketentuan, Kebijakan Privasi, hak cipta Scentara). |

---

## 2. Layout, Grid & Breakpoints Web

Mengadaptasi skala `20px` margin dan lebar konten `350px` di Figma ke sistem grid web responsif:

| Aspek Layout | Nilai Token Web | Catatan |
| :--- | :--- | :--- |
| **Max Container Width** | `1200px` (atau `1280px` untuk hero lebar) | Konten utama terpusat dengan padding horizontal responsif. |
| **Container Padding (X)** | Mobile `20px` *(dari Figma)* · Tablet `32px` · Desktop `48px` | Mempertahankan ruang napas bersih di tepi layar. |
| **Grid System** | Mobile `4 col` (`gap: 16px`) · Tablet `8 col` (`gap: 20px`) · Desktop `12 col` (`gap: 24px`–`28px`) | Jarak antar blok vertikal di Figma (`28px`) dipakai sebagai standar *gap* antar elemen utama. |
| **Section Vertical Padding** | Mobile `56px` · Tablet `72px` · Desktop `96px`–`112px` | Memberi ritme editorial yang lega untuk *landing page*. |
| **Breakpoints** | `sm: 640px` · `md: 768px` · `lg: 1024px` · `xl: 1280px` | Transisi mulus dari susunan stack mobile ke split/multi-kolom desktop. |

---

## 3. Palet Warna & CSS Variables (`design system` + `high fidelity`)

### 3.1 Skala Warna Foundation (dari Kanvas `design system`)

Skala 10 tingkat dari Figma sangat ideal untuk membangun state `:hover` dan `:active` pada komponen web:

| Tingkat | **Blue (Brand Teal)** | **Green (Surface Mint)** | **Brown (Warm Cream)** | **Orange (Warm Accent)** |
| :--- | :--- | :--- | :--- | :--- |
| `50` / `Light` | `#EBF5F6` | `#F3FBFA` | `#FFFEF9` | `#FFF4EE` |
| `100` / `Light :hover` | `#E1F1F1` | `#EDF9F8` | `#FFFDF6` | `#FFEEE5` |
| `200` / `Light :active` | `#C0E1E2` | `#DBF2F1` | `#FFFAED` | `#FFDBC9` |
| `500` / `Normal` | `#359FA0` | `#8AD6D1` | `#FFF0C5` | `#FF8C52` |
| `600` / `Normal :hover` | `#308F90` | `#7CC1BC` | `#E6D8B1` | `#E67E4A` |
| `700` / `Normal :active` | `#2A7F80` | `#6EABA7` | `#CCC09E` | `#CC7042` |
| `800` / `Dark` | `#287778` | `#68A19D` | `#BFB494` | `#BF693E` |
| `850` / `Dark :hover` | `#205F60` | `#53807D` | `#999076` | `#995431` |
| `900` / `Dark :active` | `#184848` | `#3E605E` | `#736C59` | `#733F25` |
| `950` / `Darker` | `#133838` | `#304B49` | `#595445` | `#59311D` |

### 3.2 Token Warna Semantik untuk Web Landing Page

```css
:root {
  /* Surfaces & Backgrounds */
  --bg-page: #F3FBFA;
  --bg-surface: #FFFFFF;
  --bg-mint-soft: #DBF2F1;
  --bg-blue-soft: #EBF5F6;
  --bg-neutral-soft: #EEF3F3;

  /* Text Hierarchy */
  --text-primary: #133838;      /* Heading utama & angka penting */
  --text-secondary: #184848;    /* Subheading kuat & label hero */
  --text-body: #4A6A69;         /* Paragraf deskripsi & metadata */
  --text-muted: #6E8C8B;        /* Placeholder & teks halus */
  --text-nav-inactive: #404040; /* Menu navigasi tidak aktif */

  /* Brand & Interactive */
  --brand-primary: #359FA0;
  --brand-primary-hover: #308F90;
  --brand-dark: #287778;
  --brand-darker: #205F60;
  --brand-mint: #8AD6D1;

  /* Borders & Dividers */
  --border-subtle: #D3E8E7;
  --border-light: #F5F5F5;
  --border-muted: #9FB8B7;

  /* Pro, Tips & Semantic Accents */
  --pro-gold: #E3A93A;
  --tips-bg: #FBF0C8;
  --tips-title: #7A5B0A;
  --tips-body: #5B4608;
  --warning-amber: #B87A2E;
  --accent-coral: #E07A6B;
  --accent-crimson: #C4574A;
  --danger-text: #B5473A;
  --sun-yellow: #F7D77A;
}
```

### 3.3 Warna Kategori Aroma & Notes (Untuk Badge, Tag & Showcase Katalog)

| Kategori / Note | Background Hex | Text Hex | CSS Variable Saran |
| :--- | :--- | :--- | :--- |
| **Floral** *(Peony)* | `#F8E3E0` | `#94483E` | `--chip-floral-bg` / `--chip-floral-fg` |
| **Fresh** *(Aqua)* | `#DBF2F1` | `#287778` | `--chip-fresh-bg` / `--chip-fresh-fg` |
| **Woody** *(Sandalwood)* | `#EEE3D5` | `#6B4A2B` | `--chip-woody-bg` / `--chip-woody-fg` |
| **Warm** *(Amber)* | `#F6DFCB` | `#8A4F25` | `--chip-warm-bg` / `--chip-warm-fg` |
| **Citrus** *(Bergamot)* | `#FBF0C8` | `#7A5B0A` | `--chip-citrus-bg` / `--chip-citrus-fg` |
| **Sweet** *(Musk)* | `#E8E2F1` | `#5B4B7A` | `--chip-sweet-bg` / `--chip-sweet-fg` |
| **Green** *(Green Tea)* | `#DDF3E2` | `#287778` *(atau `#304B49`)* | `--note-green-bg` |
| **Pear** | `#E7F3C9` | `#304B49` | `--note-pear-bg` |
| **Jasmine** | `#FFF3D6` | `#7A5B0A` | `--note-jasmine-bg` |
| **Rose Petal** | `#FCE1EA` | `#94483E` | `--note-rose-bg` |

### 3.4 Gradients & Overlays Web

| Nama Gradien | Definisi CSS | Penggunaan di Landing Page |
| :--- | :--- | :--- |
| **Hero / Section Mint Fade** | `linear-gradient(180deg, #DBF2F1 0%, #F3FBFA 100%)` | Latar belakang utama halaman & section atas. |
| **Mint-to-White Fade** | `linear-gradient(180deg, #DBF2F1 0%, #FFFFFF 100%)` | Transisi halus dari hero/katalog ke section putih bersih. |
| **Hero Header Mint** | `linear-gradient(185deg, #8AD6D1 0%, #7CC1BC 100%)` | Aksen panel/backdrop hero bertema cuaca segar. |
| **Primary CTA Gradient** | `linear-gradient(90deg, #359FA0 0%, #287778 100%)` | Tombol CTA utama, tab aktif, tombol langganan. |
| **Feature Dark Card Gradient** | `linear-gradient(135deg, #359FA0 15%, #205F60 85%)` | Kartu highlight besar (kartu cuaca/detail parfum). |
| **Pro Pricing Hero Gradient** | `linear-gradient(135deg, #205F60 15%, #359FA0 85%)` | Kartu paket **Scentara Pro** yang ditonjolkan. |
| **Closing Banner Gradient** | `linear-gradient(90deg, #1E5758 0%, #287778 100%)` | Banner ajakan penutup & kartu rekomendasi gelap. |
| **Gold Pro Badge Gradient** | `linear-gradient(135deg, #F2C45E 15%, #E3A93A 85%)` | Ikon mahkota/gembok/bintang fitur Pro. |
| **Cloying Risk Spectrum** | `linear-gradient(90deg, #8AD6D1 0%, #E07A6B 100%)` | Visualisasi slider intensitas aroma pada showcase cuaca. |
| **Glass Pill & Backdrop** | `rgba(255, 255, 255, 0.6)` *(chip)* · `rgba(19, 56, 56, 0.45)` *(modal dim)* | *Weather glass chips* di hero dan overlay modal preview note. |

---

## 4. Font Family & Skala Tipografi Web Responsif

### 4.1 Font Family
- **Primary Web Font:** `'Plus Jakarta Sans', sans-serif` (Google Fonts, muat bobot `400`, `500`, `600`, `700`, `800`).
- *(Catatan: `Inter` pada file Figma hanya digunakan untuk label dokumentasi swatch/aset dan tidak dipakai di UI aplikasi).*

### 4.2 Skala Tipografi Web (Adaptasi dari Token Figma ke Desktop & Mobile)

| Token Web | Mobile (`<768px`, dari Figma) | Desktop (`>=1024px`, skala web) | Weight | Line Height | Penggunaan di Landing Page |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`display-xl`** | `36px`–`48px` *(H2 / Weather)* | `52px`–`60px` (`clamp(2.25rem, 4.5vw, 3.75rem)`) | `800` | `1.1` (`-0.02em`) | Headline utama **Hero Section** & angka suhu `28°C` di mockup. |
| **`display-lg`** | `30px`–`32px` *(Onboarding / H4)* | `36px`–`42px` (`clamp(1.875rem, 3vw, 2.625rem)`) | `800` | `1.2` | Judul section utama (*Value Prop, Showcase, Pricing*) & harga `Rp100.000`. |
| **`heading-md`** | `24px`–`26px` *(H5)* | `28px`–`32px` | `700`–`800` | `1.25` | Sub-judul fitur besar, judul kartu mockup utama (`Coco Chanel`). |
| **`heading-sm`** | `18px`–`22px` | `20px`–`24px` | `700`–`800` | `1.35` | Judul kartu fitur, judul kartu parfum, judul modal note. |
| **`title-card`** | `16px`–`17px` *(H7)* | `17px`–`18px` | `700` | `1.4` | Judul item fitur/benefit, tombol CTA utama (`16px` Bold). |
| **`body-lg`** | `15px`–`16px` | `16px`–`18px` | `400`–`500` | `1.6` | Lead paragraph di bawah hero headline & sub-judul section. |
| **`body-md`** | `14px` *(P8 / S8)* | `14px`–`15px` | `400`–`600` | `1.55` | Teks deskripsi kartu fitur, link navigasi navbar (`14px` SemiBold/Bold). |
| **`body-sm`** | `12px`–`13px` *(P9 / S9)* | `13px` | `400`–`600` | `1.5` | Metadata kartu, label catatan, teks button kecil, footer links. |
| **`overline`** | `11px` | `11px`–`12px` | `700` | `1.4` (`0.08em`) | Label *eyebrow* uppercase di atas judul section (`REKOMENDASI HARI INI`, `TOP NOTES`, `SCENTARA PRO`). |
| **`badge-xs`** | `10px`–`11px` | `11px` | `600`–`800` | `1.2` | Label chip kategori aroma, glass weather chips, badge `PRO`. |

---

## 5. Border Radius, Shadows & Borders

### 5.1 Border Radius (Skala Web)

| Token Radius | Nilai | Penggunaan di Landing Page |
| :--- | :--- | :--- |
| `--radius-xs` | `4px`–`8px` | Progress/meter bar (`4px`), indicator dots (`4px`), dot nomor tips (`8px`). |
| `--radius-sm` | `12px`–`14px` | Ikon tile kecil `36–44px` (`12px`–`14px`), speech bubble maskot (`14px`), banner info (`14px`). |
| `--radius-md` | `18px` | Thumbnail parfum (`72–84px`), input field, radio/option card, baris daftar rotasi. |
| `--radius-lg` | `20px` | **Standard White Card** (kartu fitur, kartu katalog parfum, kartu statistik, kartu benefit, piramida aroma). |
| `--radius-xl` | `24px` | Kartu *App Preview* utama (`Home`), modal note, search/filter bar, container segmented control. |
| `--radius-2xl` | `28px`–`32px` | **Hero Feature Cards** & **Primary CTA Buttons** (`28px`), **Mockup Frame HP / Container Showcase** (`32px`). |
| `--radius-hero-wave` | `0 0 40px 40px` *(atau lengkungan SVG responsif)* | Lengkung bawah panel hero header (atau pembatas section melengkung lembut di web). |
| `--radius-pill` | `9999px` *(di Figma `100px` / `999px`)* | Seluruh badge, chip kategori, weather glass chip, pill note, dan tombol pill navbar. |

### 5.2 Shadows & Borders (Elevation)

| Token Elevation | Nilai CSS dari Figma | Penggunaan di Landing Page |
| :--- | :--- | :--- |
| `--shadow-sm` | `0px 1px 2px 0px rgba(0, 0, 0, 0.05)` | Search bar preview, elemen UI ringan. |
| `--shadow-base` | `0px 1px 2px 0px rgba(0, 0, 0, 0.06), 0px 1px 3px 0px rgba(0, 0, 0, 0.1)` | Kartu ringkasan ringan, badge kecil, tombol putih di atas gradien. |
| `--shadow-card` *(Figma `effect_4164eea1`)* | `0px 4px 16px 0px rgba(19, 56, 56, 0.08)` | **Bayangan default seluruh kartu putih** dan tombol ikon mengambang. |
| `--shadow-card-hover` *(Figma `effect_4d0e53ee` / elevasi web)* | `0px 6px 20px 0px rgba(19, 56, 56, 0.07)` hingga `0px 12px 28px 0px rgba(19, 56, 56, 0.12)` | Kartu hero showcase & state `:hover` kartu interaktif di desktop. |
| `--shadow-pill` | `0px 3px 10px 0px rgba(19, 56, 56, 0.08)` | Pill `Fragrance Notes` mengambang & speech bubble (`0px 3px 8px rgba(20, 71, 71, 0.18)`). |
| `--shadow-navbar` | `0px 4px 20px 0px rgba(0, 0, 0, 0.04)` | Sticky web navbar saat di-scroll (diadaptasi dari arah `-4px` bottom bar). |

- **Borders (Strokes):**
  - Default card border: `1px solid #D3E8E7` (atau `1px solid #F5F5F5` di atas latar `#F3FBFA`).
  - Active / Selected card border: `2px solid #359FA0` dengan latar `#DBF2F1`.
  - Outline button border: `1.5px solid #359FA0`.
  - Glass chip border: `1px solid rgba(255, 255, 255, 0.7)` + `backdrop-filter: blur(8px)`.
  - Dashed accent border: `1.5px dashed #8AD6D1`.

---

## 6. Spesifikasi Gaya Komponen untuk Landing Page

### 6.1 Navbar Web (Sticky Top Header)
- **Container:** Tinggi `72px`–`80px`, latar `rgba(243, 251, 250, 0.85)` dengan `backdrop-filter: blur(12px)`, border bawah halus `1px solid rgba(211, 232, 231, 0.6)`.
- **Elemen:** Brand mark Scentara (`#133838` ExtraBold), 4 link navigasi (`14px` SemiBold `#404040` / hover `#287778`), serta tombol CTA pill kanan (`height: 44px`, `borderRadius: 9999px`, gradien `#359FA0 → #287778`, teks putih `14px` Bold).

### 6.2 Kartu (Cards)
1. **Feature / Bento Card:** Latar `#FFFFFF`, `borderRadius: 20px`, padding `24px`, `shadow-card`, border `1px solid #F5F5F5`, ikon dalam tile `44×44px` (`borderRadius: 14px`, latar pastel `#DBF2F1` / `#F8E3E0` / `#EEE3D5` / `#FBF0C8`). Hover di desktop: `translateY(-2px)` + transisi shadow halus.
2. **Perfume Showcase Card (Ensiklopedia / Koleksi):** Latar `#FFFFFF`, `borderRadius: 20px`, `shadow-card`, thumbnail `84×84px` (`borderRadius: 18px`), judul ExtraBold `#133838`, 2 chip kategori aroma, baris notes (`Notes: Lemon, Bergamot`), serta progress bar `6px` (`#DBF2F1` track, `#359FA0` atau `#E07A6B` fill).
3. **Hero Dark / Pro Pricing Card:** `borderRadius: 28px`, padding `28px`–`32px`, gradien `135deg #205F60 → #359FA0` (atau `#359FA0 → #205F60`), lingkaran dekorasi `rgba(255, 255, 255, 0.08)`, teks putih `#FFFFFF` dan subteks `#DBF2F1`, serta badge `PRO` emas `#E3A93A`.
4. **Tips / Insight Callout Card:** Latar `#FBF0C8`, `borderRadius: 20px`, ikon tile `#E3A93A` (`borderRadius: 10px`), poin bernomor dalam lingkaran putih `16–20px`, judul `#7A5B0A`, teks `#5B4608`.
5. **App Mockup Frame (untuk Visual Preview di Hero / Showcase):** Container lebar `360px`–`390px`, `borderRadius: 32px`, latar `#F3FBFA` / gradien `#DBF2F1 → #F3FBFA`, border `6px`–`8px solid #FFFFFF`, shadow lembut `0px 20px 50px rgba(19, 56, 56, 0.12)`.

### 6.3 Badge, Chip & Pill
- **Eyebrow / Section Badge:** `padding: 6px 14px`, `borderRadius: 9999px`, latar `#DBF2F1`, teks `#287778` `11px`–`12px` Bold (`letter-spacing: 0.06em`–`0.08em`).
- **Aroma Category Chip:** `padding: 4px 12px`, `borderRadius: 9999px`, `11px`–`12px` SemiBold, menggunakan pasangan warna kategori (§3.3).
- **Weather Glass Chip (Hero):** `padding: 5px 12px`, `borderRadius: 9999px`, `rgba(255, 255, 255, 0.6)`, border `1px solid rgba(255, 255, 255, 0.7)`, ikon `14px` + teks `11px`–`12px` SemiBold `#184848`.
- **Interactive Fragrance Note Pill:** `padding: 6px 16px 6px 6px`, `gap: 8px`, `borderRadius: 9999px`, `#FFFFFF`, `shadow-pill`, tile ikon bulat `34×34px` (`#FBF0C8`, `#E7F3C9`, `#DDF3E2`, `#F8E3E0`, `#FFF3D6`, `#E8E2F1`) + teks `13px` Bold `#133838`.
- **PRO Gold Badge:** `padding: 4px 12px`, `borderRadius: 9999px`, `#E3A93A`, ikon bintang putih + teks `"PRO"` `11px` ExtraBold `#FFFFFF`.

### 6.4 Tombol & Interaksi Web
- **Primary CTA Button:** `height: 52px`–`56px`, `padding: 0 28px`, `borderRadius: 28px` / `9999px`, gradien `90deg #359FA0 → #287778`, teks `15px`–`16px` Bold `#FFFFFF`. Hover: `linear-gradient(90deg, #308F90 0%, #205F60 100%)` + `translateY(-1px)`.
- **Secondary / Outline CTA:** `height: 48px`–`52px`, `padding: 0 24px`, `borderRadius: 24px` / `9999px`, `#FFFFFF` (atau transparan), border `1.5px solid #359FA0`, teks `14px`–`15px` Bold `#287778`. Hover: latar `#EBF5F6`.
- **Inverted White CTA (di atas kartu/banner gelap):** `height: 48px`–`52px`, `padding: 0 24px`, `borderRadius: 9999px`, `#FFFFFF`, teks `14px`–`15px` Bold `#184848` atau `#287778`. Hover: latar `#DBF2F1`.
- **Focus Ring (Aksesibilitas Web):** `outline: 2px solid #359FA0; outline-offset: 2px;`.

### 6.5 Elemen Dekoratif & Maskot
- **Maskot (`mascot C`):** Digunakan sebagai pendamping ramah di **Hero Section** (dengan *speech bubble* `"Today's Scent"`), **Agenda/Transisi Showcase**, dan **Section Scentara Pro**.
- **Latar Organik:** Gunakan lingkaran dekoratif sangat halus (`rgba(138, 214, 209, 0.18)`–`0.25`) dan kurva gelombang bukit mint berlapis (`rgba(138, 214, 209, 0.55)` dan `#DBF2F1`, diadaptasi dari `10_Onboarding v2` & `18_Pro_Aktif v2`) sebagai aksen latar pada Hero atau Closing CTA Banner.

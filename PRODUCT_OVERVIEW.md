# Scentara — Product Overview, Features & Launch Summary

Dokumen ini merangkum gambaran lengkap aplikasi **Scentara** berdasarkan dua dokumen sumber utama:
- **Product Requirements Document (`B01_PRD`)**
- **Product Launch Plan (`B01_ProductLaunchPlan`)**

Dokumen ini disiapkan sebagai referensi konten, *value proposition*, *copywriting*, dan detail fitur untuk pembuatan **web landing page Scentara**.

---

## 1. Apa Itu Scentara?

**Scentara** adalah **asisten wewangian digital kontekstual** (*contextual digital fragrance assistant*) yang membantu pengguna—khususnya mahasiswa aktif S1 Universitas Indonesia sebagai pasar awal—memilih dan menggunakan parfum yang paling tepat setiap hari.

Berbeda dengan platform referensi parfum global seperti **Fragrantica**, **Perfumist**, dan **Parfumo** yang berfokus pada katalog statis empat musim (*Spring/Summer/Fall/Winter*) dan ulasan umum, Scentara menggabungkan:
1. **Data cuaca lokal *real-time*** (suhu, kelembapan, dan kondisi cuaca tropis di Depok/Jakarta),
2. **Konteks ruangan aktivitas** (*indoor* ber-AC, *outdoor*, hingga transit transportasi publik),
3. **Jadwal & agenda kegiatan harian**, serta
4. **Koleksi parfum pribadi pengguna** (*full bottle* maupun *decant*),

untuk menghasilkan **satu rekomendasi parfum pasti setiap pagi** (*single decisive pick* / *"Today's Scent"*), lengkap dengan **panduan takaran jumlah semprotan dan titik semprot** yang tepat.

---

## 2. Masalah yang Diselesaikan (*Pain Points*)

Berdasarkan wawancara awal terhadap 5 narasumber mahasiswa UI, terdapat 3 permasalahan utama dalam pemakaian parfum sehari-hari:

1. **Salah Aroma di Cuaca Tropis & Ruang Kelas Tertutup (*Cloying*)**
   - Parfum berkarakter manis/berat (misalnya *vanilla*, *gourmand*, karamel) saat dipakai di siang hari yang panas memicu bau menyengat (*cloying*) yang membuat pusing diri sendiri maupun mengganggu teman di ruang kelas ber-AC atau transportasi umum.
   - Mobilitas mahasiswa antara *outdoor* (jalan kaki, naik motor, Bikun, KRL) dan ruang kelas ber-AC menciptakan dilema antara daya tahan aroma vs kesopanan pancaran (*projection/sillage*).
2. **Minim Literasi Notes & *Overspraying* (Pemborosan)**
   - Pengguna awam kesulitan membayangkan wangi dari istilah teknis seperti *bergamot*, *amberwood*, *patchouli*, atau *vetiver*.
   - Ketidaktahuan terhadap perbedaan konsentrasi parfum (**EDT**, **EDP**, **Extrait**) dan titik semprot (*pulse points*) membuat pengguna menyemprot terlalu banyak (*overspraying*) sehingga parfum cepat habis dan boros.
3. **Kelelahan Memilih (*Decision Fatigue*) & Koleksi Monoton**
   - Memiliki beberapa botol penuh dan *decant* lokal/global justru membuat pengguna bingung memilih setiap pagi (menghabiskan 5–10 menit) atau bingung saat memiliki dua agenda berbeda dalam sehari (misalnya kuliah pagi lalu acara formal malam).
   - Akibatnya, pengguna hanya memakai satu parfum yang itu-itu saja secara berulang dan koleksi lainnya terbengkalai.

---

## 3. Tujuan & Dampak Terukur (*Product Objectives*)

| Aspek | Target / Dampak yang Ingin Dicapai |
| :--- | :--- |
| **Kecepatan Keputusan** | Memangkas waktu memilih parfum dari **5–10 menit menjadi < 1 menit** melalui satu rekomendasi pasti setiap pagi. |
| **Kenyamanan Sosial** | Mengeliminasi risiko salah aroma (*cloying*) di ruang kelas tertutup dan transportasi publik. |
| **Efisiensi Pemakaian** | Menghemat pemakaian cairan parfum hingga **30–40%** tanpa *overspraying*, dengan target ketahanan aroma **8–10 jam** selama beraktivitas di kampus. |
| **Utilisasi Koleksi** | Membantu pengguna mengelola koleksi *full bottle* & *decant* dan menyelaraskannya dengan transisi agenda (*indoor vs outdoor*) agar seluruh koleksi terpakai optimal. |
| **Keberlanjutan Bisnis** | Membangun model *freemium* (**Scentara Pro Rp100.000/tahun**) + komisi afiliasi **5–10%** dengan target awal **2.000 pengguna berbayar (SOM)** atau potensi Rp200 juta/tahun. |

---

## 4. Target Pengguna & Peluang Pasar

### 4.1 Target Pengguna (*User Persona*: Mahasiswa Pengoleksi Parfum)
- **Demografi:** Mahasiswa aktif S1 Universitas Indonesia (~30.000 mahasiswa aktif), kalangan dewasa muda yang memiliki koleksi beberapa botol penuh (*full bottle*) maupun *decant*.
- **Geografis:** Area kampus UI **Depok** dan **Jakarta**, menghadapi iklim tropis lembap dan mobilitas *indoor–outdoor*.
- **Psikografis:** Peduli penampilan, kepercayaan diri, kenyamanan sosial, serta menginginkan cara praktis dan hemat dalam memakai parfum.
- **Perilaku:** Sebelumnya memilih parfum secara *trial and error*, berdasarkan kebiasaan, atau memakai parfum yang sama terus-menerus.

### 4.2 Estimasi Peluang Pasar (UI — Pasar Awal)
- **TAM (*Total Addressable Market*):** ~30.000 mahasiswa aktif S1 UI → potensi Rp3 miliar/tahun (asumsi Rp100.000/tahun).
- **SAM (*Serviceable Available Market*):** ~12.000 mahasiswa (40% diasumsikan memiliki koleksi parfum) → potensi Rp1,2 miliar/tahun.
- **SOM (*Serviceable Obtainable Market*):** Target 2.000 pelanggan berbayar → potensi Rp200 juta/tahun. *(Catatan: Angka ini merupakan estimasi peluang/sasaran bisnis, bukan realisasi pendapatan saat ini).*

---

## 5. Fitur-Fitur Aplikasi Scentara

### 5.1 Lima Fitur Utama MVP (v1)

Berdasarkan *Impact-Effort Matrix* dan *Kano Model* pada PRD, pengembangan MVP difokuskan pada **5 fitur utama** (di mana 2 fitur kandidat—*Dukungan Basis Data Parfum Lokal* dan *Deskripsi Aroma Berbasis Narasi*—dilebur langsung ke dalam fitur ke-5 agar lebih ramping dan terpadu):

#### 1. Rekomendasi Berbasis Cuaca Lokal *Real-Time* (*Performance Benefit*)
- **Cara Kerja:** Terhubung ke API cuaca lokal untuk membaca suhu, kelembapan, dan kondisi cuaca harian area Depok/Jakarta (*cerah berawan, panas terik, mendung, hujan*) lalu mencocokkannya dengan koleksi parfum pribadi pengguna (*rule-based matching*).
- **Manfaat:** Menghasilkan **satu rekomendasi parfum utama** setiap pagi tanpa perlu cek aplikasi cuaca secara manual, sekaligus mencegah pemakaian aroma berat/manis berlebih saat cuaca terik.
- **Target KPI PRD:** >70% pengguna aktif harian memilih parfum berdasarkan rekomendasi berbasis cuaca di halaman utama.
- **Batasan MVP (`Not Doing`):** Belum mengirim notifikasi perubahan cuaca jam-per-jam di tengah hari atau memprediksi cuaca untuk perencanaan lintas minggu/bulan.

#### 2. Penyesuaian Konteks Ruangan (*Performance Benefit*)
- **Cara Kerja:** Pengguna memilih konteks lingkungan fisik aktivitas hari itu—misalnya **Kelas ber-AC tertutup**, **Laboratorium**, **Outdoor kampus**, atau **Transit** (KRL/Bikun/motor) / kombinasi *indoor vs outdoor*. Sistem menyesuaikan kalkulasi *SPL (Sillage, Projection, Longevity)*.
- **Manfaat:** Menyeimbangkan ketahanan parfum terhadap panas/angin perjalanan *outdoor* dengan kesopanan jejak aroma saat duduk berjam-jam di kelas ber-AC agar tidak mengganggu teman sebelah.
- **Target KPI PRD:** >65% sesi permintaan rekomendasi harian menyertakan input konteks ruangan.
- **Batasan MVP (`Not Doing`):** Belum mendeteksi perpindahan ruangan otomatis via GPS/Bluetooth *beacon* atau membaca suhu internal kelas lewat IoT.

#### 3. Integrasi Jadwal Harian & Agenda Mahasiswa (*Performance Benefit*)
- **Cara Kerja:** Pengguna memasukkan jadwal kuliah harian beserta durasi berada di kampus (misal 8–10 jam) dan tipe *occasion* (*Kuliah reguler, Presentasi formal, Organisasi, Olahraga, Acara malam*). Sistem menyelaraskan rekomendasi dan memberi **saran transisi/kombinasi aroma** jika terdapat dua agenda kontras (misalnya pagi–sore santai lalu malam formal).
- **Manfaat:** Mengeliminasi *decision fatigue* di pagi hari dan mencegah pemakaian koleksi parfum yang monoton.
- **Target KPI PRD:** >60% pengguna aktif memasukkan jadwal mingguan atau memilih *preset* agenda harian.
- **Batasan MVP (`Not Doing`):** Belum melakukan sinkronisasi 2 arah dengan SIAK NG atau kalender eksternal pada MVP, serta bukan aplikasi pengingat tugas/ujian akademik.

#### 4. Panduan Takaran & Titik Semprot (*Top Delighter*)
- **Cara Kerja:** Memberikan rekomendasi jumlah semprotan terukur (contoh: `3–5×` semprot untuk aktivitas kampus 4–6 jam) serta visualisasi titik semprot prioritas pada tubuh/pakaian (belakang telinga, leher, dada, pergelangan tangan, area pakaian/jaket, atau area hijab bagi pengguna berhijab/kulit sensitif), dihitung dari konsentrasi parfum (**EDT, EDP, Extrait**), durasi, dan kepadatan ruangan. Dilengkapi tips pemakaian dan saran *touch-up* (*re-apply*) untuk pengguna yang membawa *decant*.
- **Manfaat:** Mencegah *overspraying* dan menghemat cairan parfum hingga **30–40%** sambil menjaga wangi bertahan 8–10 jam.
- **Target KPI PRD:** >60% pengguna melihat dan mengikuti panduan takaran sebelum menyemprotkan parfum.
- **Batasan MVP (`Not Doing`):** Belum melacak pengurangan sisa cairan botol (ml) otomatis tiap semprotan dan tidak terhubung dengan perangkat keras *smart atomizer*.

#### 5. Ensiklopedia Notes & Piramida Aroma + Koleksi Pribadi (*Must-Have Benefit*)
- **Cara Kerja:** Pusat katalog parfum & *virtual shelf* tempat pengguna mencari, mempelajari, dan menyimpan koleksi pribadi—baik **Full Bottle** maupun **Decant** (lengkap dengan volume 2 mL–100 mL, level sisa cairan, dan catatan pribadi). Fitur ini menggabungkan dua elemen penting:
  - **Dukungan Basis Data Parfum Lokal & Global:** Memuat merek parfum lokal populer di kalangan mahasiswa (seperti **HMNS**, **Kahf**, **Alchemist**, **SAFF & Co.**) di samping merek desainer internasional.
  - **Piramida Aroma & Deskripsi Berbasis Narasi:** Menampilkan struktur *Top Notes*, *Middle Notes*, dan *Base Notes* beserta terjemahan narasi suasana nyata (contoh: *"Wangi segar seperti habis mandi di pagi hari yang sejuk"* atau *"Wangi buku di perpustakaan yang tenang"*), sehingga mudah dipahami tanpa menghafal istilah kimia/botani.
- **Target KPI PRD:** >50% pengguna aktif mengakses halaman detail ensiklopedia dan mendaftarkan minimal 3 koleksi parfum.
- **Batasan MVP (`Not Doing`):** Belum menyediakan *AI Camera Bottle Scanner* (v1.1), forum diskusi/komentar publik, ataupun fitur transaksi jual-beli langsung (*in-app marketplace*).

---

### 5.2 Roadmap Fitur Lanjutan & Eksplorasi Scentara Pro

| Tahap / Status | Fitur / Rencana | Sumber |
| :--- | :--- | :--- |
| **v1.1 – v1.2 (Roadmap PRD)** | • **AI Camera Bottle Scanner** (input koleksi lewat foto botol)<br>• **Sinkronisasi Kalender Eksternal** (otomatisasi agenda)<br>• **Deteksi Lokasi Otomatis** (*indoor/outdoor* kontekstual)<br>• **Pencarian Kemiripan Aroma / Komunitas** | `B01_PRD` (Kano Model) |
| **Kandidat Fitur Scentara Pro** *(divisualisasikan pada desain Figma v2)* | • **Rotasi Koleksi Cerdas (7 Hari):** Menyusun jadwal pemakaian parfum selama seminggu agar seluruh koleksi terpakai merata.<br>• **Riwayat Rekomendasi Lengkap:** Melacak parfum yang sudah dipakai beserta konteks cuaca & agenda.<br>• **Akses Fitur Baru Lebih Awal:** Mencoba rilis fitur berikutnya lebih dulu. | Desain Figma `16_Scentara_Pro v2`, `20_Rotasi_Koleksi v2`, `21_Riwayat_Rekomendasi v2` |

> **Catatan:** Pada `B01_ProductLaunchPlan`, pembagian detail antara fitur *Free* dan *Pro* secara resmi dinyatakan masih memerlukan validasi kebutuhan pengguna sebelum fase monetisasi (Q3). Eksplorasi pada desain Figma v2 di atas menjadi visualisasi awal kandidat manfaat Pro.

---

## 6. Positioning & Core Messaging (Siap Pakai untuk Landing Page)

Mengacu pada `B01_ProductLaunchPlan`, berikut pesan inti komunikasi produk Scentara:

- **Top-Line Message:**
  > *"Punya banyak parfum, tetapi masih bingung mau pakai yang mana? Scentara membantu kamu memilih satu parfum yang paling sesuai dengan cuaca dan agenda hari ini, lengkap dengan panduan semprot yang tepat."*
- **Product Promise:**
  > *"Scentara menawarkan pengalaman memilih parfum yang lebih cepat, praktis, dan kontekstual. Melalui rekomendasi berdasarkan koleksi pribadi, cuaca, dan aktivitas harian, pengguna dapat memilih parfum dengan lebih percaya diri serta menggunakannya secara efisien dan nyaman bagi lingkungan sekitar."*
- **Key Differentiator:**
  > *"Satu rekomendasi parfum harian yang mempertimbangkan cuaca tropis, ruangan, agenda, dan koleksi pengguna, bukan sekadar informasi notes atau ulasan parfum."*
- **Call to Action (CTA):**
  > *"Temukan parfum yang paling cocok untuk harimu bersama Scentara!"*

### Key Messages per Kebutuhan Pengguna (Untuk Section Fitur / FAQ / Hero)

| Kebutuhan / Masalah Pengguna | Key Message |
| :--- | :--- |
| Bingung memilih parfum setiap pagi | *"Satu rekomendasi parfum untuk harimu, tanpa bingung memilih."* |
| Khawatir parfum terlalu menyengat di kelas | *"Sesuaikan aroma dengan cuaca dan ruangan, tetap wangi tanpa mengganggu."* |
| Tidak tahu jumlah semprotan yang tepat | *"Bukan sekadar wangi, tetapi tahu cara pakainya."* |
| Memiliki banyak parfum tetapi memakai yang sama terus | *"Maksimalkan koleksi parfummu sesuai aktivitas setiap hari."* |
| Kurang memahami istilah *fragrance notes* | *"Kenali karakter aroma dengan penjelasan yang mudah dipahami."* |

---

## 7. Model Bisnis, Harga & Rencana Peluncuran

### 7.1 Model Bisnis & Struktur Harga
1. **Freemium Subscription:**
   - **Scentara Free (`Gratis`):** Akses terhadap pengalaman dasar rekomendasi parfum harian dan fitur inti MVP untuk mendorong adopsi awal.
   - **Scentara Pro (`Rp100.000 / tahun`):** Langganan tahunan (setara ±Rp8.333/bulan, ditagih per tahun) dengan manfaat tambahan bagi pengguna aktif/kolektor.
2. **Affiliate Partnership (`Komisi 5–10%`):**
   - Kemitraan dengan merek parfum lokal dan penjual *decant*/botol penuh melalui tautan afiliasi atau kode *referral* yang terlacak, tanpa sistem *marketplace* di dalam aplikasi.
   - Informasi/tautan afiliasi **dipisahkan** dari logika rekomendasi utama agar rekomendasi tetap objektif berdasarkan koleksi pribadi pengguna.

### 7.2 Strategi Distribusi (*Campus-First Launch*)
- **Kanal Utama:** Instagram (*carousel, Reels, teaser*), TikTok (konten edukasi *kelas ber-AC vs outdoor* & simulasi app), Komunitas Mahasiswa UI & grup angkatan, WhatsApp & LINE (*word of mouth*), serta *Micro-Influencer* kampus.
- **Aktivitas Awal (8 Minggu Q1):** Persiapan MVP (Minggu 1–3) → *Beta Testing* 20–30 mahasiswa UI & *Pre-Launch Campaign* (Minggu 4–6) → Perbaikan MVP (Minggu 6) → *Limited Campus Launch* & kolaborasi kreator (Minggu 7–8).

### 7.3 Roadmap & Target KPI Peluncuran (Q1–Q4, per fase 2 bulan)

| Fase | Periode | Fokus Utama | Target KPI |
| :--- | :--- | :--- | :--- |
| **Q1: Market Penetration** | Bulan 1–2 | Validasi manfaat MVP & akuisisi mahasiswa UI | • ≥ 500 pengguna terdaftar<br>• ≥ 2.000 jangkauan promosi<br>• ≥ 15 *feedback* dapat ditindaklanjuti |
| **Q2: Engagement** | Bulan 3–4 | Menjadikan Scentara bagian rutinitas harian | • ≥ 50% pengguna terdaftar aktif<br>• ≥ 60% pengguna aktif pakai rekomendasi ≥1×/minggu<br>• ≥ 70% *feedback* positif |
| **Q3: Monetization** | Bulan 5–6 | Validasi *Scentara Pro* & afiliasi | • ≥ 5% konversi Free ke Pro<br>• ≥ 2 mitra afiliasi aktif<br>• ≥ 15 transaksi afiliasi |
| **Q4: Market Expansion & Optimization** | Bulan 7–8 | Ekspansi, retensi & optimalisasi fitur Pro | • ≥ 2.000 pengguna terdaftar kumulatif<br>• ≥ 800 pengguna aktif<br>• ≥ 60% retensi 30 hari<br>• ≥ 70% pengguna Pro aktif<br>• ≥ 80% kepuasan pengguna |

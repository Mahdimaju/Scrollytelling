# Design System & UI/UX Specification
## Menjelajah Atap Nusantara — 3D Scrollytelling 7 Summits Indonesia

**Versi:** 1.0  
**Arah Estetika:** *Editorial Cartography & Atmospheric Expedition*  
**Prinsip Utama:** Anti-generik, mengutamakan kanvas 3D sebagai panggung utama, tipografi berkarakter majalah ekspedisi, dan antarmuka (*HUD*) yang terinspirasi dari peta topografi serta instrumen pendakian.

---

## 1. Filosofi Desain (Anti-Slop Principles)

Agar website ini terasa seperti pameran museum digital kelas dunia (bukan template SaaS biasa), seluruh keputusan visual wajib mengikuti aturan berikut:
1. **Kanvas 3D adalah Raja (Canvas-First):** Tidak ada *card* raksasa buram yang menutupi siluet gunung. Teks dan elemen UI diletakkan di area *negative space* (kiri/kanan tepi layar) dengan gradasi gelap halus (*scrim*) agar keterbacaan tetap tinggi tanpa mengganggu visual 3D.
2. **Tanpa Warna Generik AI:** Dilarang menggunakan gradasi ungu-biru neon atau *glassmorphism* berlebihan. Seluruh palet diambil dari warna alam Nusantara: batu basal vulkanik, kabut pagi, lumut hutan montane, tanah kaldera, dan emas matahari terbit (*golden hour*).
3. **Presisi Kartografi:** Garis tipis `1px` (*hairline borders*), garis putus-putus kontur, dan angka monospasi untuk elevasi (`mdpl`) serta koordinat geografis memberikan nuansa ilmiah sekaligus petualangan.
4. **Ritme Editorial:** Kontras kuat antara judul besar berjenis *Serif* yang puitis dengan data teknis berjenis *Monospace* yang presisi.

---

## 2. Sistem Warna (Atmospheric Color Tokens)

Sistem warna dirancang menggunakan mode gelap (*Dark-First*) agar kontras dengan pencahayaan 3D, kabut atmosfer, dan langit dinamis.

### A. Warna Dasar (Surface & Ink)
| Token | Hex | Penggunaan |
| :--- | :--- | :--- |
| `--bg-obsidian` | `#0C0F0E` | Latar belakang utama kanvas, *loading screen*, dan transisi halaman. |
| `--bg-basalt` | `#151A18` | Panel samping (drawer flora/fauna), modal kuis, dan latar Admin CMS. |
| `--surface-elevated` | `#1E2522` | Elemen interaktif (*hover state*, tombol sekunder, kartu perbandingan). |
| `--border-hairline` | `rgba(244, 245, 240, 0.12)` | Garis pemisah tipis bergaya peta topografi. |
| `--text-mist` | `#F4F5F0` | Teks utama (putih hangat seperti kabut, tidak menyilaukan). |
| `--text-stone` | `#9CA6A0` | Teks sekunder, label koordinat, keterangan gambar. |

### B. Warna Aksen Alam (Semantic Accents)
| Token | Hex | Penggunaan |
| :--- | :--- | :--- |
| `--accent-sunrise` | `#D9A05B` | Aksen utama: indikator puncak aktif, garis altimeter, tombol CTA primer. |
| `--accent-caldera` | `#C85A3A` | Indikator gunung tipe **Vulkanik**, status bahaya/peringatan, penanda kawah. |
| `--accent-moss` | `#4A705B` | Indikator gunung tipe **Non-Vulkanik**, zona hutan hujan, jawaban kuis benar. |
| `--accent-alpine` | `#7DA2B8` | Indikator zona alpin/salju abadi (Carstensz) dan elemen air/danau kawah. |

---

## 3. Sistem Tipografi

Kombinasi 3 jenis huruf (*Typeface*) yang memisahkan antara **emosi cerita**, **keterbacaan narasi**, dan **presisi data geografis**.

1. **Display / Judul Gunung & Chapter:** `Instrument Serif` atau `Cormorant Garamond`
   * *Karakter:* Elegan, megah, bernuansa dokumenter alam.
   * *Ukuran:* Hero `clamp(3.5rem, 8vw, 7.5rem)` (`line-height: 0.95`, `letter-spacing: -0.02em`).
2. **Body / Narasi Ekosistem & UI:** `Plus Jakarta Sans`
   * *Karakter:* Modern, bersih, sangat nyaman dibaca dalam Bahasa Indonesia di layar desktop maupun mobile.
   * *Ukuran:* Narasi `1rem` – `1.125rem` (`line-height: 1.65`, lebar maksimal `42ch` agar mata tidak lelah).
3. **Data Teknis / Altimeter / Koordinat:** `JetBrains Mono`
   * *Karakter:* Presisi, teknis, mendukung `font-variant-numeric: tabular-nums` agar angka ketinggian tidak "bergetar" saat berubah cepat ketika di-scroll.
   * *Ukuran:* `0.75rem` – `0.875rem` (`letter-spacing: 0.08em`, *uppercase*).

---

## 4. Tata Letak & Anatomi Layar (Screen Blueprints)

### 4.1. Halaman Utama (Landing & Peta 3D Nusantara)
* **Layout:** 100% *viewport* (`100vw x 100vh`) tanpa *scrollbar* yang kaku di awal.
* **Visual Utama:** Siluet 3D kepulauan Indonesia dengan 7 titik elevasi bercahaya (`--accent-sunrise`).
* **Navigasi 7 Summits (Bawah / Samping):** Strip horizontal minimalis berisi 7 nama gunung dan ketinggiannya. Saat di-*hover*, kamera 3D perlahan menyorot lokasi pulau gunung tersebut dan menampilkan garis kontur mini.
* **Top Bar:** Logo tipografi *Menjelajah Atap Nusantara* (kiri), tombol `Bandingkan 7 Puncak` dan tombol `Audio: OFF/ON` (kanan).

### 4.2. Halaman Full 3D Scrollytelling (Inti Pengalaman)
Menggunakan arsitektur **Persistent Sticky 3D Canvas** (layer belakang `z-0`) dengan **Floating Editorial HUD** (layer depan `z-10`).

* **HUD Kiri — Live Altimeter Rail (Vertikal):**
  * Garis vertikal tipis di sisi kiri layar dengan penanda zona elevasi (misal: `1.000m`, `2.000m`, `3.000m`, `Puncak`).
  * Angka elevasi aktif (misal: `2.641 MDPL`) bergerak naik secara *real-time* mengikuti progres *scroll*.
  * Pengguna dapat mengklik titik zona di rail ini untuk melompat (*smooth scroll*) langsung ke chapter tersebut.
* **Panel Narasi Asimetris (Kanan/Kiri Bawah):**
  * Tidak menggunakan kotak solid berat. Menggunakan tata letak teks terbuka dengan *subtle radial backdrop* gelap agar menyatu dengan kabut 3D.
  * Setiap *Altitude Zone* menampilkan: Nomor Chapter (`02 / ZONA SABANA`), Judul Serif, 1 paragraf narasi padat, dan **Chip Flora & Fauna Interaktif** (misal: `[+] Edelweiss Jawa`, `[+] Elang Jawa`).
* **Drawer Flora & Fauna (On-Click):**
  * Mengklik chip flora/fauna akan membuka *slide-over panel* elegan dari sisi kanan berisi foto resolusi tinggi, nama ilmiah (latin), status konservasi, dan fakta unik—tanpa me-reset posisi *scroll*.
* **HUD Bawah — Mode Eksplorasi Bebas (Free Explore Toggle):**
  * Tombol kapsul minimalis: `Jelajah Bebas 3D` (ikon orbit).
  * Saat aktif: Panel narasi memudar (*fade out*), kursor berubah menjadi *grab*, dan pengguna bebas memutar/zoom gunung 360°. Tombol berubah menjadi `Kembali ke Cerita`.

### 4.3. Mode Perbandingan Skala 3D (7 Summits Scale Comparison)
* **Visual Utama:** Ketujuh model 3D gunung berjajar rapi di atas bidang datar (*grid* kartografi) dengan garis referensi ketinggian horizontal transparan setiap 1.000 meter.
* **Kontrol Atas (Floating Toolbar):**
  * Sortir: `Tertinggi`, `Barat ke Timur`, `Vulkanik vs Non-Vulkanik`.
  * Toggle: `Tampilkan Garis Elevasi`, `Tampilkan Label Puncak`.
* **Interaksi:** Klik salah satu gunung untuk memfokuskan kamera ke gunung tersebut, memunculkan kartu ringkasan perbandingan, dan tombol `Masuk ke Ekspedisi 3D →`.

### 4.4. Kuis Mini & Kartu Ekspedisi (Shareable Badge)
* Ditempatkan sebagai penutup di puncak gunung (*Summit Chapter*).
* **Tampilan Kuis:** 1 pertanyaan per layar dengan transisi geser halus, pilihan jawaban bergaya kartu *hairline*, dan penjelasan edukatif instan setelah menjawab.
* **Hasil Akhir (Expedition Stamp):** Menampilkan kartu vertikal rasio `4:5` (siap Instagram Story/Feed) bergaya **Paspor Pendakian** berisi siluet topografi gunung, nama puncak, ketinggian, skor kuis, dan tombol `Unduh Kartu (PNG)`.

### 4.5. Admin CMS Dashboard
* Berbeda dengan halaman publik yang sinematik, Admin CMS mengutamakan **kepadatan informasi dan efisiensi kerja** menggunakan komponen `shadcn/ui` dengan palet warna `--bg-basalt`.
* **Fitur UX Khusus — Visual 3D Camera Picker:**
  * Di halaman edit *Altitude Zone*, admin tidak perlu menebak angka koordinat `camPosX, Y, Z` secara manual.
  * Tersedia *mini-viewport 3D* interaktif: admin cukup memutar dan mengarahkan kamera ke sudut gunung yang diinginkan, lalu klik tombol **`Tangkap Posisi Kamera`** untuk mengisi koordinat otomatis ke formulir.

---

## 5. Bahasa Gerak & Interaksi (Motion & Micro-Interactions)

* **Scroll Engine:** Menggunakan **Lenis** (`lerp: 0.08`) agar guliran terasa berat, sinematik, dan tidak patah-patah saat menggerakkan kamera 3D.
* **Transisi Teks:** Teks narasi masuk dengan animasi `opacity: 0 -> 1` dan `translateY(24px -> 0)` menggunakan kurva *easing* `cubic-bezier(0.22, 1, 0.36, 1)` (cepat di awal, mendarat sangat lembut).
* **Loading Screen (Topographic Preloader):** Saat file `.glb` (2–5 MB) sedang diunduh, tampilkan animasi garis kontur gunung yang tergambar perlahan disertai persentase angka monospasi (`MEMUAT TOPOGRAFI RINJANI — 74%`) dan 1 fakta singkat gunung tersebut.
* **Transisi Antar Halaman:** Efek *fade-to-obsidian* singkat (`400ms`) agar proses *unmount* memori GPU WebGL tidak terlihat berkedip (*flicker*).

---

## 6. Responsivitas & Aksesibilitas

### A. Adaptasi Mobile (< 768px)
* **Altimeter:** Berpindah dari rail vertikal kiri menjadi **bar horizontal tipis di bagian atas** layar agar tidak memakan lebar kanvas 3D.
* **Narasi:** Muncul dari bagian bawah layar (*bottom sheet* transparan) sehingga 60% bagian atas layar tetap menampilkan model 3D gunung secara utuh.
* **Perbandingan 3D:** Menggunakan gestur *horizontal swipe* untuk menggeser fokus dari satu gunung ke gunung lain.

### B. Aksesibilitas (a11y)
* **Kontras Teks:** Seluruh teks narasi wajib memenuhi standar **WCAG AA (rasio kontras ≥ 4.5:1)** terhadap latar belakang 3D menggunakan *gradient scrim* dinamis.
* **Reduced Motion:** Jika pengguna mengaktifkan `prefers-reduced-motion` di sistem operasinya, animasi kamera *fly-through* yang intens diubah menjadi transisi *cross-fade* sudut pandang statis.
* **Navigasi Keyboard:** Seluruh kontrol (lompat zona, buka flora/fauna, kuis) dapat diakses penuh menggunakan tombol `Tab`, `Enter`, dan panah.
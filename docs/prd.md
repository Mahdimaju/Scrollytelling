# Product Requirements Document (PRD) & Technical Plan
## Menjelajah Atap Nusantara: 3D Scrollytelling 7 Summits Indonesia

**Versi:** 1.0  
**Tanggal:** Desember 2026  
**Status:** Draft Final (Siap Pengembangan)  
**Target Rilis MVP:** 8 Minggu  

---

## 1. Ringkasan Eksekutif (Executive Summary)

**Menjelajah Atap Nusantara** adalah platform web edukasi interaktif berbasis *3D Scrollytelling* yang membawa pengguna menjelajahi **7 Puncak Tertinggi di Indonesia (7 Summits of Indonesia)**:
1. **Puncak Jaya / Carstensz Pyramid** (Papua — 4.884 mdpl)
2. **Gunung Kerinci** (Sumatra — 3.805 mdpl)
3. **Gunung Rinjani** (Nusa Tenggara — 3.726 mdpl)
4. **Gunung Semeru** (Jawa — 3.676 mdpl)
5. **Gunung Latimojong / Rantemario** (Sulawesi — 3.478 mdpl)
6. **Gunung Binaiya** (Maluku — 3.027 mdpl)
7. **Gunung Bukit Raya** (Kalimantan — 2.278 mdpl)

Berbeda dengan artikel geografis biasa, **setiap gunung memiliki pengalaman *Full 3D Scrollytelling* tersendiri**. Saat pengguna menggulir (*scroll*) halaman, kamera 3D akan terbang menyusuri kontur gunung, menembus lapisan awan, dan berhenti di setiap zona elevasi untuk menampilkan narasi ekosistem (flora, fauna, geologi, dan budaya lokal). Selain itu, tersedia mode **Perbandingan Skala 3D** untuk melihat ketujuh gunung secara berdampingan dalam skala ketinggian nyata.

---

## 2. Target Pengguna & Role

### A. Pengunjung Publik (Tanpa Login)
* **Profil:** Pelajar, mahasiswa, pendaki gunung, pecinta alam, dan masyarakat umum.
* **Tujuan:** Belajar geografi & ekosistem gunung Indonesia secara visual, membandingkan ketinggian 7 Summits, dan menguji pemahaman lewat kuis singkat.

### B. Admin / Content Manager (Memerlukan Login)
* **Profil:** Pengelola platform / tim edukasi.
* **Tujuan:** Mengelola data 7 gunung, menyunting narasi per zona ketinggian (*altitude zones*), mengunggah/memperbarui model 3D (`.glb`), mengatur koordinat kamera (*camera keyframes*), dan mengelola soal kuis tanpa harus menyentuh kode sumber.

---

## 3. Fitur Utama (Functional Requirements)

### 3.1. Halaman Utama (Landing & Nusantara 3D Globe/Map)
* **Hero Scrollytelling:** Animasi pembuka sinematik menampilkan siluet 3D kepulauan Indonesia dengan 7 titik lokasi puncak yang menyala.
* **Navigasi 7 Summits:** Daftar interaktif 7 gunung yang menampilkan nama, pulau, ketinggian (mdpl), dan pratinjau singkat. Mengklik salah satu gunung akan membawa pengguna masuk ke halaman *Full 3D Scrollytelling* gunung tersebut.

### 3.2. Full 3D Scrollytelling per Gunung (7 Gunung)
Setiap halaman gunung memiliki fitur berikut:
* **Scroll-Driven Camera Choreography:** Gerakan kamera 3D (orbit, *fly-through*, *zoom-in* ke kawah/puncak) yang tersinkronisasi penuh dengan posisi *scroll* pengguna.
* **Altitude Zones (Lapisan Ekosistem):** Saat *scroll* melewati ketinggian tertentu (misal: Hutan Hujan Tropis -> Hutan Montane -> Sabana -> Zona Alpin/Puncak), panel narasi muncul dengan mulus menampilkan:
  * Elevasi saat ini (indikator angka berjalan / *live altimeter*).
  * Flora & fauna endemik di zona tersebut.
  * Fakta geologi & cerita budaya/mitologi lokal.
* **Atmosfer Dinamis:** Pencahayaan, kepadatan kabut (*fog*), dan warna langit berubah secara bertahap mengikuti ketinggian (dari rimbun gelap di kaki gunung hingga langit biru cerah/salju di puncak).
* **Free Explore Mode (Toggle):** Pengguna dapat menjeda *scrollytelling* kapan saja untuk memutar, memperbesar (*zoom*), dan mengeksplorasi model 3D gunung secara bebas menggunakan mouse/sentuhan.
* **Audio Ambience (Opsional/Mute by Default):** Suara alam dinamis (suara hutan, angin kencang di puncak) yang dapat dinyalakan/dimatikan.

### 3.3. Mode Perbandingan Skala 3D (7 Summits Scale Comparison)
* Menampilkan ketujuh model 3D gunung secara berdampingan dalam satu kanvas dengan **skala ketinggian proporsional yang akurat** (misal: Carstensz 4.884 mdpl vs Bukit Raya 2.278 mdpl).
* **Filter & Sortir:** Urutkan berdasarkan ketinggian, lokasi (Barat ke Timur), atau tipe gunung (Vulkanik vs Non-Vulkanik).
* **Garis Referensi Ketinggian:** Garis horizontal 3D (1.000m, 2.000m, 3.000m, 4.000m, 5.000m) sebagai pembanding visual.

### 3.4. Kuis Mini Interaktif (Knowledge Check)
* Di akhir halaman setiap gunung (atau sebagai halaman khusus), pengunjung dapat mengikuti kuis singkat (3–5 soal pilihan ganda) terkait gunung yang baru saja dijelajahi.
* Menampilkan skor akhir dan kartu hasil (*shareable badge*) yang bisa diunduh sebagai gambar untuk dibagikan ke media sosial (tanpa perlu login).

### 3.5. Admin Dashboard (CMS)
* **Autentikasi Admin:** Login aman menggunakan email & password (Supabase Auth).
* **Manajemen Gunung:** CRUD data dasar gunung (nama, ketinggian, pulau, koordinat, deskripsi, file `.glb`).
* **Manajemen Zona & Keyframe Kamera:** Menambah/mengedit urutan *section* scrollytelling, teks narasi, gambar flora/fauna, serta koordinat posisi kamera 3D (`posX, posY, posZ, targetX, targetY, targetZ`) untuk setiap *chapter*.
* **Manajemen Kuis:** CRUD pertanyaan, pilihan jawaban, dan penjelasan singkat.

---

## 4. Arsitektur Teknis & Tech Stack

| Lapisan | Teknologi | Alasan Pemilihan |
| :--- | :--- | :--- |
| **Framework Frontend & Backend** | **Next.js 15+ (App Router)** + **TypeScript** | Mendukung SSR/SSG untuk SEO halaman edukasi, API Routes/Server Actions, dan performa optimal. |
| **Styling & UI** | **Tailwind CSS** + **shadcn/ui** | Pengembangan UI cepat, konsisten, responsif, dan mudah untuk membangun dashboard Admin. |
| **3D Engine** | **React Three Fiber (R3F)** + **Three.js** + **@react-three/drei** | Integrasi deklaratif dengan React, mendukung manajemen memori (dispose) saat berpindah antar 7 model gunung. |
| **Animasi & Scroll** | **GSAP (ScrollTrigger)** + **Lenis** | *Smooth scrolling* kelas atas dan sinkronisasi presisi antara *scroll progress* dengan posisi kamera 3D. |
| **Database & ORM** | **PostgreSQL (Supabase)** + **Prisma ORM** | Relasional, terstruktur untuk data gunung/zona/kuis, dan *type-safe* dengan TypeScript. |
| **Autentikasi & Storage** | **Supabase Auth** & **Supabase Storage (CDN)** | Praktis untuk login Admin serta penyimpanan file aset 3D (`.glb`) dan gambar flora/fauna. |
| **Deployment** | **Vercel** | Integrasi mulus dengan Next.js dan Edge Caching global. |

---

## 5. Desain Database (Skema Prisma)

```prisma
// schema.prisma

model Mountain {
  id              String         @id @default(cuid())
  slug            String         @unique // contoh: "rinjani", "carstensz"
  name            String
  island          String
  province        String
  elevationMeters Int
  mountainType    String         // "Vulkanik" | "Non-Vulkanik"
  summary         String         @db.Text
  modelUrl        String         // URL file .glb (Draco compressed)
  thumbnailUrl    String
  scaleFactor     Float          @default(1.0) // Untuk mode perbandingan 3D
  isPublished     Boolean        @default(false)
  orderIndex      Int            @default(0)
  
  zones           AltitudeZone[]
  quizzes         QuizQuestion[]
  
  createdAt       DateTime       @default(now())
  updatedAt       DateTime       @updatedAt
}

model AltitudeZone {
  id              String   @id @default(cuid())
  mountainId      String
  mountain        Mountain @relation(fields: [mountainId], references: [id], onDelete: Cascade)
  
  orderIndex      Int      // Urutan chapter scrollytelling (1, 2, 3...)
  title           String   // contoh: "Zona Sabana & Pelawangan"
  elevationRange  String   // contoh: "2.000 - 2.600 mdpl"
  narrative       String   @db.Text
  floraFauna      Json     // Array of { name, type, description, imageUrl }
  
  // Koordinat Kamera 3D untuk GSAP ScrollTrigger
  camPosX         Float
  camPosY         Float
  camPosZ         Float
  camTargetX      Float
  camTargetY      Float
  camTargetZ      Float
  fogColor        String   @default("#ffffff")
  fogDensity      Float    @default(0.01)

  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
}

model QuizQuestion {
  id            String   @id @default(cuid())
  mountainId    String
  mountain      Mountain @relation(fields: [mountainId], references: [id], onDelete: Cascade)
  
  question      String
  options       Json     // Array of string ["A", "B", "C", "D"]
  correctIndex  Int
  explanation   String   @db.Text
}
```

---

## 6. Spesifikasi API & Endpoints

Sebagian besar pengambilan data publik memanfaatkan **Next.js Server Components** (dengan *caching* / ISR), sementara mutasi Admin menggunakan **Next.js Server Actions** atau REST API berikut:

* **Publik (Read-Only):**
  * `GET /api/mountains` — Mengambil daftar 7 gunung yang berstatus `isPublished: true`.
  * `GET /api/mountains/[slug]` — Mengambil detail lengkap 1 gunung beserta `zones` (terurut) dan `quizzes`.
  * `GET /api/compare` — Mengambil data ringan (nama, elevasi, `modelUrl`, `scaleFactor`) untuk mode Perbandingan 3D.
* **Admin (Dilindungi Middleware Supabase Auth):**
  * `POST /api/admin/mountains` & `PATCH /api/admin/mountains/[id]` — Tambah/edit gunung.
  * `POST /api/admin/zones` & `PATCH /api/admin/zones/[id]` — Tambah/edit zona & koordinat kamera 3D.
  * `POST /api/admin/upload` — Menghasilkan *signed URL* untuk mengunggah file `.glb` atau gambar ke Supabase Storage.
  * `POST /api/admin/quizzes` — Kelola soal kuis.

---

## 7. Pipeline Aset 3D & Strategi Optimasi Performa

Karena **seluruh 7 gunung memiliki model Full 3D**, performa browser (terutama di perangkat *mobile* dan laptop spesifikasi menengah) adalah prioritas kritis.

### 7.1. Alur Pembuatan Aset 3D
1. **Akuisisi Data DEM:** Unduh data kontur asli (*Digital Elevation Model*) tiap gunung dari OpenTopography / DEMNAS (Badan Informasi Geospasial).
2. **Pemodelan di Blender:** Konversi DEM menjadi *mesh 3D*, lakukan *decimation* (reduksi poligon agar tetap detail namun ringan, target **30k–60k triangles** per gunung), dan terapkan tekstur satelit + *baked lighting* (Ambient Occlusion).
3. **Kompresi Wajib:** Ekspor ke format `.glb` menggunakan **Draco Mesh Compression** dan tekstur **WebP/KTX2**. Target ukuran file akhir: **2 MB – 5 MB per gunung**.

### 7.2. Optimasi di Browser
* **Lazy Loading & Unmounting:** Hanya memuat model `.glb` gunung yang sedang dibuka. Saat berpindah gunung, memori GPU (*geometry, material, texture*) dari gunung sebelumnya wajib dibersihkan (`dispose()`).
* **LOD (Level of Detail) untuk Mode Perbandingan:** Pada halaman *7 Summits Scale Comparison*, gunakan versi *low-poly* (< 1 MB per gunung) agar ketujuhnya dapat dirender bersamaan dengan stabil di 60 FPS.
* **Adaptive DPR & Mobile Fallback:** Gunakan `<Canvas dpr={[1, 2]}>` dan turunkan resolusi bayangan (*shadows*) secara otomatis pada perangkat *mobile*.

---

## 8. Rencana Pengembangan (Roadmap 8 Minggu)

| Minggu | Fase | Target Deliverables |
| :--- | :--- | :--- |
| **Minggu 1** | **Setup & Desain** | Inisialisasi Next.js, Tailwind, Supabase, Prisma. Wireframe UI, desain sistem, dan skema database. |
| **Minggu 2** | **Pipeline Aset 3D (Batch 1)** | Pengolahan data DEM -> Blender -> `.glb` (Draco) untuk 3 gunung pertama (Rinjani, Semeru, Carstensz). |
| **Minggu 3** | **Core 3D Scrollytelling Engine** | Membangun komponen R3F + GSAP ScrollTrigger + Lenis. Sinkronisasi *scroll* ke kamera 3D, *live altimeter*, dan mode *Free Explore*. |
| **Minggu 4** | **Pipeline Aset 3D (Batch 2)** | Pengolahan aset `.glb` untuk 4 gunung sisanya (Kerinci, Latimojong, Binaiya, Bukit Raya) + versi *low-poly* untuk perbandingan. |
| **Minggu 5** | **Landing, Perbandingan 3D & Kuis** | Membangun halaman Landing Nusantara, fitur *7 Summits Scale Comparison*, dan fitur Kuis Mini + *Shareable Card*. |
| **Minggu 6** | **Admin CMS** | Implementasi Supabase Auth, Dashboard Admin CRUD gunung, zona ekosistem, input koordinat kamera, dan upload aset `.glb`. |
| **Minggu 7** | **Integrasi Konten & Polishing** | Input seluruh narasi edukasi 7 gunung, penyesuaian *keyframe* kamera tiap gunung, penambahan *audio ambience* & transisi halus. |
| **Minggu 8** | **Optimasi, Testing & Launch** | Audit performa (Lighthouse, FPS di mobile/desktop), perbaikan *bug*, pengujian lintas browser, dan *deployment* ke Vercel. |

---

## 9. Metrik Keberhasilan (KPIs)
* **Performa Teknis:** Waktu muat awal (*First Contentful Paint*) < 2 detik; model 3D gunung tampil < 4 detik pada koneksi 4G; animasi berjalan stabil minimal **30–60 FPS**.
* **Keterlibatan Pengguna (Engagement):** Rata-rata durasi kunjungan > 3 menit per gunung; tingkat penyelesaian *scroll* hingga puncak (*Scroll Completion Rate*) > 60%.
* **Edukasi:** Tingkat partisipasi pengguna pada Kuis Mini > 40% dari total pengunjung halaman gunung.
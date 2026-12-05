import type { Mountain } from "@/lib/types";

export const SEED_MOUNTAINS: Mountain[] = [
  {
    id: "mnt-carstensz",
    slug: "carstensz",
    name: "Puncak Jaya",
    localTitle: "Carstensz Pyramid (Nemangkawi)",
    island: "Papua",
    province: "Papua Tengah",
    elevationMeters: 4884,
    mountainType: "Non-Vulkanik",
    themeSeed: "alpine",
    terrainProfile: "carstensz",
    coordinates: {
      lat: -4.0833,
      lng: 137.1833,
      label: "4°05' LS, 137°11' BT",
    },
    mapPosition: [6.05, 0.35],
    westToEastOrder: 7,
    preloaderFact:
      "Puncak Jaya tersusun dari batu gamping laut purba yang terangkat akibat tumbukan Lempeng Indo-Australia dan Lempeng Pasifik.",
    summary:
      "Titik tertinggi di Indonesia dan Oseania dengan dinding batu gamping tajam di Pegunungan Sudirman serta sisa gletser tropis langka di khatulistiwa.",
    modelUrl: "",
    thumbnailUrl: "",
    scaleFactor: 1.0,
    isPublished: true,
    orderIndex: 1,
    updatedAt: "2026-12-01T00:00:00.000Z",
    zones: [
      {
        id: "carstensz-z1",
        mountainId: "mnt-carstensz",
        orderIndex: 1,
        title: "Hutan Hujan Pegunungan Bawah",
        elevationRange: "1.800 - 2.800 mdpl",
        minMeters: 1800,
        maxMeters: 2800,
        narrative:
          "Lembah lembap di sekitar Sugapa dan Lembah Kuning diselimuti tajuk pohon Nothofagus serta pakis pohon raksasa. Curah hujan tahunan di lereng selatan Sudirman tinggi hampir sepanjang tahun, menjaga lumut tebal tetap basah di setiap batang kayu.",
        geologyNote:
          "Lapisan sedimen klastik dan gamping Formasi New Guinea membentuk jurang dalam yang dipahat aliran sungai berarus deras.",
        cultureNote:
          "Masyarakat Suku Amungme menyebut pegunungan ini Nemangkawi dan memandangnya sebagai ruang sakral yang menjaga keseimbangan tanah adat.",
        floraFauna: [
          {
            id: "ff-carstensz-1",
            name: "Nothofagus Papua",
            scientificName: "Nothofagus grandis",
            type: "Flora",
            conservationStatus: "Risiko Rendah (LC)",
            elevationBand: "1.800 - 2.700 mdpl",
            description:
              "Pohon berdaun kecil rapat yang mendominasi hutan berkabut pegunungan tengah Papua hingga ketinggian 30 meter.",
            uniqueFact:
              "Genus Nothofagus adalah bukti peninggalan flora benua purba Gondwana yang bertahan di Papua dan Selandia Baru.",
            motif: "fern",
          },
          {
            id: "ff-carstensz-2",
            name: "Cenderawasih Paruh Sabit",
            scientificName: "Epimachus fastosus",
            type: "Fauna",
            conservationStatus: "Risiko Rendah (LC)",
            elevationBand: "1.800 - 2.550 mdpl",
            description:
              "Burung hutan pegunungan dengan paruh melengkung panjang yang memakan buah hutan dan serangga di bawah kulit kayu.",
            uniqueFact:
              "Pejantannya memekik dengan suara seperti ketukan keras yang terdengar hingga ratusan meter di lembah berkabut.",
            motif: "bird",
          },
        ],
        camPosX: 7.4,
        camPosY: 2.3,
        camPosZ: 8.2,
        camTargetX: 0,
        camTargetY: 1.2,
        camTargetZ: 0,
        fogColor: "#162624",
        fogDensity: 0.038,
        skyTopColor: "#14262c",
        skyBottomColor: "#243b38",
        sunIntensity: 0.95,
      },
      {
        id: "carstensz-z2",
        mountainId: "mnt-carstensz",
        orderIndex: 2,
        title: "Hutan Lumut dan Subalpin",
        elevationRange: "2.800 - 3.800 mdpl",
        minMeters: 2800,
        maxMeters: 3800,
        narrative:
          "Di atas 3.000 meter, pepohonan tumbuh kerdil dan terpuntir oleh angin dingin. Lantai tanahnya berubah menjadi rawa gambut pegunungan yang ditumbuhi pandan gunung dan semak Rhododendron beraneka warna.",
        geologyNote:
          "Bekas erosi glasial zaman es Pleistosen meninggalkan lembah berbentuk huruf U serta danau-danau kecil di cekungan batu.",
        cultureNote:
          "Jalur tradisional melintasi punggungan subalpin menuntut pemandu lokal yang memahami perubahan kabut mendadak pada siang hari.",
        floraFauna: [
          {
            id: "ff-carstensz-3",
            name: "Pandan Gunung Papua",
            scientificName: "Pandanus julianettii",
            type: "Flora",
            conservationStatus: "Belum Dievaluasi (NE)",
            elevationBand: "2.500 - 3.300 mdpl",
            description:
              "Pandan tinggi berbatang kokoh dengan buah besar kaya minyak nabati yang menjadi sumber pangan tradisional pegunungan tengah.",
            uniqueFact:
              "Masyarakat dataran tinggi Papua mengeringkan dan mengasapi bijinya di atas perapian agar dapat disimpan berbulan-bulan.",
            motif: "orchid",
          },
          {
            id: "ff-carstensz-4",
            name: "Kuskus Gunung",
            scientificName: "Phalanger carmelitae",
            type: "Fauna",
            conservationStatus: "Risiko Rendah (LC)",
            elevationBand: "2.400 - 3.600 mdpl",
            description:
              "Marsupial nokturnal berbulu cokelat tebal yang melindungi tubuhnya dari suhu mendekati titik beku pada malam hari.",
            uniqueFact:
              "Ekornya yang panjang bersifat prehensil sehingga berfungsi seperti tangan kelima saat memanjat dahan basah berlumut.",
            motif: "cuscus",
          },
        ],
        camPosX: 6.2,
        camPosY: 4.1,
        camPosZ: 5.4,
        camTargetX: 0,
        camTargetY: 2.8,
        camTargetZ: 0,
        fogColor: "#243742",
        fogDensity: 0.028,
        skyTopColor: "#1a2f42",
        skyBottomColor: "#395261",
        sunIntensity: 1.15,
      },
      {
        id: "carstensz-z3",
        mountainId: "mnt-carstensz",
        orderIndex: 3,
        title: "Lembah Danau dan Tundra Batu",
        elevationRange: "3.800 - 4.400 mdpl",
        minMeters: 3800,
        maxMeters: 4400,
        narrative:
          "Batas pepohonan berakhir sepenuhnya di Lembah Danau-danau (Base Camp). Hamparan rumput tussock, lumut kerak kuning, dan batu gamping tajam menggantikan vegetasi hijau, sementara hujan es ringan kerap turun sore hari.",
        geologyNote:
          "Pelarutan batu gamping oleh air hujan dingin membentuk celah karst tajam (karren) yang mengharuskan pendaki melangkah cermat.",
        cultureNote:
          "Penjelajah Belanda Jan Carstensz pertama kali mencatat pantulan putih es di puncak pegunungan ini dari laut selatan pada tahun 1623.",
        floraFauna: [
          {
            id: "ff-carstensz-5",
            name: "Lumut Kerak Alpin",
            scientificName: "Thamnolia vermicularis",
            type: "Flora",
            conservationStatus: "Risiko Rendah (LC)",
            elevationBand: "3.900 - 4.600 mdpl",
            description:
              "Lumut kerak berbentuk jarum pucat yang tumbuh lambat langsung di atas permukaan batu gamping terbuka.",
            uniqueFact:
              "Laju pertumbuhannya hanya beberapa milimeter per dekade karena radiasi ultraviolet tinggi dan suhu malam di bawah nol.",
            motif: "moss",
          },
        ],
        camPosX: -4.8,
        camPosY: 5.5,
        camPosZ: 4.6,
        camTargetX: 0,
        camTargetY: 4.0,
        camTargetZ: 0,
        fogColor: "#466375",
        fogDensity: 0.018,
        skyTopColor: "#1d3d5c",
        skyBottomColor: "#638499",
        sunIntensity: 1.35,
      },
      {
        id: "carstensz-z4",
        mountainId: "mnt-carstensz",
        orderIndex: 4,
        title: "Dinding Gamping dan Puncak Piramida",
        elevationRange: "4.400 - 4.884 mdpl",
        minMeters: 4400,
        maxMeters: 4884,
        narrative:
          "Dinding utara setinggi ratusan meter menuntut teknik panjat tebing penuh hingga melintasi lintasan tali Tyrolean menuju puncak sempit 4.884 mdpl. Udara tipis dan lapisan es musiman menyelimuti punggungan tertinggi di Nusantara.",
        geologyNote:
          "Meski tingginya mendekati 5.000 meter, Puncak Jaya bukan gunung berapi melainkan pegunungan lipatan tektonik batu gamping murni.",
        cultureNote:
          "Puncak ini menjadi satu-satunya wakil Indonesia dalam daftar Seven Summits dunia versi Messner untuk benua Oseania.",
        floraFauna: [
          {
            id: "ff-carstensz-6",
            name: "Anis Gunung Papua",
            scientificName: "Turdus poliocephalus",
            type: "Fauna",
            conservationStatus: "Risiko Rendah (LC)",
            elevationBand: "3.600 - 4.500 mdpl",
            description:
              "Burung kecil tangguh yang mampu mencari makan di antara celah batu dingin dekat batas salju.",
            uniqueFact:
              "Populasinya terisolasi di pulau-pulau langit (sky islands) pegunungan tinggi Nusantara sejak ribuan tahun lalu.",
            motif: "bird",
          },
        ],
        camPosX: 3.1,
        camPosY: 6.4,
        camPosZ: 3.8,
        camTargetX: 0,
        camTargetY: 4.9,
        camTargetZ: 0,
        fogColor: "#759cb5",
        fogDensity: 0.01,
        skyTopColor: "#173c63",
        skyBottomColor: "#8eb3cc",
        sunIntensity: 1.55,
      },
    ],
    quizzes: [
      {
        id: "q-carstensz-1",
        mountainId: "mnt-carstensz",
        question: "Jenis batuan utama yang menyusun dinding terjal Puncak Jaya adalah?",
        options: [
          "Batu gamping (limestone) hasil pengangkatan tektonik",
          "Lava basal cair dari letusan kaldera purba",
          "Batu pasir kuarsa dari endapan sungai",
          "Granit merah yang membeku di dalam kawah aktif",
        ],
        correctIndex: 0,
        explanation:
          "Puncak Jaya adalah gunung non-vulkanik. Tubuhnya tersusun dari batu gamping laut purba yang terangkat akibat tumbukan lempeng tektonik.",
      },
      {
        id: "q-carstensz-2",
        mountainId: "mnt-carstensz",
        question: "Berapakah ketinggian resmi Puncak Jaya (Carstensz Pyramid)?",
        options: ["3.805 mdpl", "4.410 mdpl", "4.884 mdpl", "5.012 mdpl"],
        correctIndex: 2,
        explanation:
          "Puncak Jaya menjulang hingga 4.884 meter di atas permukaan laut, menjadikannya puncak tertinggi di Indonesia dan Oseania.",
      },
      {
        id: "q-carstensz-3",
        mountainId: "mnt-carstensz",
        question: "Apa nama adat Pegunungan Carstensz bagi masyarakat Suku Amungme?",
        options: ["Segara Anak", "Nemangkawi", "Mahameru", "Rantemario"],
        correctIndex: 1,
        explanation:
          "Masyarakat Suku Amungme menyebut puncak bersalju tersebut Nemangkawi dan menghormatinya sebagai wilayah adat yang sakral.",
      },
    ],
  },
  {
    id: "mnt-kerinci",
    slug: "kerinci",
    name: "Gunung Kerinci",
    localTitle: "Puncak Indrapura",
    island: "Sumatra",
    province: "Jambi & Sumatra Barat",
    elevationMeters: 3805,
    mountainType: "Vulkanik",
    themeSeed: "caldera",
    terrainProfile: "kerinci",
    coordinates: {
      lat: -1.697,
      lng: 101.264,
      label: "1°41' LS, 101°15' BT",
    },
    mapPosition: [-4.65, -0.35],
    westToEastOrder: 1,
    preloaderFact:
      "Gunung Kerinci adalah gunung berapi aktif tertinggi di Indonesia dan dikelilingi Taman Nasional Kerinci Seblat.",
    summary:
      "Stratovolkano megah di gugusan Bukit Barisan dengan kawah aktif sedalam ratusan meter serta sabuk hutan hujan Sumatra yang menjadi rumah harimau.",
    modelUrl: "",
    thumbnailUrl: "",
    scaleFactor: 3805 / 4884,
    isPublished: true,
    orderIndex: 2,
    updatedAt: "2026-12-01T00:00:00.000Z",
    zones: [
      {
        id: "kerinci-z1",
        mountainId: "mnt-kerinci",
        orderIndex: 1,
        title: "Hutan Hujan Bukit Barisan",
        elevationRange: "1.600 - 2.200 mdpl",
        minMeters: 1600,
        maxMeters: 2200,
        narrative:
          "Selepas hamparan kebun teh Kayu Aro, jalur pendakian langsung memasuki rimba basah Taman Nasional Kerinci Seblat. Pohon tinggi berakar banir, liana menggantung, dan suara siamang menandai pintu rimba Sumatra.",
        geologyNote:
          "Tanah andosol vulkanik yang subur menopang keragaman vegetasi padat di sepanjang sesar besar Sumatra.",
        cultureNote:
          "Kerinci dikenal sebagai negeri sekepal tanah dari surga dalam pantun adat masyarakat setempat yang hidup berdampingan dengan hutan lindung.",
        floraFauna: [
          {
            id: "ff-kerinci-1",
            name: "Harimau Sumatra",
            scientificName: "Panthera tigris sumatrae",
            type: "Fauna",
            conservationStatus: "Kritis (CR)",
            elevationBand: "1.000 - 2.400 mdpl",
            description:
              "Subspesies harimau terkecil yang masih bertahan di Indonesia dengan corak loreng rapat untuk berkamuflase di semak pegunungan.",
            uniqueFact:
              "Taman Nasional Kerinci Seblat menyimpan salah satu populasi Harimau Sumatra liar terbesar yang tersisa di dunia.",
            motif: "tiger",
          },
          {
            id: "ff-kerinci-2",
            name: "Kantong Semar Gunung",
            scientificName: "Nepenthes inermis",
            type: "Flora",
            conservationStatus: "Risiko Rendah (LC)",
            elevationBand: "1.500 - 2.600 mdpl",
            description:
              "Tumbuhan pemakan serangga endemik Sumatra dengan kantong hijau ramping tanpa bibir lebar.",
            uniqueFact:
              "Cairan di dalam kantongnya sangat kental sehingga mampu menjebak serangga kecil dan membiarkan air hujan meluap keluar.",
            motif: "pitcher",
          },
        ],
        camPosX: 6.8,
        camPosY: 2.1,
        camPosZ: 7.4,
        camTargetX: 0,
        camTargetY: 1.1,
        camTargetZ: 0,
        fogColor: "#18281f",
        fogDensity: 0.036,
        skyTopColor: "#14261f",
        skyBottomColor: "#253d2f",
        sunIntensity: 0.95,
      },
      {
        id: "kerinci-z2",
        mountainId: "mnt-kerinci",
        orderIndex: 2,
        title: "Hutan Montane dan Akar Lumut",
        elevationRange: "2.200 - 2.900 mdpl",
        minMeters: 2200,
        maxMeters: 2900,
        narrative:
          "Jalur menanjak curam melewati lorong tanah liat berlumpur yang dibentuk aliran air hujan, dikenal pendaki sebagai terowongan akar. Kabut tipis hampir selalu menggantung di antara batang pohon berlumut tebal.",
        geologyNote:
          "Endapan piroklastik tua yang melapuk membentuk alur erosi dalam setinggi dua hingga tiga meter di lereng tengah.",
        cultureNote:
          "Masyarakat sekitar mengenal kisah Uhang Pandak, sosok folklor penghuni hutan berkabut Kerinci yang menjadi bagian tradisi lisan.",
        floraFauna: [
          {
            id: "ff-kerinci-3",
            name: "Rangkong Badak",
            scientificName: "Buceros rhinoceros",
            type: "Fauna",
            conservationStatus: "Rentan (VU)",
            elevationBand: "1.400 - 2.400 mdpl",
            description:
              "Burung besar berparuh melengkung cerah yang berperan penting menyebarkan biji buah ara hutan di lereng Bukit Barisan.",
            uniqueFact:
              "Kepakan sayapnya menghasilkan bunyi deru berat yang mudah dikenali meski burungnya tersembunyi di balik kabut tajuk.",
            motif: "hornbill",
          },
        ],
        camPosX: -5.4,
        camPosY: 3.3,
        camPosZ: 5.8,
        camTargetX: 0,
        camTargetY: 2.1,
        camTargetZ: 0,
        fogColor: "#2d3830",
        fogDensity: 0.026,
        skyTopColor: "#21302b",
        skyBottomColor: "#445448",
        sunIntensity: 1.1,
      },
      {
        id: "kerinci-z3",
        mountainId: "mnt-kerinci",
        orderIndex: 3,
        title: "Shelter Tiga dan Batas Vegetasi",
        elevationRange: "2.900 - 3.350 mdpl",
        minMeters: 2900,
        maxMeters: 3350,
        narrative:
          "Hutan berkabut terbuka mendadak di Shelter 3. Semak belukar pendek, pohon Cantigi berdaun kemerahan, dan angin malam dingin membuka pandangan lebar ke arah Danau Gunung Tujuh di sebelah timur.",
        geologyNote:
          "Di atas 3.300 meter, tutupan vegetasi tidak lagi mampu tumbuh karena suhu rendah dan hujan abu vulkanik berkala.",
        cultureNote:
          "Pendaki umumnya mendirikan tenda di Shelter 3 sebelum memulai perjalanan puncak dini hari demi menghindari gas belerang siang.",
        floraFauna: [
          {
            id: "ff-kerinci-4",
            name: "Cantigi Sumatra",
            scientificName: "Vaccinium varingiaefolium",
            type: "Flora",
            conservationStatus: "Risiko Rendah (LC)",
            elevationBand: "2.600 - 3.350 mdpl",
            description:
              "Semak berkayu keras yang tahan terhadap asam belerang, angin kencang, serta tanah vulkanik miskin hara.",
            uniqueFact:
              "Pucuk daun mudanya berwarna merah tembaga berkat pigmen antosianin yang melindunginya dari radiasi sinar matahari pegunungan.",
            motif: "edelweiss",
          },
        ],
        camPosX: 4.5,
        camPosY: 4.2,
        camPosZ: 4.6,
        camTargetX: 0,
        camTargetY: 3.0,
        camTargetZ: 0,
        fogColor: "#4c392d",
        fogDensity: 0.017,
        skyTopColor: "#2b2833",
        skyBottomColor: "#8c5c42",
        sunIntensity: 1.3,
      },
      {
        id: "kerinci-z4",
        mountainId: "mnt-kerinci",
        orderIndex: 4,
        title: "Tugu Yudha dan Bibir Kawah Indrapura",
        elevationRange: "3.350 - 3.805 mdpl",
        minMeters: 3350,
        maxMeters: 3805,
        narrative:
          "Lintasan pasir berkerikil andesit menanjak curam melewati Tugu Yudha menuju bibir kawah terbuka di 3.805 mdpl. Kepulan asap solfatara naik dari cekungan kawah berdiameter sekitar 600 meter di sisi selatan.",
        geologyNote:
          "Kerinci merupakan stratovolkano aktif tipe A dengan dinding kawah curam yang terus memancarkan uap air dan gas belerang.",
        cultureNote:
          "Nama Puncak Indrapura merujuk pada kesultanan pesisir barat Sumatra yang menjadikan siluet puncak ini penanda navigasi sejak berabad lalu.",
        floraFauna: [
          {
            id: "ff-kerinci-5",
            name: "Elang Hitam",
            scientificName: "Ictinaetus malaiensis",
            type: "Fauna",
            conservationStatus: "Risiko Rendah (LC)",
            elevationBand: "1.500 - 3.500 mdpl",
            description:
              "Pemangsa bersayap lebar yang memanfaatkan arus udara hangat (termal) di lereng terbuka untuk melayang tanpa banyak mengepak.",
            uniqueFact:
              "Rentang sayapnya dapat mencapai 1,8 meter, memudahkannya berpatroli menyusuri lereng terjal Kerinci.",
            motif: "eagle",
          },
        ],
        camPosX: 2.8,
        camPosY: 5.0,
        camPosZ: 3.2,
        camTargetX: 0,
        camTargetY: 3.7,
        camTargetZ: 0,
        fogColor: "#754f3a",
        fogDensity: 0.012,
        skyTopColor: "#283854",
        skyBottomColor: "#d99d5e",
        sunIntensity: 1.5,
      },
    ],
    quizzes: [
      {
        id: "q-kerinci-1",
        mountainId: "mnt-kerinci",
        question: "Apa keistimewaan Gunung Kerinci dibandingkan gunung berapi lain di Indonesia?",
        options: [
          "Memiliki gletser permanen di bibir kawah",
          "Merupakan gunung berapi aktif tertinggi di Indonesia",
          "Berada di Pulau Kalimantan bagian utara",
          "Tidak memiliki kawah terbuka di puncaknya",
        ],
        correctIndex: 1,
        explanation:
          "Dengan elevasi 3.805 mdpl, Gunung Kerinci merupakan gunung berapi (stratovolkano) aktif tertinggi di Indonesia.",
      },
      {
        id: "q-kerinci-2",
        mountainId: "mnt-kerinci",
        question: "Kawasan konservasi yang mengelilingi lereng Gunung Kerinci adalah?",
        options: [
          "Taman Nasional Kerinci Seblat",
          "Taman Nasional Lorentz",
          "Taman Nasional Bromo Tengger Semeru",
          "Taman Nasional Manusela",
        ],
        correctIndex: 0,
        explanation:
          "Gunung Kerinci berada di dalam kawasan Taman Nasional Kerinci Seblat yang melindungi ekosistem Bukit Barisan dan Harimau Sumatra.",
      },
      {
        id: "q-kerinci-3",
        mountainId: "mnt-kerinci",
        question: "Mengapa daun muda Cantigi di dekat Shelter 3 berwarna kemerahan?",
        options: [
          "Akibat serangga pemakan daun",
          "Kandungan pigmen antosianin pelindung dari radiasi sinar matahari",
          "Kekurangan air hujan sepanjang tahun",
          "Terbakar oleh aliran lava cair",
        ],
        correctIndex: 1,
        explanation:
          "Pigmen antosianin pada pucuk muda Cantigi bertindak sebagai pelindung alami terhadap radiasi ultraviolet tinggi di ketinggian.",
      },
    ],
  },
  {
    id: "mnt-rinjani",
    slug: "rinjani",
    name: "Gunung Rinjani",
    localTitle: "Dewi Anjani & Kaldera Samalas",
    island: "Nusa Tenggara",
    province: "Nusa Tenggara Barat (Lombok)",
    elevationMeters: 3726,
    mountainType: "Vulkanik",
    themeSeed: "sunrise",
    terrainProfile: "rinjani",
    coordinates: {
      lat: -8.411,
      lng: 116.457,
      label: "8°24' LS, 116°27' BT",
    },
    mapPosition: [-0.05, 1.38],
    westToEastOrder: 3,
    preloaderFact:
      "Kaldera Danau Segara Anak terbentuk dari letusan dahsyat Gunung Samalas pada tahun 1257 yang mendinginkan iklim global.",
    summary:
      "Ikon vulkanik Pulau Lombok dengan bentang sabana Sembalun, kaldera raksasa Danau Segara Anak, kerucut aktif Gunung Barujari, dan punggungan puncak berpasir.",
    modelUrl: "",
    thumbnailUrl: "",
    scaleFactor: 3726 / 4884,
    isPublished: true,
    orderIndex: 3,
    updatedAt: "2026-12-01T00:00:00.000Z",
    zones: [
      {
        id: "rinjani-z1",
        mountainId: "mnt-rinjani",
        orderIndex: 1,
        title: "Padang Sabana Sembalun",
        elevationRange: "1.150 - 2.000 mdpl",
        minMeters: 1150,
        maxMeters: 2000,
        narrative:
          "Dari sisi timur Desa Sembalun, pendakian terbuka langsung pada hamparan padang sabana luas berumput keemasan di musim kemarau. Bukit-bukit bergelombang menanjak menuju Bukit Penyesalan sebelum bibir kaldera.",
        geologyNote:
          "Lereng timur yang lebih kering menerima bayangan hujan sehingga membentuk ekosistem sabana tropis khas kawasan Wallacea.",
        cultureNote:
          "Masyarakat Sasak di Sembalun dan Senaru menjaga tradisi ziarah tahunan menuju Danau Segara Anak sebagai ungkapan syukur atas sumber air.",
        floraFauna: [
          {
            id: "ff-rinjani-1",
            name: "Rusa Timor",
            scientificName: "Rusa timorensis",
            type: "Fauna",
            conservationStatus: "Rentan (VU)",
            elevationBand: "1.100 - 2.400 mdpl",
            description:
              "Rusa penghuni padang rumput terbuka dan tepi hutan musiman yang aktif merumput pada pagi dan senja hari.",
            uniqueFact:
              "Jejak tapaknya sering terlihat di sekitar mata air dangkal sabana Sembalun setelah musim hujan.",
            motif: "deer",
          },
          {
            id: "ff-rinjani-2",
            name: "Cemara Gunung",
            scientificName: "Casuarina junghuhniana",
            type: "Flora",
            conservationStatus: "Risiko Rendah (LC)",
            elevationBand: "1.600 - 2.700 mdpl",
            description:
              "Pohon berdaun menyerupai jarum ramping yang tahan terhadap angin kering pegunungan dan kebakaran sabana ringan.",
            uniqueFact:
              "Akarnya bersimbiosis dengan bakteri pengikat nitrogen sehingga mampu menyuburkan tanah vulkanik muda.",
            motif: "fern",
          },
        ],
        camPosX: 7.2,
        camPosY: 2.2,
        camPosZ: 7.2,
        camTargetX: 0,
        camTargetY: 1.2,
        camTargetZ: 0,
        fogColor: "#2e281d",
        fogDensity: 0.03,
        skyTopColor: "#1f2936",
        skyBottomColor: "#635036",
        sunIntensity: 1.1,
      },
      {
        id: "rinjani-z2",
        mountainId: "mnt-rinjani",
        orderIndex: 2,
        title: "Pelawangan dan Kaldera Segara Anak",
        elevationRange: "2.000 - 2.640 mdpl",
        minMeters: 2000,
        maxMeters: 2640,
        narrative:
          "Tiba di Pelawangan Sembalun (2.639 mdpl), kaldera raksasa sepanjang 6 kali 8,5 kilometer terbuka di bawah kaki. Danau Segara Anak berwarna biru pekat memeluk kerucut vulkanik muda Gunung Barujari yang masih mengepul.",
        geologyNote:
          "Runtuhnya tubuh Gunung Samalas pada 1257 M menciptakan kaldera dalam yang kemudian terisi air hujan menjadi Danau Segara Anak.",
        cultureNote:
          "Nama Segara Anak berarti anak laut dalam bahasa Sasak, merujuk pada luas dan warna biru air danaunya.",
        floraFauna: [
          {
            id: "ff-rinjani-3",
            name: "Lutung Budeng Lombok",
            scientificName: "Trachypithecus auratus",
            type: "Fauna",
            conservationStatus: "Rentan (VU)",
            elevationBand: "1.200 - 2.500 mdpl",
            description:
              "Primata pemakan daun berbulu hitam legam yang hidup berkelompok di pepohonan tepi tebing kaldera.",
            uniqueFact:
              "Bayinya terlahir berbulu oranye terang sebelum perlahan berubah menjadi hitam saat beranjak dewasa.",
            motif: "macaque",
          },
        ],
        camPosX: 4.9,
        camPosY: 3.7,
        camPosZ: 5.2,
        camTargetX: 0,
        camTargetY: 2.3,
        camTargetZ: 0,
        fogColor: "#263d4a",
        fogDensity: 0.02,
        skyTopColor: "#1c334a",
        skyBottomColor: "#53768a",
        sunIntensity: 1.25,
      },
      {
        id: "rinjani-z3",
        mountainId: "mnt-rinjani",
        orderIndex: 3,
        title: "Punggungan Pasir Letter E",
        elevationRange: "2.640 - 3.450 mdpl",
        minMeters: 2640,
        maxMeters: 3450,
        narrative:
          "Jalur puncak menyusuri punggungan sempit berpasir lepas dengan jurang kaldera di kiri dan lembah timur di kanan. Setiap dua langkah maju kerap merosot setengah langkah di atas kerikil vulkanik halus.",
        geologyNote:
          "Kerucut Rinjani modern tumbuh di tepi timur kaldera Samalas dari tumpukan lapisan lava andesit dan skoria lepas.",
        cultureNote:
          "Cahaya fajar dari timur Pulau Sumbawa menerangi bayangan segitiga Rinjani di atas Selat Lombok.",
        floraFauna: [
          {
            id: "ff-rinjani-4",
            name: "Edelweiss Jawa-Lombok",
            scientificName: "Anaphalis javanica",
            type: "Flora",
            conservationStatus: "Dilindungi (UU No. 5/1990)",
            elevationBand: "2.400 - 3.200 mdpl",
            description:
              "Tumbuhan perintis berbulu halus keperakan yang menahan penguapan air pada tanah pasir vulkanik berangin.",
            uniqueFact:
              "Hormon etilen yang rendah membuat bunganya tidak mudah rontok, tetapi memetiknya dilarang keras karena merusak regenerasi ekosistem.",
            motif: "edelweiss",
          },
        ],
        camPosX: -4.2,
        camPosY: 4.4,
        camPosZ: 4.1,
        camTargetX: 0,
        camTargetY: 3.2,
        camTargetZ: 0,
        fogColor: "#59412f",
        fogDensity: 0.015,
        skyTopColor: "#29273d",
        skyBottomColor: "#b87a46",
        sunIntensity: 1.4,
      },
      {
        id: "rinjani-z4",
        mountainId: "mnt-rinjani",
        orderIndex: 4,
        title: "Puncak Rinjani 3.726 MDPL",
        elevationRange: "3.450 - 3.726 mdpl",
        minMeters: 3450,
        maxMeters: 3726,
        narrative:
          "Di titik tertinggi Pulau Lombok, ufuk timur menyala keemasan di atas Gunung Tambora dan Gunung Agung Bali tampak samar di barat. Seluruh kontur kaldera Samalas dan Gunung Barujari terlihat utuh dalam satu pandangan.",
        geologyNote:
          "Kawasan ini ditetapkan sebagai UNESCO Global Geopark Rinjani-Lombok sejak 2018 karena sejarah vulkanismenya yang lengkap.",
        cultureNote:
          "Dalam cerita rakyat Lombok, Dewi Anjani dipercaya menjaga keseimbangan puncak dan perairan pulau dari istana tak kasatmata di sekitar kaldera.",
        floraFauna: [
          {
            id: "ff-rinjani-5",
            name: "Celepuk Rinjani",
            scientificName: "Otus jolandae",
            type: "Fauna",
            conservationStatus: "Hampir Terancam (NT)",
            elevationBand: "1.000 - 2.600 mdpl",
            description:
              "Burung hantu kecil endemik Pulau Lombok yang baru secara resmi diakui sebagai spesies tersendiri oleh ilmuwan pada tahun 2013.",
            uniqueFact:
              "Peneliti membedakannya dari celepuk lain berkat panggilan siulan tunggal khas yang tidak ditemukan di pulau tetangga.",
            motif: "bird",
          },
        ],
        camPosX: 2.7,
        camPosY: 4.9,
        camPosZ: 3.0,
        camTargetX: 0,
        camTargetY: 3.65,
        camTargetZ: 0,
        fogColor: "#7a583b",
        fogDensity: 0.01,
        skyTopColor: "#243b5e",
        skyBottomColor: "#e4b06a",
        sunIntensity: 1.6,
      },
    ],
    quizzes: [
      {
        id: "q-rinjani-1",
        mountainId: "mnt-rinjani",
        question: "Letusan gunung purba manakah yang membentuk kaldera Danau Segara Anak pada tahun 1257?",
        options: [
          "Gunung Tambora",
          "Gunung Samalas",
          "Gunung Krakatau",
          "Gunung Kelud",
        ],
        correctIndex: 1,
        explanation:
          "Riset geologi dan catatan Babad Lombok membuktikan letusan dahsyat Gunung Samalas pada 1257 M membentuk kaldera Rinjani dan Danau Segara Anak.",
      },
      {
        id: "q-rinjani-2",
        mountainId: "mnt-rinjani",
        question: "Apa nama kerucut gunung berapi aktif yang tumbuh di tengah Danau Segara Anak?",
        options: [
          "Gunung Barujari",
          "Gunung Batok",
          "Gunung Batur",
          "Gunung Raung",
        ],
        correctIndex: 0,
        explanation:
          "Gunung Barujari adalah kerucut vulkanik aktif yang tumbuh di sisi timur Danau Segara Anak di dalam kaldera Rinjani.",
      },
      {
        id: "q-rinjani-3",
        mountainId: "mnt-rinjani",
        question: "Spesies burung hantu endemik Pulau Lombok yang baru diakui secara ilmiah pada 2013 adalah?",
        options: [
          "Elang Jawa",
          "Celepuk Rinjani (Otus jolandae)",
          "Cenderawasih Botak",
          "Rangkong Sulawesi",
        ],
        correctIndex: 1,
        explanation:
          "Otus jolandae (Celepuk Rinjani) diidentifikasi sebagai spesies endemik Lombok berkat pola vokalisasinya yang unik.",
      },
    ],
  },
  {
    id: "mnt-semeru",
    slug: "semeru",
    name: "Gunung Semeru",
    localTitle: "Puncak Mahameru",
    island: "Jawa",
    province: "Jawa Timur",
    elevationMeters: 3676,
    mountainType: "Vulkanik",
    themeSeed: "caldera",
    terrainProfile: "semeru",
    coordinates: {
      lat: -8.108,
      lng: 112.922,
      label: "8°06' LS, 112°55' BT",
    },
    mapPosition: [-1.45, 1.32],
    westToEastOrder: 2,
    preloaderFact:
      "Kawah Jonggring Saloko di sisi selatan Puncak Mahameru secara berkala mengembuskan kolom abu vulkanik setiap hari.",
    summary:
      "Atap Pulau Jawa yang menggabungkan danau Ranu Kumbolo, padang ungu Oro-oro Ombo, hutan cemara Kalimati, dan kerucut pasir curam Mahameru.",
    modelUrl: "",
    thumbnailUrl: "",
    scaleFactor: 3676 / 4884,
    isPublished: true,
    orderIndex: 4,
    updatedAt: "2026-12-01T00:00:00.000Z",
    zones: [
      {
        id: "semeru-z1",
        mountainId: "mnt-semeru",
        orderIndex: 1,
        title: "Lembah Ranu Kumbolo",
        elevationRange: "2.100 - 2.400 mdpl",
        minMeters: 2100,
        maxMeters: 2400,
        narrative:
          "Dari Ranu Pani, jalan setapak landai menembus hutan pegunungan hingga menyibak cekungan tenang Ranu Kumbolo pada 2.389 mdpl. Dua bukit kembar di sisi timur menjadi bingkai terbitnya matahari pagi di atas permukaan air.",
        geologyNote:
          "Ranu Kumbolo adalah danau vulkanik alami di dalam kompleks Kaldera Tengger-Semeru yang menampung air hujan pegunungan.",
        cultureNote:
          "Prasasti kuno peninggalan era Majapahit ditemukan di tepi danau ini sebagai penanda tempat bersuci para peziarah masa lampau.",
        floraFauna: [
          {
            id: "ff-semeru-1",
            name: "Belibis Kembang",
            scientificName: "Dendrocygna arcuata",
            type: "Fauna",
            conservationStatus: "Risiko Rendah (LC)",
            elevationBand: "2.100 - 2.450 mdpl",
            description:
              "Unggas air liar yang berenang berkelompok di perairan tenang Ranu Kumbolo dan Ranu Pani.",
            uniqueFact:
              "Kehadirannya menjadi indikator alami kebersihan kualitas air danau pegunungan Semeru.",
            motif: "bird",
          },
        ],
        camPosX: 6.9,
        camPosY: 2.1,
        camPosZ: 6.9,
        camTargetX: 0,
        camTargetY: 1.15,
        camTargetZ: 0,
        fogColor: "#1d2d30",
        fogDensity: 0.032,
        skyTopColor: "#182936",
        skyBottomColor: "#365459",
        sunIntensity: 1.0,
      },
      {
        id: "semeru-z2",
        mountainId: "mnt-semeru",
        orderIndex: 2,
        title: "Oro-oro Ombo dan Hutan Cemara",
        elevationRange: "2.400 - 2.750 mdpl",
        minMeters: 2400,
        maxMeters: 2750,
        narrative:
          "Selepas Tanjakan Cinta, lembah luas Oro-oro Ombo terhampar di depan mata. Pada akhir musim hujan, padang ini tertutup bunga ungu Verbena brasiliensis sebelum berganti dengan deretan cemara gunung menuju Kalimati.",
        geologyNote:
          "Lembah datar ini terbentuk dari akumulasi abu dan endapan lahar purba yang meratakan celah antarbukit vulkanik.",
        cultureNote:
          "Pengelola taman nasional secara berkala mengendalikan tumbuhan invasif Verbena agar tidak mendesak rumput asli pegunungan Jawa.",
        floraFauna: [
          {
            id: "ff-semeru-2",
            name: "Elang Jawa",
            scientificName: "Nisaetus bartelsi",
            type: "Fauna",
            conservationStatus: "Terancam Punah (EN)",
            elevationBand: "1.500 - 2.800 mdpl",
            description:
              "Burung pemangsa endemik Pulau Jawa berjambul panjang yang sering dikaitkan dengan inspirasi visual lambang Garuda.",
            uniqueFact:
              "Sepasang Elang Jawa biasanya hanya bertelur satu butir setiap dua tahun sekali sehingga kelestarian sarangnya sangat rentan.",
            motif: "eagle",
          },
          {
            id: "ff-semeru-3",
            name: "Anggrek Tanah Pegunungan",
            scientificName: "Calanthe triplicata",
            type: "Flora",
            conservationStatus: "Risiko Rendah (LC)",
            elevationBand: "1.800 - 2.600 mdpl",
            description:
              "Anggrek terestrial berbunga putih bersih yang tumbuh di lantai hutan cemara teduh di sekitar Cemoro Kandang.",
            uniqueFact:
              "Bunganya yang mekar tersusun melingkar bertahan beberapa minggu pada suhu pegunungan sejuk.",
            motif: "orchid",
          },
        ],
        camPosX: -5.1,
        camPosY: 3.1,
        camPosZ: 5.2,
        camTargetX: 0,
        camTargetY: 2.0,
        camTargetZ: 0,
        fogColor: "#2d303b",
        fogDensity: 0.024,
        skyTopColor: "#23293d",
        skyBottomColor: "#57556b",
        sunIntensity: 1.15,
      },
      {
        id: "semeru-z3",
        mountainId: "mnt-semeru",
        orderIndex: 3,
        title: "Arcopodo dan Batas Vegetasi",
        elevationRange: "2.750 - 3.050 mdpl",
        minMeters: 2750,
        maxMeters: 3050,
        narrative:
          "Dari sabana Kalimati, tanjakan tajam menembus hutan cemara terakhir menuju Arcopodo (2.900 mdpl). Di sinilah batas vegetasi berakhir dan kerucut pasir abu-abu menjulang tegak lurus ke langit.",
        geologyNote:
          "Lereng atas memiliki kemiringan 35 hingga 45 derajat yang tersusun dari kerikil lepas andesit-basaltik hasil lontaran Jonggring Saloko.",
        cultureNote:
          "Nama Arcopodo berarti dua arca kembar, merujuk pada peninggalan batu kuno yang menghadap ke arah utara di lereng ini.",
        floraFauna: [
          {
            id: "ff-semeru-4",
            name: "Edelweiss Jawa",
            scientificName: "Anaphalis javanica",
            type: "Flora",
            conservationStatus: "Dilindungi (UU No. 5/1990)",
            elevationBand: "2.500 - 3.000 mdpl",
            description:
              "Tumbuhan pionir di lereng terbuka sekitar Jambangan dan Kalimati yang mampu hidup di tanah vulkanik berpasir.",
            uniqueFact:
              "Serbuk sarinya menjadi sumber nektar vital bagi ratusan jenis serangga penyerbuk pegunungan tinggi Jawa.",
            motif: "edelweiss",
          },
        ],
        camPosX: 4.3,
        camPosY: 4.0,
        camPosZ: 4.3,
        camTargetX: 0,
        camTargetY: 2.9,
        camTargetZ: 0,
        fogColor: "#4a3830",
        fogDensity: 0.017,
        skyTopColor: "#2e2836",
        skyBottomColor: "#9c6246",
        sunIntensity: 1.35,
      },
      {
        id: "semeru-z4",
        mountainId: "mnt-semeru",
        orderIndex: 4,
        title: "Puncak Mahameru 3.676 MDPL",
        elevationRange: "3.050 - 3.676 mdpl",
        minMeters: 3050,
        maxMeters: 3676,
        narrative:
          "Langkah demi langkah di pasir curam berakhir di dataran sempit Mahameru, puncak tertinggi Pulau Jawa. Sekitar 500 meter di sisi tenggara, kawah aktif Jonggring Saloko secara berkala mengembuskan kolom abu ke angkasa.",
        geologyNote:
          "Semeru adalah salah satu gunung api paling aktif di dunia dengan aktivitas vulkanian berulang dari kawah Jonggring Saloko.",
        cultureNote:
          "Dalam naskah Tantu Pagelaran abad ke-15, Gunung Mahameru diceritakan sebagai puncak suci yang dipindahkan untuk menyeimbangkan Pulau Jawa.",
        floraFauna: [
          {
            id: "ff-semeru-5",
            name: "Alap-alap Sapi",
            scientificName: "Falco moluccensis",
            type: "Fauna",
            conservationStatus: "Risiko Rendah (LC)",
            elevationBand: "1.500 - 3.200 mdpl",
            description:
              "Elang kecil lincah yang melayang diam melawan angin di atas lereng pasir terbuka untuk mengintai serangga dan tikus gunung.",
            uniqueFact:
              "Kemampuan melayang di tempat (hovering) memungkinkannya berburu tanpa memerlukan pohon tinggi untuk bertengger.",
            motif: "eagle",
          },
        ],
        camPosX: 2.6,
        camPosY: 4.8,
        camPosZ: 3.1,
        camTargetX: 0,
        camTargetY: 3.6,
        camTargetZ: 0,
        fogColor: "#6e4d3a",
        fogDensity: 0.011,
        skyTopColor: "#22344d",
        skyBottomColor: "#d68c58",
        sunIntensity: 1.55,
      },
    ],
    quizzes: [
      {
        id: "q-semeru-1",
        mountainId: "mnt-semeru",
        question: "Apa nama kawah aktif yang berada di sisi tenggara Puncak Mahameru?",
        options: [
          "Kawah Jonggring Saloko",
          "Kawah Segara Anak",
          "Kawah Ijen",
          "Kawah Sileri",
        ],
        correctIndex: 0,
        explanation:
          "Jonggring Saloko adalah kawah aktif Gunung Semeru yang terletak sedikit di bawah dan sebelah tenggara Puncak Mahameru.",
      },
      {
        id: "q-semeru-2",
        mountainId: "mnt-semeru",
        question: "Danau pegunungan terkenal di ketinggian 2.389 mdpl pada jalur Semeru adalah?",
        options: [
          "Danau Gunung Tujuh",
          "Ranu Kumbolo",
          "Danau Poso",
          "Danau Maninjau",
        ],
        correctIndex: 1,
        explanation:
          "Ranu Kumbolo terletak di jalur pendakian Ranu Pani menuju Kalimati pada ketinggian sekitar 2.389 mdpl.",
      },
      {
        id: "q-semeru-3",
        mountainId: "mnt-semeru",
        question: "Mengapa bunga ungu Verbena brasiliensis di Oro-oro Ombo dikendalikan pengelola taman nasional?",
        options: [
          "Beracun bila disentuh pendaki",
          "Merupakan spesies invasif yang dapat mendesak flora asli",
          "Menyebabkan hujan abu vulkanik",
          "Menarik harimau ke area tenda",
        ],
        correctIndex: 1,
        explanation:
          "Verbena brasiliensis berasal dari Amerika Selatan dan bersifat invasif sehingga berpotensi menggusur padang rumput asli Semeru.",
      },
    ],
  },
  {
    id: "mnt-latimojong",
    slug: "latimojong",
    name: "Gunung Latimojong",
    localTitle: "Puncak Rantemario",
    island: "Sulawesi",
    province: "Sulawesi Selatan",
    elevationMeters: 3478,
    mountainType: "Non-Vulkanik",
    themeSeed: "moss",
    terrainProfile: "latimojong",
    coordinates: {
      lat: -3.385,
      lng: 120.024,
      label: "3°23' LS, 120°01' BT",
    },
    mapPosition: [1.05, -0.05],
    westToEastOrder: 5,
    preloaderFact:
      "Latimojong bukan satu gunung tunggal, melainkan jajaran pegunungan non-vulkanik dengan puncak tertingginya bernama Rantemario.",
    summary:
      "Punggungan tertinggi di Pulau Sulawesi dengan tujuh pos pendakian dari Desa Karangan, hutan lumut Wallacea yang rapat, serta fauna endemik seperti Anoa gunung.",
    modelUrl: "",
    thumbnailUrl: "",
    scaleFactor: 3478 / 4884,
    isPublished: true,
    orderIndex: 5,
    updatedAt: "2026-12-01T00:00:00.000Z",
    zones: [
      {
        id: "latimojong-z1",
        mountainId: "mnt-latimojong",
        orderIndex: 1,
        title: "Lembah Kopi Karangan dan Hutan Bawah",
        elevationRange: "1.400 - 2.100 mdpl",
        minMeters: 1400,
        maxMeters: 2100,
        narrative:
          "Dari Desa Karangan di Kabupaten Enrekang, rute melewati kebun kopi arabika berteras sebelum meniti jembatan bambu sungai berbatu menuju Pos 1 dan Pos 2. Suara aliran air menemani langkah di bawah kanopi rapat.",
        geologyNote:
          "Pegunungan Latimojong tersusun dari batuan metamorf dan sedimen tua yang terangkat akibat konvergensi tektonik kompleks di Sulawesi.",
        cultureNote:
          "Kopi Kalosi dan kopi pegunungan Enrekang yang tumbuh di kaki Latimojong menjadi penopang ekonomi masyarakat Massenrempulu.",
        floraFauna: [
          {
            id: "ff-latimojong-1",
            name: "Babi Rusa & Kera Hitam",
            scientificName: "Macaca maura",
            type: "Fauna",
            conservationStatus: "Terancam Punah (EN)",
            elevationBand: "900 - 2.000 mdpl",
            description:
              "Makaka endemik Sulawesi Selatan berbulu gelap dan berekor sangat pendek yang hidup di hutan perbukitan karst dan lereng bawah.",
            uniqueFact:
              "Berbeda dari monyet ekor panjang di Jawa, spesies ini berevolusi secara terpisah di balik Garis Wallace.",
            motif: "macaque",
          },
        ],
        camPosX: 6.5,
        camPosY: 2.0,
        camPosZ: 6.8,
        camTargetX: 0,
        camTargetY: 1.0,
        camTargetZ: 0,
        fogColor: "#172920",
        fogDensity: 0.036,
        skyTopColor: "#142620",
        skyBottomColor: "#264033",
        sunIntensity: 0.95,
      },
      {
        id: "latimojong-z2",
        mountainId: "mnt-latimojong",
        orderIndex: 2,
        title: "Hutan Hujan Montane Pos 3 - Pos 5",
        elevationRange: "2.100 - 2.700 mdpl",
        minMeters: 2100,
        maxMeters: 2700,
        narrative:
          "Di antara Pos 3 hingga Pos 5 (Solok Tama), hutan berubah lebat dan sejuk dengan jalur tanah basah menanjak panjang. Mata air jernih di Pos 5 menjadi sumber logistik utama sebelum memasuki punggungan atas.",
        geologyNote:
          "Lapisan batu sabak dan filit yang licin membentuk anak tangga alami di bawah jaringan akar pohon tua.",
        cultureNote:
          "Para pendaki menamai tiap pos berdasarkan karakter lokal, seperti Buntu Kaciling dan Solok Tama yang berasal dari bahasa Duri.",
        floraFauna: [
          {
            id: "ff-latimojong-2",
            name: "Anoa Gunung",
            scientificName: "Bubalus quarlesi",
            type: "Fauna",
            conservationStatus: "Terancam Punah (EN)",
            elevationBand: "1.500 - 2.800 mdpl",
            description:
              "Kerbau kerdil endemik Sulawesi bertanduk lurus kecil yang pemalu dan menyukai hutan pegunungan sunyi tak terjamah.",
            uniqueFact:
              "Bulu Anoa Gunung lebih tebal dan keriting dibanding Anoa Dataran Rendah agar tahan terhadap udara dingin pegunungan.",
            motif: "deer",
          },
        ],
        camPosX: -4.9,
        camPosY: 2.9,
        camPosZ: 5.0,
        camTargetX: 0,
        camTargetY: 1.85,
        camTargetZ: 0,
        fogColor: "#20362a",
        fogDensity: 0.028,
        skyTopColor: "#1a3028",
        skyBottomColor: "#395948",
        sunIntensity: 1.1,
      },
      {
        id: "latimojong-z3",
        mountainId: "mnt-latimojong",
        orderIndex: 3,
        title: "Hutan Lumut Pos 6 - Pos 7",
        elevationRange: "2.700 - 3.200 mdpl",
        minMeters: 2700,
        maxMeters: 3200,
        narrative:
          "Memasuki Pos 6 dan Pos 7 (Kolong Buntu), suhu turun drastis dan lumut hijau keemasan membungkus dahan pohon layaknya selimut tebal. Kabut bergerak cepat menembus celah pepohonan kerdil.",
        geologyNote:
          "Kondensasi awan orografis dari Teluk Bone membuat zona ini lembap sepanjang tahun meski di puncak musim kemarau.",
        cultureNote:
          "Pos 7 menjadi lokasi berkemah terakhir yang terlindung pepohonan sebelum mendaki punggungan terbuka menuju puncak.",
        floraFauna: [
          {
            id: "ff-latimojong-3",
            name: "Lumut Hutan Kabut",
            scientificName: "Sphagnum junghuhnianum",
            type: "Flora",
            conservationStatus: "Risiko Rendah (LC)",
            elevationBand: "2.600 - 3.300 mdpl",
            description:
              "Hamparan lumut tebal menyerupai spons yang menyimpan jutaan liter air hujan dan melepaskannya perlahan ke sungai Enrekang.",
            uniqueFact:
              "Satu gram lumut Sphagnum kering mampu menyerap air hingga dua puluh kali berat tubuhnya sendiri.",
            motif: "moss",
          },
        ],
        camPosX: 4.0,
        camPosY: 3.7,
        camPosZ: 4.2,
        camTargetX: 0,
        camTargetY: 2.7,
        camTargetZ: 0,
        fogColor: "#334d3e",
        fogDensity: 0.019,
        skyTopColor: "#1f3835",
        skyBottomColor: "#547863",
        sunIntensity: 1.3,
      },
      {
        id: "latimojong-z4",
        mountainId: "mnt-latimojong",
        orderIndex: 4,
        title: "Puncak Rantemario 3.478 MDPL",
        elevationRange: "3.200 - 3.478 mdpl",
        minMeters: 3200,
        maxMeters: 3478,
        narrative:
          "Selepas simpang Nenemori, jalur batu terbuka mengarah ke tugu triangulasi Puncak Rantemario pada 3.478 mdpl. Di sisi lain punggungan, puncak-puncak tetangga seperti Buntu Nenemori dan Sikolong berbaris memanjang.",
        geologyNote:
          "Tidak terdapat kawah di puncak ini karena Latimojong terbentuk melalui lipatan dan patahan tektonik Pulau Sulawesi.",
        cultureNote:
          "Nama Rantemario berasal dari bahasa lokal yang menggambarkan dataran puncak tenang di atas deretan tebing terjal.",
        floraFauna: [
          {
            id: "ff-latimojong-4",
            name: "Rangkong Sulawesi",
            scientificName: "Rhyticeros cassidix",
            type: "Fauna",
            conservationStatus: "Rentan (VU)",
            elevationBand: "1.000 - 2.300 mdpl",
            description:
              "Burung enggang berwarna cerah endemik Sulawesi yang berpatroli di koridor hutan pegunungan Latimojong.",
            uniqueFact:
              "Menjadi fauna identitas Provinsi Sulawesi Selatan sekaligus penjaga regenerasi pohon hutan berbuah besar.",
            motif: "hornbill",
          },
        ],
        camPosX: 2.5,
        camPosY: 4.5,
        camPosZ: 3.0,
        camTargetX: 0,
        camTargetY: 3.4,
        camTargetZ: 0,
        fogColor: "#4f6e5c",
        fogDensity: 0.012,
        skyTopColor: "#1e3a42",
        skyBottomColor: "#7ea38e",
        sunIntensity: 1.48,
      },
    ],
    quizzes: [
      {
        id: "q-latimojong-1",
        mountainId: "mnt-latimojong",
        question: "Apa nama puncak tertinggi di jajaran Pegunungan Latimojong?",
        options: ["Puncak Indrapura", "Puncak Rantemario", "Puncak Mahameru", "Puncak Kaku"],
        correctIndex: 1,
        explanation:
          "Rantemario (3.478 mdpl) adalah titik tertinggi di Pegunungan Latimojong sekaligus di Pulau Sulawesi.",
      },
      {
        id: "q-latimojong-2",
        mountainId: "mnt-latimojong",
        question: "Satwa endemik Sulawesi bertanduk lurus yang menghuni hutan pegunungan sunyi Latimojong adalah?",
        options: ["Harimau Sumatra", "Anoa Gunung", "Rusa Timor", "Kuskus Papua"],
        correctIndex: 1,
        explanation:
          "Anoa Gunung (Bubalus quarlesi) merupakan kerbau kerdil endemik Sulawesi yang hidup di hutan pegunungan tinggi.",
      },
      {
        id: "q-latimojong-3",
        mountainId: "mnt-latimojong",
        question: "Berdasarkan tipe geologinya, Gunung Latimojong termasuk gunung?",
        options: [
          "Gunung berapi aktif tipe A",
          "Gunung non-vulkanik hasil tektonik",
          "Gunung api bawah laut",
          "Kaldera letusan supervulkan",
        ],
        correctIndex: 1,
        explanation:
          "Latimojong adalah pegunungan non-vulkanik yang terbentuk oleh pengangkatan tektonik batuan metamorf dan sedimen tua.",
      },
    ],
  },
  {
    id: "mnt-binaiya",
    slug: "binaiya",
    name: "Gunung Binaiya",
    localTitle: "Atap Pulau Seram",
    island: "Maluku",
    province: "Maluku (Pulau Seram)",
    elevationMeters: 3027,
    mountainType: "Non-Vulkanik",
    themeSeed: "moss",
    terrainProfile: "binaiya",
    coordinates: {
      lat: -3.173,
      lng: 129.455,
      label: "3°10' LS, 129°27' BT",
    },
    mapPosition: [3.25, 0.05],
    westToEastOrder: 6,
    preloaderFact:
      "Pendakian Binaiya dimulai nyaris dari permukaan laut di pesisir Pulau Seram hingga menembus 3.027 mdpl dalam satu lintas ekosistem lengkap.",
    summary:
      "Puncak karst tertinggi di Kepulauan Maluku di jantung Taman Nasional Manusela dengan transisi lengkap dari pantai tropis, hutan pakis raksasa, hingga punggungan batu kapur.",
    modelUrl: "",
    thumbnailUrl: "",
    scaleFactor: 3027 / 4884,
    isPublished: true,
    orderIndex: 6,
    updatedAt: "2026-12-01T00:00:00.000Z",
    zones: [
      {
        id: "binaiya-z1",
        mountainId: "mnt-binaiya",
        orderIndex: 1,
        title: "Hutan Pantai hingga Desa Piliana",
        elevationRange: "0 - 1.000 mdpl",
        minMeters: 0,
        maxMeters: 1000,
        narrative:
          "Tidak seperti gunung lain yang dimulai dari ketinggian seribu meter, perjalanan Binaiya sering diawali dari pesisir selatan Pulau Seram menuju Desa Piliana. Sungai jernih Yahe dan hutan dataran rendah Manusela menyambut langkah pertama.",
        geologyNote:
          "Pulau Seram dibentuk oleh lipatan busur non-vulkanik Banda yang mengangkat terumbu kapur purba dari dasar laut.",
        cultureNote:
          "Sebelum memasuki hutan adat Manusela, pendaki mengikuti prosesi doa izin bersama tetua adat Desa Piliana atau Kanikeh.",
        floraFauna: [
          {
            id: "ff-binaiya-1",
            name: "Kakatua Maluku",
            scientificName: "Cacatua moluccensis",
            type: "Fauna",
            conservationStatus: "Rentan (VU)",
            elevationBand: "0 - 1.200 mdpl",
            description:
              "Burung kakatua berjambul merah muda-oranye endemik Pulau Seram dan sekitarnya yang bersarang di pohon hutan tinggi.",
            uniqueFact:
              "Taman Nasional Manusela merupakan benteng konservasi utama yang melindungi populasi liar Kakatua Maluku.",
            motif: "bird",
          },
        ],
        camPosX: 6.4,
        camPosY: 1.9,
        camPosZ: 6.6,
        camTargetX: 0,
        camTargetY: 0.9,
        camTargetZ: 0,
        fogColor: "#172b24",
        fogDensity: 0.035,
        skyTopColor: "#142b29",
        skyBottomColor: "#27473e",
        sunIntensity: 0.95,
      },
      {
        id: "binaiya-z2",
        mountainId: "mnt-binaiya",
        orderIndex: 2,
        title: "Hutan Pakis Raksasa dan Aimoto",
        elevationRange: "1.000 - 2.000 mdpl",
        minMeters: 1000,
        maxMeters: 2000,
        narrative:
          "Tanjakan panjang melalui Pos Yaimoto dan Aimoto membawa pendaki masuk ke lembah purba penuh pakis pohon Cyathea setinggi beberapa meter. Jalur menuruni lembah lalu mendaki bukit kembali secara berulang (naik-turun punggungan).",
        geologyNote:
          "Topografi karst yang terbelah membuat aliran air sering menghilang ke sungai bawah tanah sehingga titik mata air harus dipetakan cermat.",
        cultureNote:
          "Penduduk Desa Kanikeh di tengah taman nasional masih menjaga jalur jalan kaki lintas pulau yang diwariskan turun-temurun.",
        floraFauna: [
          {
            id: "ff-binaiya-2",
            name: "Pakis Pohon Manusela",
            scientificName: "Cyathea contaminans",
            type: "Flora",
            conservationStatus: "Risiko Rendah (LC)",
            elevationBand: "900 - 2.100 mdpl",
            description:
              "Pakis raksasa berbatang tegak dengan tajuk daun lebar melengkung yang mendominasi lembah berkabut Seram.",
            uniqueFact:
              "Bentuk dan struktur tulangnya nyaris tidak berubah dibanding fosil pakis pohon era Mesozoikum.",
            motif: "fern",
          },
          {
            id: "ff-binaiya-3",
            name: "Kuskus Seram",
            scientificName: "Phalanger orientalis",
            type: "Fauna",
            conservationStatus: "Risiko Rendah (LC)",
            elevationBand: "500 - 2.000 mdpl",
            description:
              "Mamalia berkantung penghuni tajuk hutan Maluku yang bergerak lambat mencari buah dan daun muda pada malam hari.",
            uniqueFact:
              "Kehadiran marsupial di Pulau Seram menandai posisi Maluku sebagai wilayah transisi fauna Asia dan Australasia.",
            motif: "cuscus",
          },
        ],
        camPosX: -4.8,
        camPosY: 2.7,
        camPosZ: 4.9,
        camTargetX: 0,
        camTargetY: 1.7,
        camTargetZ: 0,
        fogColor: "#21382e",
        fogDensity: 0.026,
        skyTopColor: "#1b332e",
        skyBottomColor: "#3d5e50",
        sunIntensity: 1.12,
      },
      {
        id: "binaiya-z3",
        mountainId: "mnt-binaiya",
        orderIndex: 3,
        title: "Hutan Lumut Nasapeha",
        elevationRange: "2.000 - 2.650 mdpl",
        minMeters: 2000,
        maxMeters: 2650,
        narrative:
          "Dari Pos Isilali menuju Nasapeha, batang pohon bengkok berlumut menandai ketinggian di atas dua ribu meter. Di celah bebatuan kapur, semak pakis gunung dan anggrek mini bermekaran di tengah dingin angin Laut Banda.",
        geologyNote:
          "Batu gamping terangkat membentuk tebing curam berwarna abu-abu pucat yang kontras dengan lumut hijau gelap.",
        cultureNote:
          "Nasapeha menjadi perkemahan penting dengan sumber air terbatas di cekungan batu sebelum serangan puncak.",
        floraFauna: [
          {
            id: "ff-binaiya-4",
            name: "Anggrek Pegunungan Maluku",
            scientificName: "Dendrobium anosmum",
            type: "Flora",
            conservationStatus: "Risiko Rendah (LC)",
            elevationBand: "1.200 - 2.400 mdpl",
            description:
              "Anggrek epifit yang menempel pada cabang pohon berlumut dengan kelopak keunguan pucat beraroma lembut.",
            uniqueFact:
              "Akarnya dilapisi jaringan velamen spons yang menangkap embun kabut langsung dari udara.",
            motif: "orchid",
          },
        ],
        camPosX: 3.9,
        camPosY: 3.4,
        camPosZ: 4.0,
        camTargetX: 0,
        camTargetY: 2.4,
        camTargetZ: 0,
        fogColor: "#364f47",
        fogDensity: 0.018,
        skyTopColor: "#203940",
        skyBottomColor: "#5c7d73",
        sunIntensity: 1.32,
      },
      {
        id: "binaiya-z4",
        mountainId: "mnt-binaiya",
        orderIndex: 4,
        title: "Puncak Binaiya 3.027 MDPL",
        elevationRange: "2.650 - 3.027 mdpl",
        minMeters: 2650,
        maxMeters: 3027,
        narrative:
          "Melewati punggungan terbuka Puncak Bintang dan tebing karst sempit, titik tertinggi Pulau Seram tercapai di 3.027 mdpl. Saat langit bersih, garis pantai biru Laut Seram di utara dan Laut Banda di selatan tampak serempak.",
        geologyNote:
          "Binaiya memiliki prominence geografis tinggi (3.027 m) karena berdiri sebagai puncak tertinggi pulau samudera yang terisolasi.",
        cultureNote:
          "Pendakian Binaiya kerap memerlukan 6 hingga 8 hari pulang-pergi karena panjangnya elevasi kumulatif dari permukaan laut.",
        floraFauna: [
          {
            id: "ff-binaiya-5",
            name: "Kasturi Tengkuk Ungu",
            scientificName: "Lorius domicella",
            type: "Fauna",
            conservationStatus: "Terancam Punah (EN)",
            elevationBand: "600 - 2.100 mdpl",
            description:
              "Burung nuri merah tua bertengkuk ungu endemik Pulau Seram dan Ambon yang menghuni hutan pegunungan.",
            uniqueFact:
              "Ujung lidahnya berserabut halus seperti kuas kecil untuk mengisap nektar dan serbuk sari bunga hutan.",
            motif: "bird",
          },
        ],
        camPosX: 2.5,
        camPosY: 4.1,
        camPosZ: 2.9,
        camTargetX: 0,
        camTargetY: 3.0,
        camTargetZ: 0,
        fogColor: "#56756f",
        fogDensity: 0.012,
        skyTopColor: "#1f3f52",
        skyBottomColor: "#85aba4",
        sunIntensity: 1.5,
      },
    ],
    quizzes: [
      {
        id: "q-binaiya-1",
        mountainId: "mnt-binaiya",
        question: "Di taman nasional manakah Gunung Binaiya berada?",
        options: [
          "Taman Nasional Lorentz",
          "Taman Nasional Manusela",
          "Taman Nasional Bukit Baka Bukit Raya",
          "Taman Nasional Gunung Rinjani",
        ],
        correctIndex: 1,
        explanation:
          "Gunung Binaiya terletak di dalam Taman Nasional Manusela di Pulau Seram, Provinsi Maluku.",
      },
      {
        id: "q-binaiya-2",
        mountainId: "mnt-binaiya",
        question: "Apa keunikan fisik pendakian Gunung Binaiya dibanding banyak gunung lain di Indonesia?",
        options: [
          "Dimulai hampir dari permukaan laut (0 mdpl) hingga 3.027 mdpl",
          "Dapat dicapai dengan kereta gantung",
          "Berada di tengah danau kawah aktif",
          "Tertutup salju abadi sepanjang tahun",
        ],
        correctIndex: 0,
        explanation:
          "Pendakian Binaiya dimulai dari pesisir Pulau Seram sehingga pendaki melewati seluruh zona ekosistem dari hutan pantai hingga karst subalpin.",
      },
      {
        id: "q-binaiya-3",
        mountainId: "mnt-binaiya",
        question: "Burung paruh bengkok endemik Pulau Seram yang dilindungi di kawasan Binaiya adalah?",
        options: [
          "Kakatua Maluku (Cacatua moluccensis)",
          "Elang Jawa",
          "Cenderawasih Kuning",
          "Jalak Bali",
        ],
        correctIndex: 0,
        explanation:
          "Kakatua Maluku adalah burung endemik Pulau Seram dengan jambul merah muda-oranye yang menjadikan Manusela habitat utamanya.",
      },
    ],
  },
  {
    id: "mnt-bukit-raya",
    slug: "bukit-raya",
    name: "Gunung Bukit Raya",
    localTitle: "Puncak Kakam (Atap Kalimantan)",
    island: "Kalimantan",
    province: "Kalimantan Tengah & Kalimantan Barat",
    elevationMeters: 2278,
    mountainType: "Non-Vulkanik",
    themeSeed: "moss",
    terrainProfile: "bukit-raya",
    coordinates: {
      lat: -0.659,
      lng: 112.685,
      label: "0°39' LS, 112°41' BT",
    },
    mapPosition: [-1.15, -0.78],
    westToEastOrder: 4,
    preloaderFact:
      "Meski terendah di antara 7 Summits Indonesia, Bukit Raya berada jauh di jantung hutan hujan purba Borneo yang menuntut perjalanan sungai dan rimba berlapis.",
    summary:
      "Atap Pulau Kalimantan di wilayah Indonesia, terletak di Pegunungan Schwaner dalam Taman Nasional Bukit Baka Bukit Raya dengan rimba Dipterocarpaceae purba dan budaya Dayak.",
    modelUrl: "",
    thumbnailUrl: "",
    scaleFactor: 2278 / 4884,
    isPublished: true,
    orderIndex: 7,
    updatedAt: "2026-12-01T00:00:00.000Z",
    zones: [
      {
        id: "bukit-raya-z1",
        mountainId: "mnt-bukit-raya",
        orderIndex: 1,
        title: "Sungai Hutan dan Desa Tumbang Habangoi",
        elevationRange: "200 - 800 mdpl",
        minMeters: 200,
        maxMeters: 800,
        narrative:
          "Ekspedisi dimulai jauh sebelum kaki gunung dengan melintasi jalan tanah pedalaman dan menyusuri sungai berjeram menuju Desa Rantau Malam atau Tumbang Habangoi. Pohon meranti dan ulin raksasa membentuk atap hutan hujan dataran rendah Borneo.",
        geologyNote:
          "Pegunungan Schwaner merupakan batuan granit dan metamorf purba berumur lebih dari seratus juta tahun yang sangat stabil secara tektonik.",
        cultureNote:
          "Masyarakat Dayak Ot Danum menggelar upacara adat potong pantan dan doa keselamatan kepada leluhur penjaga rimba sebelum tim berangkat.",
        floraFauna: [
          {
            id: "ff-bukitraya-1",
            name: "Enggang Gading",
            scientificName: "Rhinoplax vigil",
            type: "Fauna",
            conservationStatus: "Kritis (CR)",
            elevationBand: "200 - 1.200 mdpl",
            description:
              "Burung rangkong raksasa hutan primer Kalimantan dengan cula paruh padat dan suara panggilan panjang menggema di lembah sungai.",
            uniqueFact:
              "Menjadi penanda kualitas hutan primer karena membutuhkan pohon Dipterocarpaceae tua berdiameter besar untuk bersarang.",
            motif: "hornbill",
          },
          {
            id: "ff-bukitraya-2",
            name: "Pohon Meranti Raksasa",
            scientificName: "Shorea leprosula",
            type: "Flora",
            conservationStatus: "Hampir Terancam (NT)",
            elevationBand: "100 - 900 mdpl",
            description:
              "Pohon tajuk tinggi (emergent tree) hingga 60 meter yang menjadi penyangga utama keanekaragaman hayati hutan Kalimantan.",
            uniqueFact:
              "Buahnya memiliki sayap tipis yang berputar seperti baling-baling saat jatuh agar terbawa angin menjauh dari pohon induk.",
            motif: "fern",
          },
        ],
        camPosX: 6.2,
        camPosY: 1.7,
        camPosZ: 6.4,
        camTargetX: 0,
        camTargetY: 0.7,
        camTargetZ: 0,
        fogColor: "#14261c",
        fogDensity: 0.038,
        skyTopColor: "#12241b",
        skyBottomColor: "#223d2e",
        sunIntensity: 0.9,
      },
      {
        id: "bukit-raya-z2",
        mountainId: "mnt-bukit-raya",
        orderIndex: 2,
        title: "Rimba Lembap dan Aliran Hulu",
        elevationRange: "800 - 1.500 mdpl",
        minMeters: 800,
        maxMeters: 1500,
        narrative:
          "Jalur membelah belantara rapat dengan beberapa kali penyeberangan sungai jernih berbatu licin seperti Sungai Mangan dan Korong. Kelembapan tinggi membuat pacet hutan dan jamur bercahaya tumbuh subur di lantai serasah.",
        geologyNote:
          "Lereng Bukit Raya adalah daerah tangkapan air vital yang memberi pasokan bagi hulu Sungai Melawi di barat dan Sungai Katingan di selatan.",
        cultureNote:
          "Pondok singgah sederhana dari kayu hutan dibangun para porter lokal Dayak untuk berteduh dari hujan tropis sore.",
        floraFauna: [
          {
            id: "ff-bukitraya-3",
            name: "Kantong Semar Borneo",
            scientificName: "Nepenthes lowii",
            type: "Flora",
            conservationStatus: "Rentan (VU)",
            elevationBand: "1.400 - 2.200 mdpl",
            description:
              "Kantong semar unik berbentuk corong melebar yang tumbuh merambat di pepohonan hutan pegunungan Kalimantan.",
            uniqueFact:
              "Tutup kantongnya menghasilkan nektar manis yang menarik tupai gunung; kotoran tupai jatuh ke kantong menjadi sumber nitrogen alami.",
            motif: "pitcher",
          },
        ],
        camPosX: -4.6,
        camPosY: 2.3,
        camPosZ: 4.8,
        camTargetX: 0,
        camTargetY: 1.3,
        camTargetZ: 0,
        fogColor: "#1c3326",
        fogDensity: 0.028,
        skyTopColor: "#182e25",
        skyBottomColor: "#335442",
        sunIntensity: 1.05,
      },
      {
        id: "bukit-raya-z3",
        mountainId: "mnt-bukit-raya",
        orderIndex: 3,
        title: "Hutan Berlumut Perbatasan Provinsi",
        elevationRange: "1.500 - 2.000 mdpl",
        minMeters: 1500,
        maxMeters: 2000,
        narrative:
          "Mendekati 1.800 meter, pohon tinggi berganti menjadi hutan kabut rapat yang diselimuti lumut basah dan anggrek liar. Akar kayu yang saling menganyam menjadi pijakan utama di atas tanah gambut tebal.",
        geologyNote:
          "Punggungan ini menjadi garis pemisah alami batas administratif antara Provinsi Kalimantan Barat dan Kalimantan Tengah.",
        cultureNote:
          "Masyarakat sekitar memelihara pantangan adat untuk tidak berteriak sembarangan atau merusak pohon di kawasan hutan lumut hulu.",
        floraFauna: [
          {
            id: "ff-bukitraya-4",
            name: "Anggrek Hitam Kalimantan",
            scientificName: "Coelogyne pandurata",
            type: "Flora",
            conservationStatus: "Dilindungi (Permen LHK)",
            elevationBand: "600 - 1.600 mdpl",
            description:
              "Anggrek epifit berkelopak hijau kekuningan dengan lidah bunga berwarna hitam pekat berpola garis halus.",
            uniqueFact:
              "Tumbuh alami di pohon-pohon tua dekat aliran sungai hutan Kalimantan dan menjadi flora maskot Kalimantan Timur.",
            motif: "orchid",
          },
        ],
        camPosX: 3.7,
        camPosY: 2.8,
        camPosZ: 3.9,
        camTargetX: 0,
        camTargetY: 1.85,
        camTargetZ: 0,
        fogColor: "#2d4a3a",
        fogDensity: 0.02,
        skyTopColor: "#1d3833",
        skyBottomColor: "#4f755e",
        sunIntensity: 1.22,
      },
      {
        id: "bukit-raya-z4",
        mountainId: "mnt-bukit-raya",
        orderIndex: 4,
        title: "Puncak Kakam 2.278 MDPL",
        elevationRange: "2.000 - 2.278 mdpl",
        minMeters: 2000,
        maxMeters: 2278,
        narrative:
          "Tugu batu sederhana di Puncak Kakam (2.278 mdpl) berdiri di tengah rimba lumut rapat tanpa kawah atau tebing gundul. Sunyi rimba tua Kalimantan dan kabut yang melintas di sela dahan menjadi penutup perjalanan panjang menembus Borneo.",
        geologyNote:
          "Bukit Raya adalah titik tertinggi wilayah Kalimantan Indonesia; puncak tertinggi pulau Borneo secara keseluruhan berada di Kinabalu (Malaysia).",
        cultureNote:
          "Dalam tradisi Dayak, puncak hutan tua dipercaya sebagai sumber kehidupan air bagi seluruh kampung di hilir sungai.",
        floraFauna: [
          {
            id: "ff-bukitraya-5",
            name: "Owa Kalimantan",
            scientificName: "Hylobates albibarbis",
            type: "Fauna",
            conservationStatus: "Terancam Punah (EN)",
            elevationBand: "200 - 1.500 mdpl",
            description:
              "Primata tanpa ekor berwajah berjanggut putih yang berayun lincah dari tajuk ke tajuk di hutan primer Taman Nasional Bukit Baka Bukit Raya.",
            uniqueFact:
              "Pasangan owa menyanyikan duet nyaring tiap fajar untuk menandai wilayah teritori hutan keluarga mereka.",
            motif: "macaque",
          },
        ],
        camPosX: 2.4,
        camPosY: 3.4,
        camPosZ: 2.8,
        camTargetX: 0,
        camTargetY: 2.25,
        camTargetZ: 0,
        fogColor: "#426350",
        fogDensity: 0.015,
        skyTopColor: "#1e3d3c",
        skyBottomColor: "#6d947b",
        sunIntensity: 1.38,
      },
    ],
    quizzes: [
      {
        id: "q-bukitraya-1",
        mountainId: "mnt-bukit-raya",
        question: "Di gugusan pegunungan purba manakah Gunung Bukit Raya berada?",
        options: [
          "Pegunungan Sudirman",
          "Pegunungan Bukit Barisan",
          "Pegunungan Schwaner",
          "Pegunungan Tengger",
        ],
        correctIndex: 2,
        explanation:
          "Gunung Bukit Raya (2.278 mdpl) terletak di jajaran Pegunungan Schwaner pada perbatasan Kalimantan Barat dan Kalimantan Tengah.",
      },
      {
        id: "q-bukitraya-2",
        mountainId: "mnt-bukit-raya",
        question: "Berapakah ketinggian Puncak Kakam di Gunung Bukit Raya?",
        options: ["2.278 mdpl", "3.027 mdpl", "3.478 mdpl", "1.850 mdpl"],
        correctIndex: 0,
        explanation:
          "Puncak Kakam di Gunung Bukit Raya berketinggian 2.278 mdpl, menjadikannya puncak tertinggi Kalimantan di wilayah Indonesia.",
      },
      {
        id: "q-bukitraya-3",
        mountainId: "mnt-bukit-raya",
        question: "Apa peran utama burung Enggang Gading di ekosistem hutan Bukit Raya?",
        options: [
          "Pemangsa ular di puncak batu",
          "Indikator hutan primer dan penyebar biji pohon hutan tua",
          "Burung air penghuni danau kawah",
          "Penyerbuk utama padang sabana",
        ],
        correctIndex: 1,
        explanation:
          "Enggang Gading bergantung pada pohon Dipterocarpaceae tua berlubang besar sehingga kehadirannya menandakan hutan primer yang masih utuh.",
      },
    ],
  },
];

/**
 * Nexezy — Data Produk & Kategori (frontend only)
 * Semua produk menggunakan foto katalog premium dari Pexels & Wikimedia Commons (CDN, bebas lisensi).
 */

export const categories = [
  {
    id: "fashion",
    name: "Fashion",
    icon: "👕",
    gradient: "linear-gradient(135deg, #fb7185, #e11d48)",
    tagline: "Pakaian trendi untuk semua gaya",
  },
  {
    id: "shoes",
    name: "Shoes",
    icon: "👟",
    gradient: "linear-gradient(135deg, #60a5fa, #2563eb)",
    tagline: "Langkah nyaman setiap hari",
  },
  {
    id: "gadget",
    name: "Gadget",
    icon: "🎧",
    gradient: "linear-gradient(135deg, #a78bfa, #7c3aed)",
    tagline: "Teknologi terkini di genggaman",
  },
  {
    id: "electronics",
    name: "Elektronik",
    icon: "💻",
    gradient: "linear-gradient(135deg, #22d3ee, #0284c7)",
    tagline: "Perangkat pintar untuk rumah & kerja",
  },
  {
    id: "accessories",
    name: "Aksesoris",
    icon: "👜",
    gradient: "linear-gradient(135deg, #fbbf24, #f59e0b)",
    tagline: "Pelengkap gaya terbaikmu",
  },
  {
    id: "sport",
    name: "Olahraga",
    icon: "🏋️",
    gradient: "linear-gradient(135deg, #34d399, #059669)",
    tagline: "Dukung performa terbaikmu",
  },
];

const img = (id) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=900`;

export const products = [
  // ─────────────── SHOES ───────────────
  {
    id: "sneakers-classic",
    name: "Nike Air Force 1 '07",
    price: 1850000,
    originalPrice: 2150000,
    category: "shoes",
    image: img("12611637"),
    images: [
      img("12611637"),
      img("10497369"),
      img("9537431"),
    ],
    rating: 4.9,
    reviews: 820,
    sold: 2450,
    stock: 40,
    isBestSeller: true,
    createdAt: "2026-06-12",
    description:
      "Sepatu ikonik Nike Air Force 1 '07 dengan desain timeless yang sudah legendaris sejak 1982. Upper kulit premium, sol Air-Sole yang empuk, dan gaya all-white yang mudah dipadukan dengan outfit apa pun.",
    features: [
      "Upper kulit premium tahan lama",
      "Sol Air-Sole empuk untuk kenyamanan seharian",
      "Desain klasik ikonik yang timeless",
      "Cocok untuk pria & wanita",
    ],
  },
  {
    id: "runners-pro",
    name: "Adidas Ultraboost Light",
    price: 2950000,
    originalPrice: 3500000,
    category: "shoes",
    image: img("260044"),
    images: [
      img("260044"),
      img("8497536"),
      img("8454904"),
    ],
    rating: 4.8,
    reviews: 410,
    sold: 1320,
    stock: 25,
    isNew: true,
    createdAt: "2026-08-01",
    description:
      "Sepatu lari Adidas Ultraboost Light — sepatu Ultraboost paling ringan yang pernah dibuat. Bantalan Boost responsif menyerap benturan dan mengembalikan energi di setiap langkah. Ringan, elastis, dan nyaman untuk jarak jauh.",
    features: [
      "Bantalan Boost paling ringan & responsif",
      "Upper Primeknit fleksibel mengikuti kaki",
      "Outsole Continental™ grip kuat",
      "Direkomendasikan untuk lari jarak jauh",
    ],
  },
  {
    id: "sneakers-daily",
    name: "New Balance 574",
    price: 1450000,
    originalPrice: 0,
    category: "shoes",
    image: img("10531564"),
    images: [
      img("10531564"),
      img("12607446"),
      img("12284598"),
    ],
    rating: 4.7,
    reviews: 356,
    sold: 1180,
    stock: 55,
    createdAt: "2026-05-20",
    description:
      "New Balance 574 — sneakers klasik yang identik dengan kenyamanan dan gaya kasual. Siluet retro yang awet tren, bahan suede dan mesh berkualitas, serta bantalan ENCAP yang empuk untuk aktivitas harian.",
    features: [
      "Siluet retro yang tak lekang waktu",
      "Bahan suede & mesh premium",
      "Bantalan ENCAP nyaman & tahan lama",
      "Warna netral mudah dipadukan",
    ],
  },
  {
    id: "boots-outdoor",
    name: "Timberland 6-Inch Premium Boots",
    price: 2750000,
    originalPrice: 3250000,
    category: "shoes",
    image: img("9929648"),
    images: [
      img("9929648"),
      img("10939830"),
      img("10855836"),
    ],
    rating: 4.8,
    reviews: 298,
    sold: 940,
    stock: 18,
    createdAt: "2026-04-08",
    description:
      "Boots ikonik Timberland 6-Inch Premium dengan kulit premium water-resistant dan jahitan yang kokoh. Grip kuat untuk berbagai medan — tetap stylish untuk dipakai harian maupun petualangan outdoor.",
    features: [
      "Kulit premium water-resistant",
      "Sol grip anti-slip untuk medan ekstrem",
      "Jahitan kuat tahan lama",
      "Nyaman untuk pemakaian seharian",
    ],
  },
  {
    id: "sneakers-urban",
    name: "Vans Old Skool",
    price: 1150000,
    originalPrice: 0,
    category: "shoes",
    image: img("11220641"),
    images: [
      img("11220641"),
      img("10480303"),
      img("8079829"),
    ],
    rating: 4.6,
    reviews: 477,
    sold: 1690,
    stock: 32,
    createdAt: "2026-07-02",
    description:
      "Vans Old Skool — sneakers streetwear legendaris dengan garis sidestripe khas. Bahan kanvas dan suede yang kokoh, sol waffle grip yang ikonik, dan gaya kasual yang cocok untuk gaya anak kota.",
    features: [
      "Sidestripe khas Vans yang ikonik",
      "Bahan kanvas & suede kokoh",
      "Sol waffle grip tahan lama",
      "Gaya streetwear timeless",
    ],
  },

  // ─────────────── FASHION ───────────────
  {
    id: "hoodie-premium",
    name: "Champion Reverse Weave Hoodie",
    price: 850000,
    originalPrice: 1000000,
    category: "fashion",
    image: img("11340657"),
    images: [
      img("11340657"),
      img("4542845"),
      img("5319513"),
    ],
    rating: 4.8,
    reviews: 464,
    sold: 1780,
    stock: 48,
    isBestSeller: true,
    createdAt: "2026-06-25",
    description:
      "Hoodie Champion Reverse Weave yang legendaris — bahan fleece tebal yang tidak melar, jahitan cross-grain anti kerut, dan logo C khas di lengan. Hangat, awet, dan nyaman dipakai santai maupun hangout.",
    features: [
      "Bahan fleece tebal anti melar",
      "Jahitan Reverse Weave anti kerut",
      "Logo C khas Champion di lengan",
      "Hangat & awet bertahun-tahun",
    ],
  },
  {
    id: "tshirt-basic",
    name: "Levi's Graphic Tee",
    price: 420000,
    originalPrice: 500000,
    category: "fashion",
    image: img("9775889"),
    images: [
      img("9775889"),
      img("5524414"),
      img("4115035"),
    ],
    rating: 4.7,
    reviews: 640,
    sold: 2350,
    stock: 120,
    isNew: true,
    createdAt: "2026-07-15",
    description:
      "Kaos graphic Levi's dengan bahan katun 100% yang adem dan nyaman. Potongan regular fit yang pas, jahitan rapi, dan desain grafis ikonik — wajib punya untuk koleksi lemari.",
    features: [
      "Katun 100% adem & nyaman",
      "Potongan regular fit",
      "Desain grafis ikonik Levi's",
      "Ukuran S–XXL",
    ],
  },
  {
    id: "jacket-urban",
    name: "The North Face Resolve Jacket",
    price: 1250000,
    originalPrice: 1500000,
    category: "fashion",
    image: img("8497715"),
    images: [
      img("8497715"),
      img("6778573"),
      img("6778574"),
    ],
    rating: 4.8,
    reviews: 243,
    sold: 810,
    stock: 27,
    createdAt: "2026-03-30",
    description:
      "Jaket The North Face Resolve — windbreaker ringan dengan teknologi DryVent™ yang tahan angin dan air. Mudah dilipat dan dibawa ke mana-mana, cocok untuk cuaca tak menentu sekaligus tampil stylish.",
    features: [
      "Teknologi DryVent™ anti angin & air",
      "Ringan & mudah dilipat",
      "Hood dan kantong zipper",
      "Desain outdoor modern",
    ],
  },
  {
    id: "hoodie-oversize",
    name: "Stüssy Basic Hoodie",
    price: 1350000,
    originalPrice: 0,
    category: "fashion",
    image: img("14241847"),
    images: [
      img("14241847"),
      img("1601162"),
      img("10510064"),
    ],
    rating: 4.7,
    reviews: 388,
    sold: 1420,
    stock: 36,
    createdAt: "2026-05-05",
    description:
      "Hoodie oversize Stüssy dengan cutting street style yang lagi tren. Bahan fleece tebal dan hangat, logo signature Stüssy, dan siluet boxy yang nyaman — pilihan utama gaya streetwear.",
    features: [
      "Cutting oversize boxy trendi",
      "Bahan fleece tebal & hangat",
      "Logo signature Stüssy",
      "Warna streetwear populer",
    ],
  },
  {
    id: "shirt-formal",
    name: "Zara Slim Fit Shirt",
    price: 650000,
    originalPrice: 750000,
    category: "fashion",
    image: img("3023669"),
    images: [
      img("3023669"),
      img("652349"),
      img("8468727"),
    ],
    rating: 4.6,
    reviews: 192,
    sold: 680,
    stock: 45,
    createdAt: "2026-02-18",
    description:
      "Kemeja formal Zara slim fit yang rapi untuk kantor maupun acara resmi. Bahan cotton blend yang tidak mudah kusut, potongan modern, dan detail kancing premium — selalu terlihat profesional.",
    features: [
      "Potongan slim fit modern",
      "Bahan anti kusut",
      "Detail kancing premium",
      "Nyaman dipakai seharian",
    ],
  },

  // ─────────────── GADGET ───────────────
  {
    id: "headphones-pro",
    name: "Sony WH-1000XM5",
    price: 4500000,
    originalPrice: 5200000,
    category: "gadget",
    image: img("12877816"),
    images: [
      img("12877816"),
      img("5382359"),
      img("10292805"),
    ],
    rating: 4.9,
    reviews: 730,
    sold: 2620,
    stock: 30,
    isBestSeller: true,
    createdAt: "2026-06-01",
    description:
      "Headphone wireless Sony WH-1000XM5 dengan Active Noise Cancelling terbaik di kelasnya. Suara jernih berteknologi DSEE Extreme, baterai 30 jam, dan desain minimalis yang elegan untuk fokus dalam suasana apa pun.",
    features: [
      "Active Noise Cancelling (ANC) terdepan",
      "Baterai hingga 30 jam pemakaian",
      "Bluetooth 5.2 koneksi stabil",
      "Earcup empuk nyaman dipakai lama",
    ],
  },
  {
    id: "smartwatch-s1",
    name: "Apple Watch Series 10",
    price: 6500000,
    originalPrice: 7500000,
    category: "gadget",
    image: img("9584702"),
    images: [
      img("9584702"),
      img("31406895"),
      img("5083218"),
    ],
    rating: 4.9,
    reviews: 505,
    sold: 1540,
    stock: 22,
    isNew: true,
    createdAt: "2026-08-05",
    description:
      "Apple Watch Series 10 dengan layar paling besar dan tipis yang pernah ada. Fitur kesehatan lengkap — monitor detak jantung, ECG, deteksi apnea tidur — plus baterai yang lebih awet. Smartwatch paling canggih di pergelanganmu.",
    features: [
      "Layar terbesar & paling tipis",
      "Deteksi apnea tidur & ECG",
      "Monitor detak jantung & SpO2",
      "Tahan air 50 meter",
    ],
  },
  {
    id: "earbuds-air",
    name: "Apple AirPods Pro 2",
    price: 3200000,
    originalPrice: 3800000,
    category: "gadget",
    image: img("13034999"),
    images: [
      img("13034999"),
      img("10357014"),
      img("4812923"),
    ],
    rating: 4.8,
    reviews: 688,
    sold: 3140,
    stock: 60,
    createdAt: "2026-04-22",
    description:
      "AirPods Pro 2 dengan Active Noise Cancelling 2x lebih kuat dan Adaptive Audio yang pintar. Chip H2 menghasilkan suara jernih, battery case tahan lama, dan fitur kontrol sentuh — teman ideal musik dan meeting online.",
    features: [
      "ANC 2x lebih kuat + Adaptive Audio",
      "Chip H2 dengan suara superior",
      "Baterai total hingga 30 jam",
      "Tahan air & keringat IP54",
    ],
  },
  {
    id: "controller-x",
    name: "Xbox Wireless Controller",
    price: 1050000,
    originalPrice: 1250000,
    category: "gadget",
    image: img("5626849"),
    images: [
      img("5626849"),
      img("8948069"),
      img("4068701"),
    ],
    rating: 4.7,
    reviews: 321,
    sold: 1260,
    stock: 34,
    createdAt: "2026-03-10",
    description:
      "Xbox Wireless Controller dengan desain ergonomis, tombol responsif, dan koneksi multi-platform. Grip bertekstur anti-slip dan fitur share button — siap menemani sesi gaming yang lebih seru.",
    features: [
      "Kompatibel Xbox, PC, & mobile",
      "Tombol responsif & tahan lama",
      "Desain ergonomis anti pegal",
      "Koneksi wireless & USB-C",
    ],
  },
  {
    id: "keyboard-mech",
    name: "Logitech G915 TKL",
    price: 2800000,
    originalPrice: 3300000,
    category: "gadget",
    image: img("9020272"),
    images: [
      img("9020272"),
      img("5380584"),
      img("7915287"),
    ],
    rating: 4.8,
    reviews: 274,
    sold: 820,
    stock: 19,
    createdAt: "2026-05-28",
    description:
      "Keyboard mechanical wireless Logitech G915 TKL dengan switch Low Profile GL yang cepat dan presisi. RGB LIGHTSYNC customizable, bodi aluminium kokoh, dan baterai hingga 40 jam — keyboard gaming premium.",
    features: [
      "Switch Low Profile GL Tactile",
      "RGB LIGHTSYNC per-key",
      "Wireless LIGHTSPEED 1ms",
      "Rangka aluminium kokoh",
    ],
  },

  // ─────────────── ELEKTRONIK ───────────────
  {
    id: "laptop-pro",
    name: "Apple MacBook Air M3",
    price: 18500000,
    originalPrice: 21000000,
    category: "electronics",
    image: img("812264"),
    images: [
      img("812264"),
      img("6581378"),
      img("12985958"),
    ],
    rating: 4.9,
    reviews: 196,
    sold: 430,
    stock: 12,
    isBestSeller: true,
    createdAt: "2026-07-10",
    description:
      "MacBook Air dengan chip Apple M3 yang super cepat dan efisien. Desain tipis dan ringan, layar Liquid Retina tajam, dan baterai tahan hingga 18 jam — laptop sempurna untuk kerja, kuliah, dan kreativitas.",
    features: [
      "Chip Apple M3 super cepat",
      "Layar Liquid Retina 13.6 inci",
      "RAM 8–24GB + SSD hingga 2TB",
      "Baterai tahan hingga 18 jam",
    ],
  },
  {
    id: "speaker-boom",
    name: "JBL Charge 5",
    price: 1900000,
    originalPrice: 2300000,
    category: "electronics",
    image: img("4917455"),
    images: [
      img("4917455"),
      img("9767551"),
      img("9767549"),
    ],
    rating: 4.7,
    reviews: 510,
    sold: 1930,
    stock: 26,
    createdAt: "2026-04-15",
    description:
      "Speaker bluetooth JBL Charge 5 dengan suara JBL Original Pro yang menggelegar. Waterproof IP67, baterai 20 jam, dan bisa mengisi daya ponselmu — teman setia piknik dan acara seru.",
    features: [
      "Suara JBL Original Pro bass kuat",
      "Waterproof & dustproof IP67",
      "Baterai tahan 20 jam",
      "Bisa charge ponsel (powerbank)",
    ],
  },
  {
    id: "phone-x15",
    name: "Samsung Galaxy S24 Ultra",
    price: 19900000,
    originalPrice: 22500000,
    category: "electronics",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Samsung_Galaxy_S24_Ultra.jpg/960px-Samsung_Galaxy_S24_Ultra.jpg",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Samsung_Galaxy_S24_Ultra.jpg/960px-Samsung_Galaxy_S24_Ultra.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Samsung_Galaxy_S24_Ultra_with_retail_box%2C_front.jpg/960px-Samsung_Galaxy_S24_Ultra_with_retail_box%2C_front.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Samsung_Galaxy_S24_Ultra_with_retail_box%2C_rear.jpg/960px-Samsung_Galaxy_S24_Ultra_with_retail_box%2C_rear.jpg",
    ],
    rating: 4.9,
    reviews: 360,
    sold: 840,
    stock: 20,
    isNew: true,
    createdAt: "2026-08-08",
    description:
      "Samsung Galaxy S24 Ultra dengan Galaxy AI dan kamera 200MP terbaik di kelasnya. Layar AMOLED 120Hz yang memukau, S Pen bawaan, dan performa Snapdragon 8 Gen 3 — flagship paling serba bisa.",
    features: [
      "Kamera 200MP + Galaxy AI",
      "Layar AMOLED 6.8 inci 120Hz",
      "S Pen bawaan",
      "Snapdragon 8 Gen 3 for Galaxy",
    ],
  },
  {
    id: "camera-instant",
    name: "Fujifilm Instax Mini 12",
    price: 1300000,
    originalPrice: 0,
    category: "electronics",
    image: img("5981795"),
    images: [
      img("5981795"),
      img("3597768"),
      img("8094123"),
    ],
    rating: 4.6,
    reviews: 164,
    sold: 480,
    stock: 15,
    createdAt: "2026-02-01",
    description:
      "Kamera instan Fujifilm Instax Mini 12 yang langsung mencetak momen berharga. Desain compact pastel, lensa selfie otomatis, dan mudah dibawa ke mana pun — kenangan jadi nyata dalam hitungan detik.",
    features: [
      "Cetak foto instan langsung",
      "Lensa selfie dengan cermin",
      "Desain compact & stylish",
      "Mudah digunakan siapa saja",
    ],
  },

  // ─────────────── AKSESORIS ───────────────
  {
    id: "backpack-travel",
    name: "Herschel Little America",
    price: 1600000,
    originalPrice: 1900000,
    category: "accessories",
    image: img("9629915"),
    images: [
      img("9629915"),
      img("4881124"),
      img("6395044"),
    ],
    rating: 4.8,
    reviews: 232,
    sold: 870,
    stock: 38,
    createdAt: "2026-05-12",
    description:
      "Ransel Herschel Little America dengan desain klasik mountaineering dan penutup magnetik khas. Kompartemen laptop 15 inci, bahan kanvas premium, dan kapasitas lega untuk perjalanan jauh maupun harian.",
    features: [
      "Desain klasik dengan penutup magnetik",
      "Kompartemen laptop 15 inci",
      "Bahan kanvas premium tahan air",
      "Kapasitas 25L lega",
    ],
  },
  {
    id: "sunglasses-classic",
    name: "Ray-Ban Classic Wayfarer",
    price: 2200000,
    originalPrice: 2600000,
    category: "accessories",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Ray-Ban_Classic_Wayfarer_RB5121_47-22.jpg/960px-Ray-Ban_Classic_Wayfarer_RB5121_47-22.jpg",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Ray-Ban_Classic_Wayfarer_RB5121_47-22.jpg/960px-Ray-Ban_Classic_Wayfarer_RB5121_47-22.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Ray-Ban%2C_New_Wayfarer_-_1.jpg/960px-Ray-Ban%2C_New_Wayfarer_-_1.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Ray-Ban%2C_New_Wayfarer_-_2.jpg/960px-Ray-Ban%2C_New_Wayfarer_-_2.jpg",
    ],
    rating: 4.7,
    reviews: 410,
    sold: 1890,
    stock: 70,
    createdAt: "2026-03-05",
    description:
      "Ray-Ban Classic Wayfarer — ikon gaya yang tidak pernah mati sejak 1952. Frame asetat premium, lensa dengan perlindungan UV 100%, dan desain unisex yang cocok untuk semua bentuk wajah.",
    features: [
      "Frame asetat premium ikonik",
      "Lensa UV 100% perlindungan penuh",
      "Desain klasik unisex",
      "Bonus kotak & kain pembersih",
    ],
  },
  {
    id: "wallet-leather",
    name: "Fossil Derrick Leather Wallet",
    price: 950000,
    originalPrice: 1150000,
    category: "accessories",
    image: img("7598668"),
    images: [
      img("7598668"),
      img("7085786"),
      img("10634549"),
    ],
    rating: 4.8,
    reviews: 287,
    sold: 1160,
    stock: 42,
    isBestSeller: true,
    createdAt: "2026-06-18",
    description:
      "Dompet kulit premium Fossil dengan jahitan rapi dan 8 slot kartu. Kulit asli yang semakin bagus seiring pemakaian, desain elegan, dan RFID blocking untuk keamanan ekstra.",
    features: [
      "Kulit asli premium",
      "8 slot kartu + 2 slot uang",
      "RFID blocking",
      "Jahitan detail rapi",
    ],
  },
  {
    id: "perfume-night",
    name: "Dior Sauvage EDP 100ml",
    price: 2100000,
    originalPrice: 2500000,
    category: "accessories",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Dior_Sauvage_Verpackung.jpg/960px-Dior_Sauvage_Verpackung.jpg",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Dior_Sauvage_Verpackung.jpg/960px-Dior_Sauvage_Verpackung.jpg",
      img("12562773"),
      img("17945896"),
    ],
    rating: 4.9,
    reviews: 545,
    sold: 1420,
    stock: 33,
    isNew: true,
    createdAt: "2026-07-28",
    description:
      "Dior Sauvage Eau de Parfum — aroma maskulin yang tahan lama dan berkarakter. Kombinasi bergamot Calabria yang segar dengan amberwood dan nuansa spicy — signature scent untuk kesan pertama yang kuat.",
    features: [
      "Long lasting hingga 12 jam",
      "Aroma fresh & spicy khas Dior",
      "Botol elegan 100ml",
      "Cocok untuk pria modern",
    ],
  },

  // ─────────────── OLAHRAGA ───────────────
  {
    id: "dumbbell-set",
    name: "Bowflex SelectTech 552",
    price: 3500000,
    originalPrice: 4200000,
    category: "sport",
    image: img("3931367"),
    images: [
      img("3931367"),
      img("6550849"),
      img("4793245"),
    ],
    rating: 4.8,
    reviews: 188,
    sold: 640,
    stock: 24,
    createdAt: "2026-04-02",
    description:
      "Dumbbell adjustable Bowflex SelectTech 552 — satu dumbbell menggantikan 15 beban (2,5–24 kg). Ganti beban cukup dengan memutar dial, hemat ruang, dan cocok untuk latihan kekuatan di rumah.",
    features: [
      "15 level beban (2,5–24 kg)",
      "Ganti beban dengan dial",
      "Hemat ruang di rumah",
      "Desain kokoh tahan lama",
    ],
  },
  {
    id: "training-tee",
    name: "Nike Dri-FIT Training Tee",
    price: 450000,
    originalPrice: 550000,
    category: "sport",
    image: img("12914076"),
    images: [
      img("12914076"),
      img("11219264"),
      img("4761346"),
    ],
    rating: 4.7,
    reviews: 345,
    sold: 1240,
    stock: 58,
    createdAt: "2026-05-30",
    description:
      "Kaos training Nike Dri-FIT dengan teknologi yang menyerap keringat dengan cepat. Ringan, fleksibel, dan bebas bergerak untuk semua jenis latihan — dari gym hingga lari pagi.",
    features: [
      "Teknologi Dri-FIT cepat kering",
      "Ringan & fleksibel",
      "Anti bau & anti bakteri",
      "Jahitan flatlock anti lecet",
    ],
  },
  {
    id: "resistance-band",
    name: "TheraBand Resistance Bands Set",
    price: 350000,
    originalPrice: 420000,
    category: "sport",
    image: img("6516206"),
    images: [
      img("6516206"),
      img("4148956"),
      img("863977"),
    ],
    rating: 4.6,
    reviews: 167,
    sold: 780,
    stock: 66,
    createdAt: "2026-03-22",
    description:
      "Set resistance band TheraBand 5 level dengan kekuatan berbeda (kuning–emas). Lateks premium yang elastis dan awet — serbaguna untuk latihan di rumah, gym, maupun fisioterapi.",
    features: [
      "5 level resistensi",
      "Lateks premium elastis",
      "Termasuk tas penyimpanan",
      "Buku panduan latihan",
    ],
  },
];

/** Produk terbaru (untuk section Home) */
export const latestProducts = [...products]
  .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  .slice(0, 8);

/** Produk terlaris (untuk section Home) */
export const bestSellerProducts = [
  ...products.filter((p) => p.isBestSeller),
  ...products.filter((p) => !p.isBestSeller).sort((a, b) => b.sold - a.sold),
].slice(0, 8);

export const getProduct = (id) => products.find((p) => p.id === id);

export const getCategory = (id) => categories.find((c) => c.id === id);

export const getProductsByCategory = (id) =>
  products.filter((p) => p.category === id);

export const getRelatedProducts = (product, limit = 4) =>
  products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, limit);

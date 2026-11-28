export type StationId = "overview" | "karya" | "layanan" | "proses" | "faq" | "kontak";

export interface StationMeta {
  id: Exclude<StationId, "overview">;
  code: string;
  label: string;
  objectName: string;
  anchor: [number, number, number];
  cameraPos: [number, number, number];
  cameraTarget: [number, number, number];
}

export interface ProjectScreen {
  label: string;
  src: string;
  alt: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  tag: string;
  year: string;
  region: string;
  description: string;
  deliverables: string[];
  screens: ProjectScreen[];
  topic: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  brief: string;
  detail: string;
  scope: string[];
  topic: string;
  timeline?: string;
  featured?: boolean;
}

export interface ProcessStep {
  step: string;
  title: string;
  detail: string;
  output?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category?: "jasa" | "template";
}

export const OVERVIEW_CAMERA = {
  pos: [4.65, 3.38, 4.75] as [number, number, number],
  target: [-0.26, 1.34, -0.32] as [number, number, number],
};

export const STATIONS: StationMeta[] = [
  {
    id: "karya",
    code: "01",
    label: "Karya",
    objectName: "Monitor Utama",
    anchor: [0.55, 2.52, -2.28],
    cameraPos: [1.55, 2.02, 1.05],
    cameraTarget: [0.95, 1.62, -2.25],
  },
  {
    id: "layanan",
    code: "02",
    label: "Layanan",
    objectName: "Papan Arsitektur",
    anchor: [-3.12, 2.94, 0.22],
    cameraPos: [0.65, 2.18, 1.15],
    cameraTarget: [-3.15, 1.92, -0.15],
  },
  {
    id: "proses",
    code: "03",
    label: "Alur Kerja",
    objectName: "Sofa Lounge",
    anchor: [-2.25, 2.04, 1.85],
    cameraPos: [1.35, 2.25, 3.65],
    cameraTarget: [-2.05, 1.02, 1.95],
  },
  {
    id: "faq",
    code: "04",
    label: "FAQ",
    objectName: "Rak Arsip",
    anchor: [-2.52, 2.55, -2.52],
    cameraPos: [0.65, 2.15, 0.75],
    cameraTarget: [-2.15, 1.45, -2.45],
  },
  {
    id: "kontak",
    code: "05",
    label: "WhatsApp",
    objectName: "HP di Karpet",
    anchor: [-0.32, 0.35, 0.24],
    cameraPos: [0.95, 2.05, 2.35],
    cameraTarget: [-0.15, 0.12, 0.22],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "kedai-bungadi",
    index: "01",
    title: "Wedang Uwuh Bu Ngadi",
    tag: "Web & QR Order",
    year: "2026",
    region: "Patuk, Gunungkidul",
    description:
      "Website kedai dan sistem pemesanan mandiri lewat scan QR meja tanpa antre kasir, dilengkapi cache PWA agar menu tetap terbuka saat sinyal terbatas.",
    deliverables: ["Profil Kedai", "QR Order Meja", "PWA Offline Cache", "Panel Kasir"],
    screens: [
      {
        label: "Halaman Kedai",
        src: "/assets/projects/kedai-bungadi.webp",
        alt: "Tampilan halaman depan website Wedang Uwuh Bu Ngadi",
      },
      {
        label: "Menu QR Meja",
        src: "/assets/projects/bungadi-meja.webp",
        alt: "Antarmuka pemesanan QR meja Wedang Uwuh Bu Ngadi",
      },
    ],
    topic: "website dan sistem pemesanan QR seperti Wedang Uwuh Bu Ngadi",
  },
  {
    id: "fsldk-diy",
    index: "02",
    title: "FSLDK D.I. Yogyakarta",
    tag: "Portal & Monitoring",
    year: "2026",
    region: "D.I. Yogyakarta",
    description:
      "Portal koordinasi 43 Lembaga Dakwah Kampus di 5 kabupaten/kota dengan peta jaringan interaktif, smart routing WhatsApp, dan panel monitoring.",
    deliverables: ["Peta 43 LDK", "Smart Routing WA", "Portal Monitoring", "REST API"],
    screens: [
      {
        label: "Portal Publik",
        src: "/assets/projects/fsldk-diy.webp",
        alt: "Halaman utama Portal FSLDK D.I. Yogyakarta",
      },
    ],
    topic: "portal organisasi dan sistem monitoring seperti FSLDK DIY",
  },
  {
    id: "tara-rekayasa",
    index: "03",
    title: "Tara Rekayasa",
    tag: "Company Profile · 3D",
    year: "2026",
    region: "Indonesia",
    description:
      "Company profile perusahaan teknik berdesain editorial dengan panggung WebGL 3D dan diagram anatomi identitas interaktif.",
    deliverables: ["Desain Editorial", "WebGL 3D", "Diagram Interaktif", "Responsif"],
    screens: [
      {
        label: "Anatomi Identitas",
        src: "/assets/projects/tara-rekayasa.webp",
        alt: "Tampilan diagram anatomi interaktif pada website Tara Rekayasa",
      },
    ],
    topic: "company profile interaktif seperti Tara Rekayasa",
  },
  {
    id: "gk-yogyakarta",
    index: "04",
    title: "Garuda Keadilan DIY",
    tag: "Portal & CMS",
    year: "2026",
    region: "D.I. Yogyakarta",
    description:
      "Website resmi organisasi wilayah untuk publikasi program dan agenda lintas 5 kabupaten/kota dilengkapi CMS admin mandiri.",
    deliverables: ["Portal Wilayah", "Manajemen Agenda", "CMS Admin", "Backend API"],
    screens: [
      {
        label: "Beranda & Agenda",
        src: "/assets/projects/gk-yogyakarta.webp",
        alt: "Tampilan beranda portal Garuda Keadilan DIY",
      },
    ],
    topic: "website company profile dengan CMS admin seperti Garuda Keadilan DIY",
  },
  {
    id: "nikky-pos",
    index: "05",
    title: "Nikky Frozen POS",
    tag: "Kasir & Stok",
    year: "2026",
    region: "Indonesia",
    description:
      "Aplikasi Point of Sale dan manajemen stok produk frozen food dengan autentikasi staf serta pencatatan transaksi harian terpusat.",
    deliverables: ["Kasir POS", "Kontrol Stok", "Akses Staf", "Arsitektur API"],
    screens: [
      {
        label: "Sistem POS",
        src: "/assets/projects/nikky-pos.webp",
        alt: "Antarmuka masuk sistem kasir Nikky Frozen POS",
      },
    ],
    topic: "aplikasi kasir POS dan stok custom seperti Nikky Frozen POS",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "company-profile",
    title: "Company Profile",
    brief: "Statis atau CMS · Responsif · SEO Dasar",
    detail:
      "Website profil usaha custom mengikuti karakter brand Anda — cepat dibuka di HP maupun desktop, lengkap dengan struktur layanan, peta lokasi, dan jalur kontak WhatsApp.",
    scope: [
      "Desain custom sesuai identitas brand",
      "Responsif HP & desktop + kecepatan optimal",
      "SEO dasar, peta lokasi & tombol WhatsApp",
      "Opsi statis ringan atau panel admin (CMS)",
    ],
    topic: "pembuatan Company Profile",
    timeline: "7–14 hari kerja",
    featured: true,
  },
  {
    id: "portofolio",
    title: "Website Portofolio",
    brief: "Personal · Studio · Galeri Karya & CV",
    detail:
      "Etalase pribadi dengan domain atas nama sendiri untuk memamerkan karya, studi kasus, dan pengalaman agar calon klien atau rekruter langsung percaya.",
    scope: [
      "Galeri karya & halaman studi kasus rapi",
      "Profil singkat, CV & tombol unduh PDF",
      "Domain pribadi, responsif & SEO dasar",
      "Mudah dibagikan di bio & proposal",
    ],
    topic: "pembuatan Website Portofolio",
    timeline: "5–10 hari kerja",
    featured: true,
  },
  {
    id: "toko-online",
    title: "Toko Online",
    brief: "Katalog Produk · Payment Gateway · Kurir",
    detail:
      "Kanal jualan milik sendiri dengan pengalaman belanja menyatu bersama brand, terhubung ke pembayaran otomatis atau pemesanan langsung ke WhatsApp.",
    scope: [
      "Katalog produk & keranjang belanja",
      "Integrasi VA, QRIS & e-wallet",
      "Cek ongkir & kurir otomatis",
      "Kelola stok, promo & laporan pesanan",
    ],
    topic: "pembuatan Toko Online",
    timeline: "2–4 minggu",
  },
  {
    id: "erp-custom",
    title: "ERP & Aplikasi Custom",
    brief: "POS · Inventory · Hak Akses Tim",
    detail:
      "Sistem operasional yang dibangun mengikuti alur kerja nyata perusahaan Anda, dengan ruang lingkup modul disepakati tertulis sejak awal.",
    scope: [
      "Inventory, POS, Keuangan, HRD & CRM",
      "Hak akses jabatan & jejak audit",
      "Dasbor laporan & ekspor Excel/PDF",
      "Arsitektur API & database mandiri",
    ],
    topic: "pembuatan ERP & Aplikasi Custom",
    timeline: "Sesuai ruang lingkup modul",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Brief & Diskusi",
    detail: "Ceritakan kebutuhan Anda lewat WhatsApp. Diskusi awal gratis.",
    output: "Arah proyek & daftar kebutuhan",
  },
  {
    step: "02",
    title: "Rancangan & Penawaran",
    detail: "Struktur halaman, arah tampilan, timeline, dan biaya disepakati tertulis sebelum coding.",
    output: "Penawaran jelas tanpa biaya tersembunyi",
  },
  {
    step: "03",
    title: "Pengerjaan & Pratinjau",
    detail: "Progres bisa langsung Anda buka dan cek lewat tautan preview live di tiap tahap.",
    output: "Link pratinjau + ruang revisi terarah",
  },
  {
    step: "04",
    title: "Tayang & Serah Terima",
    detail: "Website online di domain Anda beserta kepemilikan penuh source code dan seluruh akses.",
    output: "100% source code & akses milik Anda",
  },
];

export const FAQS: FaqItem[] = [
  {
    category: "jasa",
    question: "Belum punya konsep atau desain, bisa dibantu dari nol?",
    answer:
      "Bisa. Cukup ceritakan bidang usaha dan target pengunjung lewat brief WhatsApp, kami bantu susun struktur halaman, arah visual, hingga daftar fiturnya.",
  },
  {
    category: "jasa",
    question: "Bedanya website statis dan dinamis (CMS)?",
    answer:
      "Statis lebih ringan, sangat cepat, dan cocok untuk company profile atau portofolio yang jarang berubah. Dinamis punya panel admin (CMS) agar tim Anda bisa tambah artikel atau proyek sendiri tanpa menyentuh kode.",
  },
  {
    category: "jasa",
    question: "Apakah source code dan akses benar-benar jadi milik klien?",
    answer:
      "Ya. Setelah selesai dan serah terima, seluruh source code, database jika ada, serta akses domain/hosting sepenuhnya milik Anda tanpa biaya sewa tersembunyi.",
  },
  {
    category: "jasa",
    question: "Berapa biayanya, apakah termasuk domain & hosting?",
    answer:
      "Biaya menyesuaikan jumlah halaman, kebutuhan CMS, dan fitur khusus. Konsultasi awal gratis, lalu rincian biaya termasuk opsi domain dan hosting tertulis jelas di penawaran sebelum mulai.",
  },
  {
    category: "jasa",
    question: "Ada dukungan teknis setelah website tayang?",
    answer:
      "Ada. Garansi perbaikan bug setelah tayang serta opsi pemeliharaan rutin disepakati tertulis di awal proyek.",
  },
  {
    category: "template",
    question: "Bagaimana cara membeli template VORDEV?",
    answer:
      "Buka halaman Katalog Template, pilih desain yang cocok, lalu klik Beli di Lynk.id. Pembayaran bisa lewat QRIS, e-wallet, atau transfer bank, dan file langsung dikirim otomatis oleh Lynk.id setelah lunas.",
  },
  {
    category: "template",
    question: "Setelah beli template, bagaimana cara mengganti teks & fotonya?",
    answer:
      "Setiap paket ZIP sudah berisi source code rapi beserta panduan langkah demi langkah cara mengganti teks, logo, foto, dan cara upload ke hosting gratis seperti Vercel atau Netlify.",
  },
  {
    category: "template",
    question: "Kalau tidak paham coding, bisa minta bantu pasang template?",
    answer:
      "Bisa. Setelah membeli template di Lynk.id, Anda cukup klik tombol Minta Bantu Pasang via WhatsApp lalu kirim teks, logo, dan foto — kami bantu sesuaikan sampai website Anda tayang.",
  },
];

// shortcut: data dummy, hanya tampil di mode dev (lihat PageSections). Ganti dengan data asli lalu hapus `dummy`.
export const FOUNDER = {
  name: "Nama Founder",
  role: "Founder & developer VORDEV",
  photo: "", // isi path foto, contoh "/assets/founder.jpg"
  dummy: true,
};

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  dummy?: boolean;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Dari brief sampai website company profile kami tayang, semua dibahas jelas lewat WhatsApp. Revisi ditanggapi cepat.",
    name: "Nama Klien",
    role: "Company profile · Yogyakarta",
    dummy: true,
  },
  {
    quote: "Portofolio saya sekarang punya domain sendiri dan gampang dibagikan ke calon klien. Tampilannya rapi di HP.",
    name: "Nama Klien",
    role: "Website portofolio · Desainer",
    dummy: true,
  },
  {
    quote: "Source code dan aksesnya diserahkan penuh, jadi tim kami bisa lanjut kelola sendiri.",
    name: "Nama Klien",
    role: "Company profile · Organisasi",
    dummy: true,
  },
];

export interface TemplateItem {
  id: string;
  title: string;
  category: "Portofolio" | "Company profile";
  price: string;
  description: string;
  includes: string[];
  images: string[]; // gambar pertama jadi sampul kotak
  video?: string; // link embed YouTube, contoh "https://www.youtube-nocookie.com/embed/ID"
  lynkUrl: string; // kosong = belum rilis: tampil "Segera rilis" + tombol minta dikabari lewat WhatsApp
  demoUrl?: string; // link demo online, kosong = tombol demo disembunyikan
  dummy?: boolean;
}

// shortcut: data dummy (gambar pinjam dari karya), hanya tampil di mode dev. Ganti dengan template asli lalu hapus `dummy`.
export const TEMPLATES: TemplateItem[] = [
  {
    id: "index",
    title: "Index",
    category: "Portofolio",
    price: "", // diisi saat rilis, contoh "Rp199.000"
    description:
      "Portofolio untuk desainer, developer, dan kreatif: nama besar dengan foto, karya yang bergeser saat di-scroll, halaman studi kasus untuk tiap proyek, dan 4 pilihan warna.",
    includes: [
      "7 bagian + halaman detail tiap proyek",
      "4 pilihan warna, termasuk mode gelap",
      "Semua isi diatur dari satu file",
      "Judul, deskripsi, dan preview WhatsApp per halaman",
      "Panduan lengkap berbahasa Indonesia",
    ],
    images: [
      "/assets/templates/index-1.webp",
      "/assets/templates/index-2.webp",
      "/assets/templates/index-3.webp",
      "/assets/templates/index-4.webp",
      "/assets/templates/index-5.webp",
    ],
    lynkUrl: "",
    demoUrl: "",
  },
  {
    id: "portofolio-minimal",
    title: "Folio Minimal",
    category: "Portofolio",
    price: "Rp149.000",
    description: "Satu halaman untuk desainer atau fotografer: galeri karya besar, profil singkat, dan tombol WhatsApp.",
    includes: ["1 halaman responsif", "Galeri karya", "Panduan ganti isi", "Panduan upload ke hosting"],
    images: ["/assets/projects/kedai-bungadi.webp", "/assets/projects/bungadi-meja.webp"],
    lynkUrl: "https://lynk.id/",
    dummy: true,
  },
  {
    id: "portofolio-cv",
    title: "CV Online",
    category: "Portofolio",
    price: "Rp99.000",
    description: "CV dalam bentuk website: riwayat kerja, keahlian, dan tombol unduh PDF untuk dilampirkan saat melamar.",
    includes: ["1 halaman responsif", "Tombol unduh CV", "Panduan ganti isi"],
    images: ["/assets/projects/fsldk-diy.webp"],
    lynkUrl: "https://lynk.id/",
    dummy: true,
  },
  {
    id: "portofolio-kreatif",
    title: "Studio Kreatif",
    category: "Portofolio",
    price: "Rp199.000",
    description: "Portofolio multi-halaman untuk studio kecil, dengan halaman studi kasus per proyek.",
    includes: ["4 halaman", "Halaman studi kasus", "Form kontak", "Panduan ganti isi"],
    images: ["/assets/projects/gk-yogyakarta.webp"],
    lynkUrl: "https://lynk.id/",
    dummy: true,
  },
  {
    id: "compro-jasa",
    title: "Compro Jasa",
    category: "Company profile",
    price: "Rp249.000",
    description: "Company profile untuk bisnis jasa: layanan, keunggulan, peta lokasi, dan tombol WhatsApp.",
    includes: ["5 halaman", "Peta lokasi", "SEO dasar", "Panduan upload ke hosting"],
    images: ["/assets/projects/tara-rekayasa.webp"],
    lynkUrl: "https://lynk.id/",
    dummy: true,
  },
  {
    id: "compro-organisasi",
    title: "Compro Organisasi",
    category: "Company profile",
    price: "Rp249.000",
    description: "Untuk organisasi dan komunitas: profil, struktur pengurus, agenda, dan berita kegiatan.",
    includes: ["5 halaman", "Halaman berita", "Struktur pengurus", "Panduan ganti isi"],
    images: ["/assets/projects/fsldk-diy.webp", "/assets/projects/gk-yogyakarta.webp"],
    lynkUrl: "https://lynk.id/",
    dummy: true,
  },
  {
    id: "compro-umkm",
    title: "Compro UMKM",
    category: "Company profile",
    price: "Rp179.000",
    description: "Profil usaha untuk UMKM: produk unggulan, jam buka, lokasi, dan pesan lewat WhatsApp.",
    includes: ["3 halaman", "Katalog produk", "Peta lokasi", "Panduan ganti isi"],
    images: ["/assets/projects/nikky-pos.webp"],
    lynkUrl: "https://lynk.id/",
    dummy: true,
  },
  {
    id: "compro-konsultan",
    title: "Compro Konsultan",
    category: "Company profile",
    price: "Rp229.000",
    description: "Untuk konsultan dan firma kecil: profil tim, layanan, dan klien yang pernah ditangani.",
    includes: ["4 halaman", "Profil tim", "SEO dasar", "Panduan ganti isi"],
    images: ["/assets/projects/tara-rekayasa.webp"],
    lynkUrl: "https://lynk.id/",
    dummy: true,
  },
];

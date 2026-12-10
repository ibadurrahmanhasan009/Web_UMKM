export type MenuCategory = "food" | "drink";

export type MenuFilterTab = "all" | "food" | "drink" | "bestseller";

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  description: string;
  isBestSeller: boolean;
  highlightTag?: string;
}

export interface ShowcaseDish {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  priceLabel: string;
}

export interface HeroSlide {
  id: string;
  kicker: string;
  title: string;
  priceLabel: string;
  image: string;
  alt: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BUSINESS_INFO = {
  name: "Warung Makan Mbak Merry",
  establishedYear: 2016,
  tagline: "Masakan Rumahan Segar, Nikmat, dan Ramah di Kantong",
  address: "Toto Sari RT 02/RW 14, Pajang, Laweyan, Surakarta",
  shortAddress: "Pajang, Laweyan, Surakarta",
  operatingHours: "05.00 – 13.00 WIB",
  operatingHoursNote:
    "Buka setiap pagi mulai pukul 05.00 – 13.00 WIB (atau sampai habis)",
  phoneDisplay: "085-291-821-818",
  whatsappDigits: "6285291821818",
  testimonialQuote: "Makanannya enak dan murah",
  testimonialAuthor: "Pelanggan Setia Warung Makan Mba Mery",
  testimonialContext: "Pelanggan Pagi di Pajang, Surakarta",
  paymentMethods: ["Tunai (Cash)", "QRIS"] as const,
};

export const CORE_VALUES = [
  {
    id: "delicious",
    index: "01",
    title: "Masakan Enak",
    description: "Bumbu khas & bahan segar tiap pagi",
  },
  {
    id: "friendly",
    index: "02",
    title: "Penjual Ramah & Bersih",
    description: "Tempat bersih & melayani sepenuh hati",
  },
  {
    id: "fast",
    index: "03",
    title: "Pelayanan Cepat & Hemat",
    description: "Siap saji sejak subuh mulai Rp 3.000",
  },
];

export const HERITAGE_HIGHLIGHTS = [
  {
    id: "jengkol",
    title: "Menu Spesial Jengkol yang Jarang Ada",
    detail:
      "Menghadirkan olahan jengkol pilihan yang empuk dan berbumbu sedap—salah satu menu favorit yang jarang ditemui di warung lain.",
  },
  {
    id: "fresh-morning",
    title: "Bahan Segar Setiap Pagi",
    detail:
      "Sayur-sayuran dan bumbu dapur dipilih serta dimasak segar setiap pagi agar kualitas rasa dan gizinya terjaga.",
  },
  {
    id: "clean-space",
    title: "Tempat Makan Bersih & Nyaman",
    detail:
      "Meja, peralatan makan, dan area saji selalu dijaga kebersihannya supaya Anda nyaman makan langsung di tempat.",
  },
  {
    id: "affordable",
    title: "Harga Hemat untuk Semua Kalangan",
    detail:
      "Porsi mengenyangkan dengan harga jujur: semua menu nasi Rp 5.000 dan aneka es segar mulai Rp 3.000.",
  },
];

export const SHOWCASE_DISHES: ShowcaseDish[] = [
  {
    id: "showcase-sayur",
    title: "Sayur-sayuran & Nasi Sayur",
    subtitle: "Best Seller · Dimasak segar tiap subuh",
    image: "/src/assets/menu_1.jpg ",
    alt: "Nasi Sayur dengan aneka sayuran hijau segar di atas daun pisang",
    priceLabel: "Rp 5.000",
  },
  {
    id: "showcase-pare",
    title: "Olahan Pare & Sayuran",
    subtitle: "Menu Rumahan · Dimasak dengan Bumbu Pilihan",
    image: "/src/assets/menu_2.jpg",
    alt: "Olahan pare dengan bumbu dan cabai khas Warung Makan Mbak Merry",
    priceLabel: "Rp 5.000",
  },
  {
    id: "showcase-soto-pecel",
    title: "Aneka Menu Prasmanan",
    subtitle: "Favorit Pagi · Kuah segar & sambal kacang",
    image: "/src/assets/2.png",
    alt: "Semangkuk Nasi Soto hangat dan sepiring Nasi Pecel segar",
    priceLabel: "Rp 5.000",
  },
  {
    id: "showcase-minuman",
    title: "Es Teh, Es Jeruk & Es Sirup",
    subtitle: "Pelengkap Segar · Dingin menyegarkan",
    image: "/src/assets/minuman.jpg",
    alt: "Tiga gelas minuman dingin Es Teh, Es Jeruk, dan Es Sirup segar",
    priceLabel: "Mulai Rp 3.000",
  },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-sayur",
    kicker: "Best Seller Harian · Sayur-sayuran",
    title: "Nasi Sayur & Aneka Lauk Pagi",
    priceLabel: "Rp 5.000",
    image: "/src/assets/1.png",
    alt: "Nasi Sayur hangat dengan sayuran hijau segar khas Warung Makan Mba Mery",
  },
  {
    id: "slide-jengkol",
    kicker: "Menu Langka · Empuk & Bumbu Meresap",
    title: "Nasi Rica & Spesial Jengkol",
    priceLabel: "Rp 5.000",
    image: "/src/assets/2.png",
    alt: "Nasi Rica dan olahan jengkol spesial dengan sambal hijau segar",
  },
  // {
  //   id: "slide-soto-pecel",
  //   kicker: "Favorit Pagi · Kuah Hangat & Bumbu Kacang",
  //   title: "Nasi Soto & Nasi Pecel",
  //   priceLabel: "Rp 5.000",
  //   image: "/src/assets/3.png",
  //   alt: "Semangkuk Nasi Soto hangat dan sepiring Nasi Pecel khas Solo",
  // },
  // {
  //   id: "slide-minuman",
  //   kicker: "Minuman Segar · Dingin Menyegarkan",
  //   title: "Es Teh, Es Jeruk & Es Sirup",
  //   priceLabel: "Mulai Rp 3.000",
  //   image: "/src/assets/1.png",
  //   alt: "Pilihan minuman dingin Es Teh, Es Jeruk, dan Es Sirup segar",
  // },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "nasi-sayur",
    name: "Nasi Sayur",
    category: "food",
    price: 5000,
    description:
      "Nasi hangat dengan pilihan sayur-sayuran segar harian (best seller) dan lauk pelengkap rumahan. Tersedia juga paduan jengkol spesial.",
    isBestSeller: true,
    highlightTag: "Best Seller · Sayur-sayuran",
  },
  {
    id: "nasi-pecel",
    name: "Nasi Pecel",
    category: "food",
    price: 5000,
    description:
      "Sayuran rebus segar pagi hari disiram bumbu kacang gurih manis pedas pas khas Solo.",
    isBestSeller: true,
    highlightTag: "Best Seller · Sayur-sayuran",
  },
  {
    id: "nasi-rica",
    name: "Nasi Rica",
    category: "food",
    price: 5000,
    description:
      "Nasi putih hangat dengan bumbu rica-rica sedap menggugah selera, nikmat dipadukan bersama sayur atau jengkol.",
    isBestSeller: false,
    highlightTag: "Favorit Pedas Gurih",
  },
  {
    id: "nasi-soto",
    name: "Nasi Soto",
    category: "food",
    price: 5000,
    description:
      "Soto kuah bening aromatik hangat dengan taburan seledri, tauge segar, dan perasan jeruk nipis.",
    isBestSeller: false,
    highlightTag: "Hangat Sejak Pagi",
  },
  {
    id: "nasi-kiki",
    name: "Nasi Kiki",
    category: "food",
    price: 5000,
    description:
      "Menu nasi khas warung Mba Mery dengan cita rasa gurih mantap, porsi pas untuk sarapan maupun makan siang.",
    isBestSeller: false,
    highlightTag: "Spesial Warung",
  },
  {
    id: "es-sirup",
    name: "Es Sirup",
    category: "drink",
    price: 3000,
    description:
      "Es sirup manis dingin yang menyegarkan dahaga setelah menyantap hidangan hangat.",
    isBestSeller: false,
    highlightTag: "Segar Hemat",
  },
  {
    id: "es-teh",
    name: "Es Teh",
    category: "drink",
    price: 3000,
    description:
      "Teh seduh wangi khas Solo dengan gula murni dan es batu kristal yang pas manisnya.",
    isBestSeller: true,
    highlightTag: "Best Seller Minuman",
  },
  {
    id: "es-jeruk",
    name: "Es Jeruk",
    category: "drink",
    price: 4000,
    description:
      "Perasan jeruk segar alami dengan es batu untuk kesegaran pagi dan siang hari.",
    isBestSeller: false,
    highlightTag: "Jeruk Peras Segar",
  },
  {
    id: "es-kopi",
    name: "Es Kopi (Es Saset)",
    category: "drink",
    price: 4000,
    description:
      "Kopi saset dingin penyemangat pagi sebelum berangkat kerja atau kuliah.",
    isBestSeller: false,
    highlightTag: "Teman Pagi",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-qris",
    question: "Bisa pakai QRIS?",
    answer:
      "Ya, bisa! Warung Makan Mba Mery menerima pembayaran secara Tunai (Cash) maupun QRIS sehingga transaksi di warung jadi lebih praktis tanpa harus repot uang kembalian.",
  },
  {
    id: "faq-hours",
    question: "Buka jam berapa?",
    answer:
      "Kami buka setiap hari mulai pukul 05.00 WIB pagi hingga pukul 13.00 WIB siang (atau tutup lebih awal jika seluruh menu sudah habis terjual). Datang lebih pagi agar pilihan sayur-sayuran dan jengkol masih lengkap.",
  },
  {
    id: "faq-order",
    question: "Bagaimana cara memesan makanan di Warung Makan Mba Mery?",
    answer:
      "Pemesanan dilakukan langsung di lokasi warung (Toto Sari RT 02/RW 14, Pajang, Laweyan, Surakarta). Anda bisa makan langsung di tempat yang bersih dan nyaman atau pesan bungkus untuk dibawa pulang.",
  },
  {
    id: "faq-bestseller",
    question: "Menu apa yang paling laris dan spesial di sini?",
    answer:
      "Sayur-sayuran segar (seperti Nasi Sayur dan Nasi Pecel) adalah menu paling laris setiap pagi. Selain itu, kami juga terkenal dengan olahan jengkol yang jarang tersedia di warung makan sekitar.",
  },
];

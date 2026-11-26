export const WHATSAPP_NUMBER = '6285186659419';
export const WHATSAPP_DISPLAY = '0851-8665-9419';
export const CONTACT_EMAIL = 'anatuners@gmail.com';
export const BUSINESS_NAME = 'Natura Tour & Travel';
export const OFFICE_ADDRESS =
  'Bengkong Indah 2 Blok D5, Bengkong Sadai, Kota Batam, Kepulauan Riau 29432';

export const DEFAULT_WA_MESSAGE =
  'Halo Admin Natura Tour & Travel Batam! Saya tertarik paket wisata di website dan ingin konsultasi/booking. Pilihan Paket: (2D1N 4-6 Pax / 2D1N Max 14 Pax), Tanggal Trip: ..., Jumlah Peserta: ...';

export function buildWhatsAppUrl(message: string = DEFAULT_WA_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const HERO_IMAGE = '/src/assets/images/hero_welcome_to_batam_17956414863653.jpg';

export interface TourPackage {
  id: string;
  title: string;
  capacityLabel: string;
  duration: string;
  price: string;
  priceUnit: string;
  perPersonNote: string;
  summary: string;
  highlights: string[];
  recommended?: boolean;
  whatsappMessage: string;
}

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: 'private-group',
    title: 'Paket Private Group',
    capacityLabel: '4–6 Orang',
    duration: '2 Hari 1 Malam (2D1N)',
    price: 'Rp 1.400.000',
    priceUnit: '/ Paket',
    perPersonNote: '~Rp 233.000 / orang untuk 6 peserta',
    summary:
      'Ideal untuk liburan keluarga kecil atau sahabat yang menginginkan privasi penuh serta jadwal perjalanan yang santai dan fleksibel.',
    highlights: [
      'Transportasi mobil AC private yang bersih dan nyaman',
      'Kapasitas ideal untuk 4 hingga 6 peserta',
      'Driver berpengalaman, BBM, parkir & air mineral termasuk',
      'Jadwal penjemputan fleksibel dari pelabuhan, bandara, atau hotel',
    ],
    recommended: true,
    whatsappMessage:
      'Halo Admin Natura Tour & Travel Batam! Saya tertarik Paket Private Group (4-6 Orang) 2D1N Rp 1.400.000. Tanggal Trip: ..., Jumlah Peserta: ...',
  },
  {
    id: 'rombongan',
    title: 'Paket Rombongan',
    capacityLabel: 'Maksimal 14 Orang',
    duration: '2 Hari 1 Malam (2D1N)',
    price: 'Rp 2.600.000',
    priceUnit: '/ Paket',
    perPersonNote: '~Rp 185.000 / orang untuk 14 peserta',
    summary:
      'Solusi hemat dan terorganisir untuk keluarga besar, komunitas, atau rekan kantor yang ingin menjelajahi Batam dalam satu rombongan.',
    highlights: [
      'Transportasi mobil AC private yang bersih dan nyaman',
      'Kapasitas lega hingga maksimal 14 peserta',
      'Driver berpengalaman, BBM, parkir & air mineral termasuk',
      'Koordinasi rute efisien untuk rombongan wisata & kuliner',
    ],
    recommended: false,
    whatsappMessage:
      'Halo Admin Natura Tour & Travel Batam! Saya tertarik Paket Rombongan (Maksimal 14 Orang) 2D1N Rp 2.600.000. Tanggal Trip: ..., Jumlah Peserta: ...',
  },
];

export interface ItineraryDay {
  day: string;
  title: string;
  stops: {
    name: string;
    detail: string;
  }[];
}

export const ITINERARY_DAYS: ItineraryDay[] = [
  {
    day: 'Day 1',
    title: 'Ikon Kota, Jembatan Barelang & Wisata Hits',
    stops: [
      {
        name: 'Penjemputan & Drop Hotel',
        detail: 'Penjemputan ramah di pelabuhan atau bandara, lalu check-in / titip bagasi di hotel.',
      },
      {
        name: 'Foto Ikonik Welcome to Batam',
        detail: 'Mengabadikan momen di landmark terkenal Batam Centre.',
      },
      {
        name: 'Foto Ikonik Jembatan 1 Barelang',
        detail: 'Menikmati panorama laut biru dan ikon kebanggaan Kepulauan Riau.',
      },
      {
        name: 'Makan Siang Seafood',
        detail: 'Sajian hidangan laut segar khas pesisir Batam.',
      },
      {
        name: 'Puncak Beliung',
        detail: 'Wisata perbukitan sejuk di Sekupang, banyak spot foto estetik.',
      },
      {
        name: "Dino's Gate / Batam Zoo Paradise",
        detail: 'Pilihan wisata bermain keluarga yang seru dan ramah anak.',
      },
      {
        name: 'Makan Malam (Dinner)',
        detail: 'Bersantap malam di kuliner pilihan Batam sebelum beristirahat.',
      },
      {
        name: 'Kembali ke Hotel',
        detail: 'Pengantaran kembali ke hotel untuk beristirahat nyaman.',
      },
    ],
  },
  {
    day: 'Day 2',
    title: 'Wisata Budaya, Kopi Lokal & Oleh-Oleh Batam',
    stops: [
      {
        name: 'Sarapan di Hotel & Check-out',
        detail: 'Persiapan hari kedua dan penjemputan langsung di lobi hotel.',
      },
      {
        name: 'Masjid Cheng Ho (Opsional)',
        detail: 'Singgah berfoto di masjid berarsitektur unik Tionghoa-Melayu di Bengkong.',
      },
      {
        name: '70° Fahrenheit Koffie',
        detail: 'Wisata edukasi sangrai kopi khas Batam sekaligus mencicipi racikan kopi hangat.',
      },
      {
        name: 'Makan Siang Resto Padang',
        detail: 'Santap siang hidangan Minang autentik favorit wisatawan.',
      },
      {
        name: 'Belanja Oleh-Oleh Kerupuk & Kue Lapis Alya',
        detail: 'Berburu buah tangan wajib khas Batam untuk keluarga di rumah.',
      },
      {
        name: 'Shopping Mall',
        detail: 'Waktu santai berbelanja di pusat perbelanjaan populer Kota Batam.',
      },
      {
        name: 'Drop-off Pelabuhan (atau Bandara)',
        detail: 'Pengantaran tepat waktu menuju terminal keberangkatan.',
      },
    ],
  },
];

export const PACKAGE_INCLUDES = [
  'Transportasi mobil AC private yang bersih dan nyaman',
  'Driver berpengalaman dan ramah',
  'BBM dan biaya parkir',
  'Air mineral botol',
];

export const PACKAGE_EXCLUDES = [
  'Akomodasi hotel',
  'Makan siang & makan malam',
  'Tiket masuk tempat wisata',
  'Tiket ferry / pesawat',
  'Pengeluaran pribadi & tips driver',
];

export type BlogCategoryId = 'all' | 'kuliner' | 'wisata' | 'hiburan';

export interface BlogCategory {
  id: BlogCategoryId;
  label: string;
}

export const BLOG_CATEGORIES: BlogCategory[] = [
  { id: 'all', label: 'Semua Kategori' },
  { id: 'kuliner', label: 'Tempat Makan & Kuliner' },
  { id: 'wisata', label: 'Tempat Wisata (Cafe, Barelang & Masjid)' },
  { id: 'hiburan', label: 'Tempat Hiburan Bermain' },
];

export interface BlogArticle {
  id: string;
  title: string;
  categoryId: Exclude<BlogCategoryId, 'all'>;
  categoryLabel: string;
  location: string;
  summary: string;
  fullStory: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

// Location-specific authentic Batam photographs
const IMG_SEAFOOD = '/src/assets/images/real_love_seafood_1795694715735.jpg';
const IMG_NASI_BAKARAN = '/src/assets/images/real_nasi_bakaran_1795694716191.jpg';
const IMG_PADANG = '/src/assets/images/real_resto_padang_1795694717301.jpg';
const IMG_KOFFIE = '/src/assets/images/real_fahrenheit_koffie_1795694718195.jpg';
const IMG_KUE_LAPIS = '/src/assets/images/real_lapis_alya_1795694719766.jpg';
const IMG_BARELANG = '/src/assets/images/real_jembatan_barelang_1795694719703.jpg';
const IMG_INFINITY_CAFE = '/src/assets/images/real_infinity_beach_1795694720480.jpg';
const IMG_BLUEFIRE_CAFE = '/src/assets/images/real_bluefire_beach_1795694721234.jpg';
const IMG_MASJID_SULTAN = '/src/assets/images/real_masjid_sultan_1795694722027.jpg';
const IMG_MASJID_AGUNG = '/src/assets/images/real_masjid_hamidah_1795694723770.jpg';
const IMG_MASJID_CHENG_HO = '/src/assets/images/real_masjid_chengho_1795694768501.jpg';
const IMG_MASJID_TANJAK = '/src/assets/images/real_masjid_tanjak_1795694798231.jpg';
const IMG_BATAM_ZOO = '/src/assets/images/real_batam_zoo_1795694767637.jpg';
const IMG_DINOS_GATE = '/src/assets/images/real_dinos_gate_1795694724740.jpg';
const IMG_PUNCAK_BELIUNG = '/src/assets/images/real_puncak_beliung_1795694768692.jpg';
const IMG_JETSKI = '/src/assets/images/real_jetski_batam_1795694767782.jpg';

export const BLOG_ARTICLES: BlogArticle[] = [
  // Kategori 1: Tempat Makan & Kuliner
  {
    id: 'love-seafood',
    title: 'Love Seafood',
    categoryId: 'kuliner',
    categoryLabel: 'Tempat Makan & Kuliner',
    location: 'Piayu, Bengkong & Batam Centre',
    summary:
      'Restoran seafood segar populer di Batam yang menyajikan kepiting, gonggong, udang, dan ikan bakar bernuansa tepi laut maupun pusat kota.',
    fullStory:
      'Berlibur ke Batam belum lengkap tanpa mencicipi kelezatan hasil lautnya. Love Seafood menjadi salah satu destinasi kuliner favorit wisatawan karena kesegaran bahan lautnya yang diolah langsung saat dipesan. Mulai dari gonggong rebus khas Kepulauan Riau, kepiting saus lada hitam atau saus Padang, udang goreng gandum, hingga ikan bakar bumbu rempah disajikan lengkap dalam suasana angin laut maupun ruang bersantap keluarga di pusat kota.',
    highlights: ['Kepiting Saus Pilihan', 'Gonggong Khas Kepri', 'Udang & Ikan Bakar Segar'],
    image: IMG_SEAFOOD,
    imageAlt: 'Hidangan kepiting, gonggong, udang, dan ikan bakar segar khas Batam di Love Seafood',
  },
  {
    id: 'nasi-bakaran-sambal-bakaran',
    title: 'Nasi Bakaran & Sambal Bakaran',
    categoryId: 'kuliner',
    categoryLabel: 'Tempat Makan & Kuliner',
    location: 'Kota Batam',
    summary:
      'Sajian nasi bakar rempah harum dan aneka lauk bakar yang dipadukan sambal cobek khas yang menggugah selera.',
    fullStory:
      'Bagi pencinta cita rasa Nusantara yang kaya bumbu, Nasi Bakaran & Sambal Bakaran menawarkan kehangatan sajian tradisional beraroma daun pisang panggang yang khas. Setiap porsi nasi gurih berbumbu rempah disajikan lengkap: pilihan ayam, bebek, atau ikan bakar yang empuk serta sambal cobek panas yang pedasnya pas di lidah.',
    highlights: ['Nasi Bakar Berbumbu Rempah', 'Aneka Lauk Bakar', 'Sambal Cobek Panas Khas'],
    image: IMG_NASI_BAKARAN,
    imageAlt: 'Sajian Nasi Bakaran dalam daun pisang dan sambal cobek pedas khas di Batam',
  },
  {
    id: 'rumah-makan-padang',
    title: 'Rumah Makan Padang',
    categoryId: 'kuliner',
    categoryLabel: 'Tempat Makan & Kuliner',
    location: 'Area Batam Centre & Nagoya',
    summary:
      'Hidangan autentik Minang seperti rendang, dendeng batokok, gulai, dan sambal ijo yang selalu menjadi favorit makan siang wisatawan.',
    fullStory:
      'Di sela jadwal wisata yang padat, Rumah Makan Padang pilihan di Batam menjadi penyelamat makan siang yang selalu memuaskan selera rombongan. Rendang daging empuk berbumbu pekat, dendeng balado renyah, ayam pop, gulai tunjang, dan sambal lado mudo segar siap mengisi kembali energi sebelum melanjutkan eksplorasi kota.',
    highlights: ['Rendang & Dendeng Autentik', 'Gulai Kaya Rempah', 'Cocok untuk Rombongan'],
    image: IMG_PADANG,
    imageAlt: 'Hidangan autentik Rumah Makan Padang: rendang, dendeng, gulai, dan sambal ijo di Batam',
  },
  {
    id: '70-fahrenheit-koffie',
    title: '70° Fahrenheit Koffie',
    categoryId: 'kuliner',
    categoryLabel: 'Tempat Makan & Kuliner',
    location: 'Bengkong, Batam',
    summary:
      'Wisata edukasi sangrai kopi khas Batam di mana pengunjung dapat mengenal proses pengolahan biji kopi hingga mencicipi racikan hangatnya.',
    fullStory:
      '70° Fahrenheit Koffie adalah destinasi wisata edukasi kuliner yang wajib disinggahi pada hari kedua perjalanan. Pengunjung akan diajak melihat langsung proses pemanggangan biji kopi pilihan Nusantara, membedakan karakter biji kopi jantan dan betina, serta mencicipi seduhan kopi segar sambil membawa pulang kemasan kopi berkualitas sebagai oleh-oleh.',
    highlights: ['Edukasi Sangrai Kopi', 'Cicip Kopi Hangat Gratis', 'Oleh-Oleh Kopi Premium'],
    image: IMG_KOFFIE,
    imageAlt: 'Suasana roastery dan racikan kopi di 70 Fahrenheit Koffie Bengkong Batam',
  },
  {
    id: 'kue-lapis-alya',
    title: 'Kue Lapis Alya',
    categoryId: 'kuliner',
    categoryLabel: 'Tempat Makan & Kuliner',
    location: 'Pusat Oleh-Oleh Batam',
    summary:
      'Oleh-oleh wajib khas Batam berupa kue lapis legit bertekstur lembut, aroma mentega harum, dan beragam pilihan rasa.',
    fullStory:
      'Belum sah pulang dari Batam tanpa menenteng kotak Kue Lapis Alya. Kue lapis ini terkenal karena teksturnya yang lembut, lembap, tidak mudah seret, dan dipanggang berlapis-lapis memakai takaran rempah serta mentega yang seimbang. Tersedia varian original, keju, cokelat, pandan, hingga prunes yang praktis dibawa melewati pelabuhan maupun bandara.',
    highlights: ['Tekstur Lembut Berlapis', 'Varian Rasa Lengkap', 'Kemasan Aman Perjalanan'],
    image: IMG_KUE_LAPIS,
    imageAlt: 'Potongan Kue Lapis Alya dan kemasan oleh-oleh khas Kota Batam',
  },

  // Kategori 2: Tempat Wisata (Cafe, Barelang & Masjid)
  {
    id: 'jembatan-1-barelang',
    title: 'Jembatan 1 Barelang',
    categoryId: 'wisata',
    categoryLabel: 'Tempat Wisata (Cafe, Barelang & Masjid)',
    location: 'Barelang, Batam',
    summary:
      'Landmark ikonik Kota Batam yang menghubungkan gugusan pulau melalui konstruksi kabel megah dan panorama laut biru yang menawan.',
    fullStory:
      'Jembatan Tengku Fisabilillah atau yang populer disebut Jembatan 1 Barelang merupakan simbol utama Kota Batam. Membentang megah di atas perairan biru yang tenang berlatar pulau-pulau hijau kecil, kawasan ini menawarkan sudut pandang foto terbaik pada pagi maupun sore hari di bawah semilir angin laut yang menyegarkan.',
    highlights: ['Ikon Utama Batam', 'Panorama Laut & Pulau', 'Spot Foto Wajib'],
    image: IMG_BARELANG,
    imageAlt: 'Pemandangan Jembatan 1 Barelang di Batam membentang di atas laut biru',
  },
  {
    id: 'infinity-beach-club',
    title: 'Infinity Beach Club (Cafe Infinity)',
    categoryId: 'wisata',
    categoryLabel: 'Tempat Wisata (Cafe, Barelang & Masjid)',
    location: 'Bengkong Laut, Batam',
    summary:
      'Cafe tepi pantai bergaya tropis ala Bali di kawasan Bengkong Laut, lengkap kolam renang dan pemandangan matahari terbenam yang memukau.',
    fullStory:
      'Ingin merasakan atmosfer beach club ala Bali tanpa harus terbang jauh? Infinity Beach Club di pesisir Bengkong Laut menghadirkan area bersantai tepi pantai berkolam renang menghadap laut lepas, kursi santai berwarna cerah, serta sajian minuman segar dan camilan yang sempurna dinikmati menjelang senja.',
    highlights: ['Nuansa Tropis ala Bali', 'Kolam Renang Tepi Laut', 'Pemandangan Sunset'],
    image: IMG_INFINITY_CAFE,
    imageAlt: 'Infinity Beach Club Cafe Infinity di Bengkong Laut Batam tepi laut',
  },
  {
    id: 'bluefire-beach-club',
    title: 'Bluefire Beach Club (Cafe Bluefire)',
    categoryId: 'wisata',
    categoryLabel: 'Tempat Wisata (Cafe, Barelang & Masjid)',
    location: 'Bengkong Laut, Batam',
    summary:
      'Beach club estetik di pesisir Bengkong Laut, tersedia daybed nyaman, hiburan musik, dan suasana santai dari sore hingga malam.',
    fullStory:
      'Berlokasi di kawasan pesisir Bengkong Laut yang strategis, Bluefire Beach Club memadukan desain ruang terbuka yang estetik serta pemandangan garis pantai Batam. Tempat ini cocok untuk bersantai, baik keluarga maupun rombongan sahabat, sambil menikmati live music, angin pantai yang sejuk, dan cahaya lampu senja yang hangat.',
    highlights: ['Daybed Tepi Pantai', 'Hiburan Musik Live', 'Suasana Sore hingga Malam'],
    image: IMG_BLUEFIRE_CAFE,
    imageAlt: 'Bluefire Beach Club di pesisir Bengkong Laut Batam saat senja pantai',
  },
  {
    id: 'masjid-sultan-mahmud-riayat-syah',
    title: 'Masjid Sultan Mahmud Riayat Syah',
    categoryId: 'wisata',
    categoryLabel: 'Tempat Wisata (Cafe, Barelang & Masjid)',
    location: 'Batu Aji, Batam',
    summary:
      'Masjid terbesar dan termegah di Kepulauan Riau yang dilengkapi menara pandang tinggi serta halaman luas nan asri.',
    fullStory:
      'Berdiri megah di kawasan Batu Aji, Masjid Sultan Mahmud Riayat Syah memukau setiap pengunjung lewat perpaduan arsitektur Melayu, Turki, dan Timur Tengah. Selain menjadi pusat ibadah yang nyaman dan sejuk, masjid ini memiliki menara pandang setinggi hampir 100 meter serta pelataran payung membran raksasa yang meneduhkan.',
    highlights: ['Masjid Terbesar di Kepri', 'Menara Pandang Ikonik', 'Arsitektur Melayu-Timur Tengah'],
    image: IMG_MASJID_SULTAN,
    imageAlt: 'Masjid Sultan Mahmud Riayat Syah di Batu Aji Batam berkubah megah dan menara tinggi',
  },
  {
    id: 'masjid-agung-raja-hamidah',
    title: 'Masjid Agung Raja Hamidah (Masjid Raya Engku Hamidah)',
    categoryId: 'wisata',
    categoryLabel: 'Tempat Wisata (Cafe, Barelang & Masjid)',
    location: 'Batam Centre, Batam',
    summary:
      'Masjid ikonik di jantung Batam Centre berarsitektur modern yang elegan, berdampingan langsung di alun-alun kota.',
    fullStory:
      'Terletak strategis di pusat pemerintahan Batam Centre tidak jauh dari Dataran Engku Putri, Masjid Agung Raja Hamidah tampil mempesona, memiliki kubah geometris modern dan interior luas yang tenang. Sangat nyaman untuk singgah menunaikan ibadah di tengah agenda wisata kota sekaligus berfoto di pelatarannya yang tertata rapi.',
    highlights: ['Lokasi Strategis Batam Centre', 'Arsitektur Modern Elegan', 'Area Ibadah Luas & Sejuk'],
    image: IMG_MASJID_AGUNG,
    imageAlt: 'Masjid Agung Raja Hamidah di Batam Centre berkubah geometris putih dan biru cerah',
  },
  {
    id: 'masjid-cheng-ho',
    title: 'Masjid Cheng Ho',
    categoryId: 'wisata',
    categoryLabel: 'Tempat Wisata (Cafe, Barelang & Masjid)',
    location: 'Bengkong, Batam',
    summary:
      'Masjid berarsitektur unik yang memadukan harmonis budaya Tionghoa, Melayu, dan Islam di kawasan strategis Bengkong.',
    fullStory:
      'Masjid Muhammad Cheng Ho Batam menjadi bukti indahnya akulturasi budaya di Kepulauan Riau. Dominasi warna merah marun, hijau giok, dan emas berpadu indah, atap bergaya kelenteng berundak menciptakan bangunan ibadah yang sangat fotogenik dan sarat nilai sejarah bagi wisatawan domestik maupun mancanegara.',
    highlights: ['Akulturasi Tionghoa-Melayu', 'Warna & Ornamen Unik', 'Destinasi Wisata Religi'],
    image: IMG_MASJID_CHENG_HO,
    imageAlt: 'Masjid Cheng Ho di Bengkong Batam beratap pagoda merah dan hijau khas Tionghoa-Melayu',
  },
  {
    id: 'masjid-tanjak',
    title: 'Masjid Tanjak',
    categoryId: 'wisata',
    categoryLabel: 'Tempat Wisata (Cafe, Barelang & Masjid)',
    location: 'Kawasan Bandara Hang Nadim, Batam',
    summary:
      'Masjid ikonik berdesain atap menyerupai Tanjak Melayu yang gagah di kawasan Bandara Internasional Hang Nadim Batam.',
    fullStory:
      'Masjid Tanwirun Naja atau yang akrab dikenal sebagai Masjid Tanjak menampilkan rancangan arsitektur yang terinspirasi dari Tanjak, penutup kepala tradisional bangsawan Melayu. Lokasinya yang berada di area Bandara Hang Nadim menjadikannya persinggahan pembuka atau penutup perjalanan yang sangat berkesan sebelum lepas landas.',
    highlights: ['Desain Atap Tanjak Melayu', 'Dekat Bandara Hang Nadim', 'Ikon Arsitektur Budaya'],
    image: IMG_MASJID_TANJAK,
    imageAlt: 'Masjid Tanjak di kawasan Bandara Hang Nadim Batam beratap putih menyerupai Tanjak Melayu',
  },

  // Kategori 3: Tempat Hiburan Bermain
  {
    id: 'batam-zoo-paradise',
    title: 'Batam Zoo Paradise',
    categoryId: 'hiburan',
    categoryLabel: 'Tempat Hiburan Bermain',
    location: 'Bengkong Laut, Batam',
    summary:
      'Wisata edukasi keluarga berisi koleksi satwa jinak di mini zoo yang terawat serta area bermain air yang aman untuk anak-anak.',
    fullStory:
      'Batam Zoo Paradise menjadi pilihan utama liburan keluarga yang membawa anak-anak. Pengunjung dapat berinteraksi langsung dan memberi makan satwa jinak seperti kapibara, kelinci, rusa, serta burung eksotis dalam lingkungan yang bersih, lalu dilanjutkan bermain air di zona kolam anak yang menyenangkan.',
    highlights: ['Mini Zoo Satwa Jinak', 'Interaksi Edukatif Anak', 'Area Bermain Air Keluarga'],
    image: IMG_BATAM_ZOO,
    imageAlt: 'Batam Zoo Paradise di Bengkong Laut Batam, satwa jinak dan area bermain air anak',
  },
  {
    id: 'dinos-gate',
    title: "Dino's Gate",
    categoryId: 'hiburan',
    categoryLabel: 'Tempat Hiburan Bermain',
    location: 'Bengkong, Batam',
    summary:
      'Taman wisata bertema prasejarah berisi replika dinosaurus raksasa yang dapat bergerak dan bersuara serta berbagai wahana seru.',
    fullStory:
      "Menghadirkan pengalaman bertualang di dunia purba, Dino's Gate memanjakan pengunjung segala usia, menampilkan replika dinosaurus berukuran asli lengkap efek suara dan gerakan. Dilengkapi juga area permainan anak, jalur jalan kaki tematik yang teduh, serta banyak sudut foto kreatif untuk keluarga.",
    highlights: ['Replika Dinosaurus Bergerak', 'Wahana Bermain Anak', 'Spot Foto Prasejarah'],
    image: IMG_DINOS_GATE,
    imageAlt: "Taman hiburan prasejarah Dino's Gate di Bengkong Batam berisi replika dinosaurus raksasa",
  },
  {
    id: 'puncak-beliung',
    title: 'Puncak Beliung',
    categoryId: 'hiburan',
    categoryLabel: 'Tempat Hiburan Bermain',
    location: 'Sekupang, Batam',
    summary:
      'Wisata perbukitan hijau yang sejuk di kawasan Sekupang, tersedia wahana Giant Swing dan aneka spot foto estetik menghadap alam.',
    fullStory:
      'Berada di ketinggian perbukitan Sekupang yang rimbun, Puncak Beliung menyuguhkan udara segar dan pemandangan hijau membentang hingga ke garis laut. Pengunjung dapat mencoba serunya ayunan raksasa Giant Swing, berjalan di dek kayu panorama, hingga berfoto di berbagai instalasi taman yang terawat rapi.',
    highlights: ['Wahana Giant Swing', 'Panorama Bukit & Laut', 'Udara Sejuk & Spot Foto'],
    image: IMG_PUNCAK_BELIUNG,
    imageAlt: 'Wahana Giant Swing dan dek kayu panorama hijau di Puncak Beliung Sekupang Batam',
  },
  {
    id: 'jetski-watersport',
    title: 'Jetski & Watersport',
    categoryId: 'hiburan',
    categoryLabel: 'Tempat Hiburan Bermain',
    location: 'Pesisir Pantai Batam',
    summary:
      'Aktivitas wisata bahari memacu adrenalin bermain jetski dan wahana air di perairan tenang pesisir Batam dalam pendampingan aman.',
    fullStory:
      'Bagi wisatawan yang menyukai tantangan luar ruang, pantai-pantai di Batam memiliki perairan relatif tenang yang ideal untuk aktivitas jetski maupun watersport. Didampingi instruktur berpengalaman dan perlengkapan keselamatan lengkap, Anda dapat melaju di atas birunya laut Batam sambil menikmati pemandangan pulau-pulau di sekitar.',
    highlights: ['Perairan Pesisir Tenang', 'Peralatan Keselamatan Lengkap', 'Cocok Pemula hingga Berpengalaman'],
    image: IMG_JETSKI,
    imageAlt: 'Wisatawan bermain jetski di perairan biru cerah pesisir Pulau Batam',
  },
];

import { Compass, MapPin, ShieldCheck, Wallet } from 'lucide-react';

const ADVANTAGES = [
  {
    icon: Compass,
    title: 'Perjalanan Bersih & Nyaman',
    description:
      'Setiap perjalanan dilayani transportasi mobil AC private yang bersih dan nyaman untuk wisata keluarga maupun rombongan.',
    iconWrap: 'bg-white/20 text-amber-200',
  },
  {
    icon: MapPin,
    title: 'Driver Lokal Ramah',
    description:
      'Didampingi driver berpengalaman yang menguasai rute terbaik Kota Batam, spot foto populer, dan rekomendasi kuliner halal.',
    iconWrap: 'bg-white/20 text-emerald-200',
  },
  {
    icon: ShieldCheck,
    title: 'Jadwal & Rute Fleksibel',
    description:
      'Waktu penjemputan dari pelabuhan, bandara, atau hotel dapat disesuaikan jadwal kedatangan Anda.',
    iconWrap: 'bg-white/20 text-sky-200',
  },
  {
    icon: Wallet,
    title: 'Harga Jelas & Transparan',
    description:
      'Tanpa biaya tersembunyi. Seluruh fasilitas yang termasuk maupun belum termasuk dijelaskan terbuka sejak awal.',
    iconWrap: 'bg-white/20 text-amber-200',
  },
];

const BOOKING_STEPS = [
  {
    number: '01',
    title: 'Pilih Paket Wisata',
    description:
      'Tentukan pilihan Paket Private Group (4–6 Orang) atau Paket Rombongan (Maksimal 14 Orang) sesuai kebutuhan Anda.',
  },
  {
    number: '02',
    title: 'Atur Tanggal & Peserta',
    description:
      'Masukkan tanggal keberangkatan dan perkiraan jumlah peserta melalui formulir konsultasi cepat di website.',
  },
  {
    number: '03',
    title: 'Konfirmasi via WhatsApp',
    description:
      'Terhubung langsung admin Natura Tour & Travel untuk diskusi rute, penjemputan, atau opsi paket All-In.',
  },
  {
    number: '04',
    title: 'Siap Jelajahi Batam!',
    description:
      'Driver kami siap menyambut Anda tepat waktu di pelabuhan, bandara, atau lobi hotel untuk memulai liburan seru.',
  },
];

export function HighlightsAndSteps() {
  return (
    <div className="space-y-12 sm:space-y-20 py-12 sm:py-20 bg-white">
      {/* Bright Tropical Gradient Banner — mirrors naturatravel.netlify.app rounded dark block in bright ocean-emerald palette */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-sky-700 via-cyan-700 to-emerald-700 text-white py-10 sm:py-16 px-4 sm:px-10 rounded-3xl shadow-lg shadow-sky-900/10">
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <p className="text-xs sm:text-sm font-semibold text-amber-200">Keunggulan Layanan</p>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight [text-wrap:balance]">
              Mengapa Memilih Natura Tour &amp; Travel?
            </h2>
            <p className="text-sm text-sky-50 leading-relaxed">
              Kami memastikan setiap momen liburan Anda di Kota Batam terasa aman, santai, dan
              berkesan.
            </p>
          </div>

          <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {ADVANTAGES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white/10 backdrop-blur-xs p-5 sm:p-6 rounded-2xl border border-white/20 space-y-3"
                >
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center ${item.iconWrap}`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-bold text-base text-white">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-sky-50/90 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4 Langkah Reservasi Mudah — mirrors naturatravel.netlify.app 4-step grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7 sm:space-y-10">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <p className="text-xs sm:text-sm font-semibold text-sky-600">Mudah &amp; Cepat</p>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            4 Langkah Reservasi Mudah
          </h2>
          <p className="text-sm text-slate-600">
            Rencanakan liburan Batam Anda dalam hitungan menit tanpa ribet.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BOOKING_STEPS.map((step) => (
            <div
              key={step.number}
              className="bg-sky-50/60 p-6 rounded-2xl border border-sky-100 space-y-3"
            >
              <span className="font-display text-4xl font-black text-sky-200 block tabular-nums">
                {step.number}
              </span>
              <h3 className="font-display font-bold text-base text-slate-900">{step.title}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

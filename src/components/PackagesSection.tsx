import { useState } from 'react';
import { CalendarDays, Check, Info, MapPin, MessageCircle, Minus } from 'lucide-react';
import {
  ITINERARY_DAYS,
  PACKAGE_EXCLUDES,
  PACKAGE_INCLUDES,
  TOUR_PACKAGES,
  buildWhatsAppUrl,
} from '../data/travelData';
import { ResilientImage } from './ResilientImage';

const PACKAGE_CARD_IMAGES: Record<string, { src: string; alt: string }> = {
  'private-group': {
    src: '/src/assets/images/real_jembatan_barelang_1795694719703.jpg',
    alt: 'Panorama Jembatan 1 Barelang Batam untuk Paket Private Group 4-6 Orang',
  },
  rombongan: {
    src: '/src/assets/images/real_infinity_beach_1795694720480.jpg',
    alt: 'Suasana wisata pantai Infinity Beach Club Batam untuk Paket Rombongan Maksimal 14 Orang',
  },
};

export function PackagesSection() {
  const [mobileDayView, setMobileDayView] = useState<'all' | 'Day 1' | 'Day 2'>('all');

  return (
    <section
      id="paket"
      className="py-12 sm:py-20 bg-gradient-to-b from-sky-50/80 via-white to-emerald-50/40 border-b border-sky-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading — responsive header alignment */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-sky-600">
              Paket Perjalanan 2 Hari 1 Malam (2D1N)
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mt-1.5 [text-wrap:balance]">
              Pilihan Paket Wisata Batam
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              Pilih paket sesuai jumlah peserta rombongan Anda. Seluruh perjalanan menggunakan{' '}
              <span className="font-semibold text-sky-900">
                transportasi mobil AC private yang bersih dan nyaman
              </span>{' '}
              tanpa digabung tamu lain.
            </p>
          </div>
          <p className="text-xs sm:text-sm font-semibold text-emerald-700 shrink-0">
            Tersedia juga Paket All-In sesuai permintaan
          </p>
        </div>

        {/* 2 Comparison Cards Side-by-Side (naturatravel.netlify.app card aesthetics + image top) */}
        <div className="mt-7 sm:mt-10 grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 items-stretch">
          {TOUR_PACKAGES.map((pkg) => {
            const cardImage = PACKAGE_CARD_IMAGES[pkg.id];
            return (
              <article
                key={pkg.id}
                className={`group flex flex-col justify-between rounded-3xl bg-white overflow-hidden transition-all duration-200 ${
                  pkg.recommended
                    ? 'border-2 border-sky-500 shadow-md shadow-sky-100'
                    : 'border border-emerald-200 shadow-sm shadow-emerald-50'
                }`}
              >
                <div>
                  {/* Package Card Top Visual Strip */}
                  <div className="relative aspect-[16/9] sm:aspect-[16/8] overflow-hidden bg-sky-100">
                    <ResilientImage
                      src={cardImage.src}
                      alt={cardImage.alt}
                      fallbackTitle={pkg.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-sky-950/75 via-sky-950/20 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute bottom-3 left-4 right-4 sm:bottom-3.5 sm:left-5 sm:right-5 flex flex-wrap items-center justify-between gap-2 text-white">
                      <span className="text-xs sm:text-sm font-semibold text-sky-100">
                        {pkg.duration} · {pkg.capacityLabel}
                      </span>
                      {pkg.recommended && (
                        <span className="text-xs font-bold text-amber-200">
                          Pilihan Favorit Keluarga
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-5 sm:p-8">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                      {pkg.title} ({pkg.capacityLabel})
                    </h3>

                    {/* Price Block */}
                    <div className="mt-4 pb-4 border-b border-sky-100">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span
                          className={`font-display text-3xl sm:text-4xl font-extrabold tabular-nums ${
                            pkg.recommended ? 'text-sky-600' : 'text-emerald-600'
                          }`}
                        >
                          {pkg.price}
                        </span>
                        <span className="text-sm font-medium text-slate-500">{pkg.priceUnit}</span>
                      </div>
                      <p className="mt-1 text-xs sm:text-sm font-semibold text-emerald-700 tabular-nums">
                        {pkg.perPersonNote}
                      </p>
                    </div>

                    <p className="mt-4 text-sm text-slate-600 leading-relaxed">{pkg.summary}</p>

                    <ul className="mt-5 space-y-2.5">
                      {pkg.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <Check
                            className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-5 pb-6 sm:px-8 sm:pb-8 pt-2">
                  <a
                    href={buildWhatsAppUrl(pkg.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-bold rounded-xl transition-colors duration-150 whitespace-nowrap ${
                      pkg.recommended
                        ? 'bg-sky-600 hover:bg-sky-700 active:bg-sky-800 text-white shadow-sm'
                        : 'bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white shadow-sm'
                    }`}
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Pesan {pkg.title}</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Shared Detailed Itinerary (Day 1 & Day 2) */}
        <div className="mt-10 sm:mt-12 space-y-5 sm:space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs sm:text-sm font-semibold text-sky-600">
                Rencana Perjalanan 2D1N
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                Detail Itinerary (Berlaku untuk Kedua Paket)
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-sky-900 flex items-start sm:items-center gap-2 bg-white border border-sky-200 px-4 py-2.5 rounded-2xl shadow-xs">
              <Info className="w-4 h-4 text-sky-600 shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
              <span>
                Catatan: Urutan destinasi fleksibel disesuaikan jam kedatangan dan lokasi
                hotel.
              </span>
            </p>
          </div>

          {/* Mobile Day Filter Tabs for easy thumb navigation */}
          <div
            role="tablist"
            aria-label="Pilih hari itinerary"
            className="flex lg:hidden items-center gap-1 p-1 bg-white border border-sky-200 rounded-2xl shadow-xs w-full sm:w-fit"
          >
            {(
              [
                { id: 'all', label: 'Semua Hari' },
                { id: 'Day 1', label: 'Day 1 (8 Spot)' },
                { id: 'Day 2', label: 'Day 2 (7 Spot)' },
              ] as const
            ).map((tab) => {
              const active = mobileDayView === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMobileDayView(tab.id)}
                  className={`flex-1 sm:flex-initial min-h-[44px] px-2.5 sm:px-3.5 py-2 text-xs font-semibold rounded-xl transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-sky-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-sky-700 hover:bg-sky-50'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Day 1 & Day 2 Visual Timeline Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {ITINERARY_DAYS.map((dayPlan, dayIndex) => {
              const isDayOne = dayIndex === 0;
              const hiddenOnMobile = mobileDayView !== 'all' && mobileDayView !== dayPlan.day;

              return (
                <div
                  key={dayPlan.day}
                  className={`${
                    hiddenOnMobile ? 'hidden lg:flex' : 'flex'
                  } flex-col rounded-3xl bg-white border ${
                    isDayOne ? 'border-sky-200' : 'border-emerald-200'
                  } overflow-hidden shadow-xs`}
                >
                  {/* Colored Tropical Day Header */}
                  <div
                    className={`px-4 py-4 sm:px-7 sm:py-6 text-white ${
                      isDayOne
                        ? 'bg-gradient-to-r from-sky-600 via-sky-500 to-cyan-600'
                        : 'bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold text-white/90">
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>
                          {dayPlan.day} · {dayPlan.stops.length} Destinasi
                        </span>
                      </span>
                      <span className="text-amber-200">Private Tour</span>
                    </div>
                    <h4 className="font-display text-lg sm:text-xl font-bold text-white mt-1.5">
                      {dayPlan.title}
                    </h4>
                  </div>

                  {/* Connected Route Timeline */}
                  <div className="p-4 sm:p-7 flex-1">
                    <ol className="relative space-y-4 sm:space-y-5">
                      {dayPlan.stops.map((stop, index) => {
                        const isLast = index === dayPlan.stops.length - 1;
                        return (
                          <li key={stop.name} className="relative flex items-start gap-3 sm:gap-4 group">
                            {/* Connecting vertical route line */}
                            {!isLast && (
                              <span
                                aria-hidden="true"
                                className={`absolute left-[15px] top-8 bottom-[-16px] sm:bottom-[-20px] w-0.5 ${
                                  isDayOne ? 'bg-sky-200' : 'bg-emerald-200'
                                }`}
                              />
                            )}

                            {/* Step Number Marker */}
                            <span
                              className={`relative z-10 font-display text-xs font-extrabold w-8 h-8 rounded-full flex items-center justify-center shrink-0 tabular-nums ring-4 ring-white transition-transform duration-150 group-hover:scale-105 ${
                                isDayOne
                                  ? 'bg-sky-100 text-sky-700 border border-sky-300'
                                  : 'bg-emerald-100 text-emerald-700 border border-emerald-300'
                              }`}
                            >
                              {String(index + 1).padStart(2, '0')}
                            </span>

                            {/* Stop Content */}
                            <div
                              className={`flex-1 min-w-0 rounded-2xl px-3.5 py-3 sm:px-4 border transition-colors ${
                                isDayOne
                                  ? 'bg-sky-50/45 border-sky-100/80 group-hover:bg-sky-50'
                                  : 'bg-emerald-50/45 border-emerald-100/80 group-hover:bg-emerald-50'
                              }`}
                            >
                              <p className="font-display font-bold text-slate-900 text-sm sm:text-base leading-snug">
                                {stop.name}
                              </p>
                              <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                                {stop.detail}
                              </p>
                            </div>
                          </li>
                        );
                      })}
                    </ol>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Include & Exclude Section */}
        <div className="mt-6 sm:mt-8 grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
          {/* Include */}
          <div className="rounded-3xl bg-white border border-emerald-200 p-5 sm:p-8 shadow-xs">
            <h3 className="font-display text-lg sm:text-xl font-bold text-emerald-900">
              Fasilitas Include (Termasuk)
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Seluruh fasilitas di bawah ini sudah termasuk dalam harga paket:
            </p>
            <ul className="mt-4 space-y-2.5">
              {PACKAGE_INCLUDES.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-800">
                  <Check
                    className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Exclude */}
          <div className="rounded-3xl bg-white border border-sky-200 p-5 sm:p-8 flex flex-col justify-between shadow-xs">
            <div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-sky-900">
                Bagian Exclude (Belum Termasuk)
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Komponen berikut bersifat opsional sesuai preferensi masing-masing peserta:
              </p>
              <ul className="mt-4 space-y-2.5">
                {PACKAGE_EXCLUDES.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Minus className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 pt-4 border-t border-sky-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="flex items-start gap-2 text-xs sm:text-sm text-emerald-700 font-semibold">
                <MapPin className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                <span>Catatan: Tersedia juga paket All-In sesuai permintaan.</span>
              </div>
              <a
                href={buildWhatsAppUrl(
                  'Halo Admin Natura Tour & Travel Batam! Saya ingin menanyakan penawaran Paket Wisata Batam All-In sesuai permintaan.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-[44px] sm:min-h-0 text-xs sm:text-sm font-bold text-sky-600 hover:text-sky-800 underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                Tanya Paket All-In
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

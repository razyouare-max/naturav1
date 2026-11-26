import { FormEvent, useState } from 'react';
import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  BUSINESS_NAME,
  CONTACT_EMAIL,
  OFFICE_ADDRESS,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from '../data/travelData';
import { NaturaLogo } from './NaturaLogo';

const GOOGLE_MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=Bengkong%20Indah%202%20Blok%20D5,%20Bengkong%20Sadai,%20Kota%20Batam,%20Kepulauan%20Riau%2029432&t=&z=16&ie=UTF8&iwloc=&output=embed';

const GOOGLE_MAPS_DIRECT_URL =
  'https://www.google.com/maps/search/?api=1&query=Bengkong+Indah+2+Blok+D5,+Bengkong+Sadai,+Kota+Batam,+Kepulauan+Riau+29432';

export function ContactAndFooter() {
  const [selectedPackage, setSelectedPackage] = useState('2D1N Private Group (4-6 Pax)');
  const [tripDate, setTripDate] = useState('');
  const [participantCount, setParticipantCount] = useState('4');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');
    setSubmittedNotice('');

    const pax = Number(participantCount);
    if (!Number.isFinite(pax) || pax < 1) {
      setFormError('Masukkan jumlah peserta minimal 1 orang.');
      return;
    }

    const formattedDate = tripDate.trim() ? tripDate : 'Belum ditentukan (masih konsultasi)';
    const extraNotes = notes.trim() ? `\nCatatan Tambahan: ${notes.trim()}` : '';
    const message = `Halo Admin Natura Tour & Travel Batam! Saya tertarik paket wisata di website dan ingin konsultasi/booking.\nPilihan Paket: ${selectedPackage}\nTanggal Trip: ${formattedDate}\nJumlah Peserta: ${pax} Orang${extraNotes}`;

    setSubmittedNotice('Pesan siap dikirim! Membuka WhatsApp Admin Natura Tour & Travel...');
    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <section
        id="kontak"
        className="py-12 sm:py-20 bg-gradient-to-b from-white via-sky-50/50 to-emerald-50/50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-sky-600">
              Kontak Resmi &amp; Lokasi Kantor
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mt-1.5 [text-wrap:balance]">
              Konsultasikan Rencana Liburan Batam Anda
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              Hubungi tim kami untuk pengecekan jadwal, permintaan paket All-In, atau penyesuaian
              rute penjemputan dari pelabuhan dan bandara di Kota Batam.
            </p>
          </div>

          <div className="mt-7 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
            {/* Left Column: Official Contact Details & Quick Booking Builder */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div className="rounded-3xl bg-white border border-sky-200 p-5 sm:p-7 shadow-xs">
                <NaturaLogo variant="light" size="sm" />
                <p className="text-sm text-slate-600 mt-3">
                  Layanan wisata private terpercaya di Kota Batam, Kepulauan Riau.
                </p>

                <dl className="mt-5 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="min-w-0">
                      <dt className="font-semibold text-slate-900">Alamat Kantor</dt>
                      <dd className="text-slate-600 mt-0.5 leading-relaxed">{OFFICE_ADDRESS}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="min-w-0">
                      <dt className="font-semibold text-slate-900">WhatsApp / HP</dt>
                      <dd className="mt-0.5">
                        <a
                          href={buildWhatsAppUrl()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center py-1 text-emerald-700 hover:text-emerald-900 font-semibold tabular-nums underline underline-offset-4"
                        >
                          {WHATSAPP_DISPLAY}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="min-w-0">
                      <dt className="font-semibold text-slate-900">Email</dt>
                      <dd className="mt-0.5">
                        <a
                          href={`mailto:${CONTACT_EMAIL}`}
                          className="inline-flex items-center py-1 text-sky-700 hover:text-sky-900 font-medium underline underline-offset-4 break-all sm:break-normal"
                        >
                          {CONTACT_EMAIL}
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              {/* Interactive WhatsApp Consultation Helper */}
              <form
                onSubmit={handleSubmit}
                className="rounded-3xl bg-white border border-emerald-200 p-5 sm:p-7 space-y-4 shadow-xs"
                noValidate
              >
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    Kirim Detail Rencana Trip ke WhatsApp
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                    Isi formulir singkat ini untuk langsung mengirim pesan otomatis ke Admin.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="booking-package"
                    className="block text-sm font-medium text-slate-700 mb-1.5"
                  >
                    Pilihan Paket
                  </label>
                  <select
                    id="booking-package"
                    value={selectedPackage}
                    onChange={(e) => setSelectedPackage(e.target.value)}
                    className="w-full min-h-[48px] rounded-xl border border-sky-200 bg-white px-3.5 py-2.5 text-base sm:text-sm text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                  >
                    <option value="2D1N Private Group (4-6 Pax)">
                      2D1N Private Group (4–6 Orang) — Rp 1.400.000
                    </option>
                    <option value="2D1N Rombongan (Max 14 Pax)">
                      2D1N Rombongan (Maksimal 14 Orang) — Rp 2.600.000
                    </option>
                    <option value="Paket Custom / All-In Sesuai Permintaan">
                      Paket Custom / All-In Sesuai Permintaan
                    </option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="min-w-0">
                    <label
                      htmlFor="booking-date"
                      className="block text-sm font-medium text-slate-700 mb-1.5"
                    >
                      Tanggal Trip
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      value={tripDate}
                      onChange={(e) => setTripDate(e.target.value)}
                      className="w-full min-w-0 min-h-[48px] rounded-xl border border-sky-200 bg-white px-3.5 py-2.5 text-base sm:text-sm text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                    />
                  </div>

                  <div className="min-w-0">
                    <label
                      htmlFor="booking-pax"
                      className="block text-sm font-medium text-slate-700 mb-1.5"
                    >
                      Jumlah Peserta
                    </label>
                    <input
                      id="booking-pax"
                      type="number"
                      inputMode="numeric"
                      min={1}
                      max={100}
                      value={participantCount}
                      onChange={(e) => setParticipantCount(e.target.value)}
                      className="w-full min-w-0 min-h-[48px] rounded-xl border border-sky-200 bg-white px-3.5 py-2.5 text-base sm:text-sm text-slate-900 tabular-nums focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-sm font-medium text-slate-700 mb-1.5"
                  >
                    Catatan Lokasi Penjemputan / Request (Opsional)
                  </label>
                  <input
                    id="booking-notes"
                    type="text"
                    placeholder="Contoh: Jemput di Pelabuhan Batam Centre pukul 09.00"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full min-h-[48px] rounded-xl border border-sky-200 bg-white px-3.5 py-2.5 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                  />
                </div>

                {formError && (
                  <p className="text-sm font-medium text-red-700" role="alert">
                    {formError}
                  </p>
                )}

                {submittedNotice && (
                  <p className="text-sm font-medium text-emerald-700" role="status">
                    {submittedNotice}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 rounded-xl shadow-xs transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Konsultasi &amp; Booking via WhatsApp</span>
                </button>
              </form>
            </div>

            {/* Right Column: Google Maps Location Embed */}
            <div className="lg:col-span-7 flex flex-col rounded-3xl bg-white border border-sky-200 overflow-hidden shadow-xs">
              <div className="p-5 sm:p-6 border-b border-sky-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    Peta Lokasi Kantor Natura Tour &amp; Travel
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{OFFICE_ADDRESS}</p>
                </div>
                <a
                  href={GOOGLE_MAPS_DIRECT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 active:bg-sky-800 rounded-xl transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Buka di Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <div className="relative flex-1 min-h-[280px] sm:min-h-[420px] bg-sky-50">
                <iframe
                  title="Peta Lokasi Natura Tour & Travel - Bengkong Indah 2 Blok D5, Bengkong Sadai, Kota Batam"
                  src={GOOGLE_MAPS_EMBED_URL}
                  className="w-full h-full min-h-[280px] sm:min-h-[420px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer aligned left and right with PackagesSection container width */}
      <footer className="bg-emerald-50/50 pb-8 sm:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl overflow-hidden bg-gradient-to-r from-sky-700 via-cyan-700 to-emerald-700 text-white border border-sky-500/30 shadow-lg shadow-sky-900/10">
            {/* Top Footer Callout Strip */}
            <div className="border-b border-white/15 bg-white/5 px-5 sm:px-8 py-7 sm:py-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
                <div className="flex items-start sm:items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center text-amber-200 shrink-0">
                    <MessageCircle className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="font-display text-white font-bold text-base sm:text-lg">
                      Konsultasi Rencana Liburan Anda Sekarang!
                    </h4>
                    <p className="text-sky-50 text-xs sm:text-sm mt-0.5">
                      Konsultasi gratis jadwal penjemputan, rute wisata Batam, hingga penawaran
                      Paket All-In sesuai permintaan.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold text-emerald-950 bg-amber-300 hover:bg-amber-200 active:bg-amber-400 transition-colors shadow-sm whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Chat WhatsApp ({WHATSAPP_DISPLAY})</span>
                  </a>
                  <a
                    href="#paket"
                    className="min-h-[48px] inline-flex items-center justify-center px-5 py-3 rounded-xl text-xs sm:text-sm font-bold text-white bg-white/15 hover:bg-white/25 active:bg-white/30 border border-white/25 transition-colors whitespace-nowrap"
                  >
                    Lihat Paket Wisata
                  </a>
                </div>
              </div>
            </div>

            {/* Main Footer Columns — extra bottom padding on Android so FloatingWhatsApp doesn't obscure copyright */}
            <div className="px-5 sm:px-8 pt-10 pb-20 sm:py-12">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/20">
                <div className="md:col-span-5">
                  <NaturaLogo variant="dark" size="md" />
                  <p className="mt-4 text-sm text-sky-50 leading-relaxed max-w-md">
                    Travel agent terpercaya di Kota Batam, Kepulauan Riau. Melayani perjalanan
                    wisata 2D1N private group dan rombongan, transportasi mobil AC private yang
                    bersih dan nyaman.
                  </p>
                </div>

                <div className="md:col-span-3">
                  <p className="font-display text-sm font-semibold text-white">Navigasi</p>
                  <ul className="mt-3 space-y-1 text-sm text-sky-50">
                    <li>
                      <a
                        href="#beranda"
                        className="inline-block py-1 hover:text-amber-200 transition-colors"
                      >
                        Beranda
                      </a>
                    </li>
                    <li>
                      <a
                        href="#paket"
                        className="inline-block py-1 hover:text-amber-200 transition-colors"
                      >
                        Paket Wisata
                      </a>
                    </li>
                    <li>
                      <a
                        href="#blog"
                        className="inline-block py-1 hover:text-amber-200 transition-colors"
                      >
                        Blog Wisata
                      </a>
                    </li>
                    <li>
                      <a
                        href="#kontak"
                        className="inline-block py-1 hover:text-amber-200 transition-colors"
                      >
                        Kontak
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="md:col-span-4">
                  <p className="font-display text-sm font-semibold text-white">Kontak Resmi</p>
                  <ul className="mt-3 space-y-2.5 text-sm text-sky-50">
                    <li>{OFFICE_ADDRESS}</li>
                    <li>
                      WhatsApp / HP:{' '}
                      <a
                        href={buildWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block py-0.5 text-white font-semibold hover:text-amber-200 hover:underline tabular-nums"
                      >
                        {WHATSAPP_DISPLAY}
                      </a>
                    </li>
                    <li>
                      Email:{' '}
                      <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="inline-block py-0.5 text-white font-semibold hover:text-amber-200 hover:underline break-all sm:break-normal"
                      >
                        {CONTACT_EMAIL}
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-sky-100">
                <p>
                  &copy; {new Date().getFullYear()} {BUSINESS_NAME}. Seluruh hak cipta dilindungi.
                </p>
                <p>Kota Batam, Kepulauan Riau</p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

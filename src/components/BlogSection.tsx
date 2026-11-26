import { useState, useEffect } from 'react';
import { BookOpen, MessageCircle, X } from 'lucide-react';
import {
  BLOG_ARTICLES,
  BLOG_CATEGORIES,
  BlogArticle,
  BlogCategoryId,
  buildWhatsAppUrl,
} from '../data/travelData';
import { ResilientImage } from './ResilientImage';

export function BlogSection() {
  const [activeCategory, setActiveCategory] = useState<BlogCategoryId>('all');
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);

  const filteredArticles =
    activeCategory === 'all'
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((article) => article.categoryId === activeCategory);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedArticle(null);
      }
    };
    if (selectedArticle) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedArticle]);

  const buildArticleWaMessage = (articleTitle: string) =>
    `Halo Admin Natura Tour & Travel Batam! Saya membaca artikel tentang ${articleTitle} di website dan ingin memesan Paket Wisata ke Batam. Pilihan Paket: (2D1N 4-6 Pax / 2D1N Max 14 Pax), Tanggal Trip: ..., Jumlah Peserta: ...`;

  return (
    <section id="blog" className="py-12 sm:py-20 bg-slate-50/70 border-y border-sky-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-semibold text-emerald-600">Blog Wisata Batam</p>
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mt-1.5 [text-wrap:balance]">
            Panduan Kuliner, Wisata Ikonik &amp; Hiburan Keluarga di Batam
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
            Temukan inspirasi destinasi favorit di Kota Batam mulai dari hidangan laut segar,
            pemandangan Jembatan Barelang dan masjid megah, hingga wahana bermain seru untuk
            keluarga.
          </p>
        </div>

        {/* Mobile-friendly swipeable category tabs */}
        <div className="mt-6 sm:mt-7 -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto no-scrollbar snap-x pb-1">
          <div
            role="tablist"
            aria-label="Filter kategori artikel wisata"
            className="inline-flex items-center gap-1.5 p-1.5 bg-white border border-sky-200 rounded-2xl shadow-xs"
          >
            {BLOG_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              const count =
                category.id === 'all'
                  ? BLOG_ARTICLES.length
                  : BLOG_ARTICLES.filter((a) => a.categoryId === category.id).length;

              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`snap-start min-h-[44px] px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                    isActive
                      ? 'bg-sky-600 text-white shadow-xs'
                      : 'text-sky-900 hover:text-sky-700 hover:bg-sky-50'
                  }`}
                >
                  {category.label}{' '}
                  <span
                    className={`font-normal tabular-nums ${
                      isActive ? 'text-sky-100' : 'text-sky-600/70'
                    }`}
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Articles Grid */}
        <div className="mt-6 sm:mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {filteredArticles.map((article) => (
            <article
              key={article.id}
              className="group flex flex-col justify-between rounded-3xl border border-sky-100 bg-white overflow-hidden shadow-xs transition-all duration-200 hover:border-sky-300 hover:shadow-lg hover:shadow-sky-100/60"
            >
              <div>
                <div className="aspect-[4/3] w-full bg-sky-50 overflow-hidden">
                  <ResilientImage
                    src={article.image}
                    alt={article.imageAlt}
                    fallbackTitle={article.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="p-5 sm:p-6">
                  {/* Unboxed typographic metadata */}
                  <p className="text-xs font-semibold text-sky-600">
                    {article.categoryLabel} · {article.location}
                  </p>

                  <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 mt-1.5">
                    {article.title}
                  </h3>

                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{article.summary}</p>

                  <p className="mt-3 text-xs font-medium text-emerald-700">
                    {article.highlights.join(' · ')}
                  </p>

                  <button
                    type="button"
                    onClick={() => setSelectedArticle(article)}
                    className="mt-3 inline-flex items-center gap-1.5 min-h-[44px] py-2 text-sm font-semibold text-sky-600 hover:text-sky-800 active:text-sky-900 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded"
                  >
                    <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Baca Artikel Lengkap</span>
                  </button>
                </div>
              </div>

              {/* Required WhatsApp CTA at the end of every article */}
              <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-4 border-t border-emerald-100 bg-gradient-to-r from-emerald-50/80 to-sky-50/70">
                <a
                  href={buildWhatsAppUrl(buildArticleWaMessage(article.title))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-3 text-xs sm:text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 rounded-xl shadow-xs transition-colors duration-150 text-center leading-snug"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    Mau liburan ke sini tanpa ribet? Pesan Paket Wisata di Natura Tour &amp; Travel!
                  </span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-sky-950/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[90dvh] overflow-y-auto overscroll-contain border border-sky-200 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full bg-sky-50">
              <ResilientImage
                src={selectedArticle.image}
                alt={selectedArticle.imageAlt}
                fallbackTitle={selectedArticle.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="Tutup artikel"
                className="absolute top-3 right-3 sm:top-3.5 sm:right-3.5 w-11 h-11 rounded-full bg-white/95 text-slate-900 hover:bg-white active:bg-slate-100 flex items-center justify-center shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 sm:p-8">
              <p className="text-xs font-semibold text-sky-600">
                {selectedArticle.categoryLabel} · {selectedArticle.location}
              </p>

              <h3
                id="article-modal-title"
                className="font-display text-xl sm:text-3xl font-bold text-slate-900 mt-2"
              >
                {selectedArticle.title}
              </h3>

              <p className="mt-4 text-sm sm:text-base text-slate-700 leading-relaxed">
                {selectedArticle.fullStory}
              </p>

              <div className="mt-5 pt-5 border-t border-sky-100">
                <p className="text-sm font-semibold text-slate-900">Daya Tarik Utama:</p>
                <p className="text-sm font-medium text-emerald-700 mt-1">
                  {selectedArticle.highlights.join(' · ')}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-sky-100 flex flex-col sm:flex-row gap-3">
                <a
                  href={buildWhatsAppUrl(buildArticleWaMessage(selectedArticle.title))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 rounded-xl transition-colors text-center"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    Mau liburan ke sini tanpa ribet? Pesan Paket Wisata di Natura Tour &amp; Travel!
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

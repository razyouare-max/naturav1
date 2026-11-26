import { MessageCircle } from 'lucide-react';
import { DEFAULT_WA_MESSAGE, buildWhatsAppUrl } from '../data/travelData';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl(DEFAULT_WA_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat Admin Natura Tour & Travel via WhatsApp"
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 sm:bottom-6 sm:right-6 z-40 h-11 inline-flex items-center gap-2 px-3.5 sm:px-4 rounded-full bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white shadow-lg shadow-emerald-900/25 transition-transform duration-150 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="text-xs sm:text-sm font-semibold whitespace-nowrap">
        <span className="sm:hidden">Chat WA</span>
        <span className="hidden sm:inline">Chat WhatsApp</span>
      </span>
    </a>
  );
}

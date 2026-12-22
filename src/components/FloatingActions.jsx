import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';

export default function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3.5">
      <a
        href={SCHOOL_INFO.whatsappDefaultUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        className="group relative flex items-center"
      >
        <span className="pointer-events-none mr-3 hidden sm:inline-block rounded-full bg-[#0B3B2A] text-white text-xs font-semibold px-3 py-1.5 shadow-md opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 whitespace-nowrap">
          Chat on WhatsApp
        </span>
        <span className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#1ebe57] text-white shadow-lg shadow-black/20 flex items-center justify-center animate-pulse-ring transition-transform duration-200 group-hover:scale-110">
          <MessageCircle className="w-6 h-6" />
        </span>
      </a>

      <a
        href={SCHOOL_INFO.telPrimary}
        aria-label="Call now"
        title="Call 9334317038"
        className="group relative flex items-center"
      >
        <span className="pointer-events-none mr-3 hidden sm:inline-block rounded-full bg-[#0B3B2A] text-white text-xs font-semibold px-3 py-1.5 shadow-md opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 whitespace-nowrap">
          Call {SCHOOL_INFO.phonePrimary}
        </span>
        <span className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#0FA958] hover:bg-[#0B7A43] text-white shadow-lg shadow-black/20 flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
          <Phone className="w-6 h-6" />
        </span>
      </a>
    </div>
  );
}

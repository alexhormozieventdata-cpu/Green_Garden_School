import React from 'react';
import { Phone } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';
import { useEnquiry } from '../context/EnquiryContext';

export default function BottomCtaCard({ preselectedClass = '' }) {
  const { openEnquiryModal } = useEnquiry();

  return (
    <section className="max-w-7xl mx-auto px-4 pb-16 pt-4">
      <div className="rounded-3xl bg-[#0B7A43] text-white p-8 sm:p-10 sm:pr-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-lg">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold">
            Have a question? We&apos;re happy to help.
          </h2>
          <p className="mt-2 text-sm sm:text-base text-white/85 max-w-2xl">
            Reach out for admission details, class timings, campus visits, or transport routes at our Jakariyapur campus.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => openEnquiryModal(preselectedClass)}
            className="rounded-full bg-[#F5A623] hover:bg-[#C97F0F] text-white font-semibold text-sm px-6 py-3 shadow-sm transition"
          >
            Enquire now
          </button>
          <a
            href={SCHOOL_INFO.telPrimary}
            className="inline-flex items-center gap-2 rounded-full bg-white text-[#0B7A43] hover:bg-[#FFFCF4] font-bold text-sm px-5 py-3 transition"
          >
            <Phone className="w-4 h-4" />
            <span>{SCHOOL_INFO.phonePrimary}</span>
          </a>
        </div>
      </div>
    </section>
  );
}

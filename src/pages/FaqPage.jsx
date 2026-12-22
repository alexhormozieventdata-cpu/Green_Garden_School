import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { HelpCircle, ChevronDown, Search } from 'lucide-react';
import PageHero from '../components/PageHero';
import BottomCtaCard from '../components/BottomCtaCard';
import Reveal from '../components/Reveal';
import { FAQS_DATA } from '../data/schoolData';

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState(0);
  const [query, setQuery] = useState('');

  const filteredFaqs = FAQS_DATA.filter(
    (item) =>
      item.question.toLowerCase().includes(query.toLowerCase()) ||
      item.answer.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <Helmet>
        <title>School Admission FAQs Patna | Green Garden Global School</title>
        <meta name="description" content="Answers to admission, CBSE, preschool, transport and facilities questions at Green Garden Global School, Patna." />
      </Helmet>
      <PageHero
        icon={HelpCircle}
        eyebrow="Help & Guidance"
        title="Admission & School FAQs"
        subtitle="Common questions asked by parents about admissions, CBSE curriculum, Kids Garden School, and transport."
        breadcrumbs={[{ label: 'FAQs' }]}
        theme="cyan"
      />

      <section className="max-w-4xl mx-auto px-4 py-14 space-y-6">
        {/* Search Input */}
        <div className="relative">
          <Search className="w-5 h-5 text-[#5B6B62] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpenIndex(0);
            }}
            placeholder="Search questions (e.g., CBSE, transport, Kids Garden, admission)..."
            aria-label="Search FAQs"
            className="w-full rounded-2xl bg-white border border-[#0FA958]/25 pl-12 pr-4 py-3.5 text-sm shadow-sm focus:border-[#0B7A43] focus:outline-none focus:ring-2 focus:ring-[#0B7A43]/20"
          />
        </div>

        <div className="space-y-3.5">
          {filteredFaqs.length === 0 ? (
            <div className="rounded-2xl bg-white border border-[#0FA958]/15 p-8 text-center text-sm text-[#3A453E]">
              No matching question found for &ldquo;{query}&rdquo;. Please contact us directly below.
            </div>
          ) : (
            filteredFaqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <Reveal key={faq.question} delay={idx * 40}>
                  <div className="rounded-2xl bg-white border border-[#0FA958]/15 hover:border-[#0B7A43]/40 overflow-hidden shadow-sm transition-colors">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                      className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-semibold text-[#1C231F] hover:text-[#0B7A43] transition-colors"
                    >
                      <span className="text-sm sm:text-base">{faq.question}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#0B7A43] shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="animate-fade-in px-6 pb-5 text-sm sm:text-base text-[#3A453E] leading-relaxed border-t border-stone-100 pt-3">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })
          )}
        </div>
      </section>

      <BottomCtaCard />
    </div>
  );
}

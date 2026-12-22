import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { MapPin, CheckCircle2, Phone, Navigation, Bus } from 'lucide-react';
import PageHero from '../components/PageHero';
import BottomCtaCard from '../components/BottomCtaCard';
import Reveal from '../components/Reveal';
import { LOCALITIES_DATA, SCHOOL_INFO } from '../data/schoolData';
import { useEnquiry } from '../context/EnquiryContext';

export default function LocalityPage() {
  const location = useLocation();
  const { openEnquiryModal } = useEnquiry();

  const data =
    LOCALITIES_DATA[location.pathname] ||
    Object.values(LOCALITIES_DATA)[0];

  return (
    <div>
      <Helmet>
        <title>{data.title} | Green Garden Global School</title>
        <meta name="description" content={data.subtitle} />
      </Helmet>
      <PageHero
        icon={MapPin}
        eyebrow={`Serving ${data.name}, Patna`}
        title={data.title}
        subtitle={data.subtitle}
        breadcrumbs={[
          { label: 'Locations' },
          { label: `Near ${data.name}` },
        ]}
        theme="amber"
      />

      <section className="max-w-7xl mx-auto px-4 py-14 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <Reveal direction="left">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-[#0FA958]/25 text-[#0B7A43] text-xs font-bold px-3.5 py-1 mb-3">
              <Bus className="w-3.5 h-3.5" />
              <span>Easy commute from {data.name}</span>
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#0B7A43]">
              What {data.name} parents can expect
            </h2>
            <p className="mt-4 text-base text-[#3A453E] leading-relaxed">
              {data.intro}
            </p>
            <ul className="mt-6 space-y-3">
              {data.expectations.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm sm:text-base text-[#1C231F]"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#0B7A43] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openEnquiryModal()}
                className="rounded-full bg-[#F5A623] hover:bg-[#C97F0F] hover:-translate-y-0.5 text-white font-semibold text-sm px-6 py-3 shadow-sm hover:shadow-md transition-all"
              >
                Admission Enquiry
              </button>
              <a
                href={SCHOOL_INFO.telPrimary}
                className="inline-flex items-center gap-2 rounded-full border border-[#0B7A43] text-[#0B7A43] font-semibold text-sm px-5 py-3 hover:bg-[#0B7A43]/5 transition"
              >
                <Phone className="w-4 h-4" />
                <span>Call {SCHOOL_INFO.phonePrimary}</span>
              </a>
            </div>
          </Reveal>

          <Reveal direction="right" delay={100}>
            <div className="group rounded-3xl overflow-hidden shadow-lg border border-[#0FA958]/15 aspect-[4/3]">
              <img
                src="/images/hero-campus.webp"
                alt={`Green Garden Global School near ${data.name}`}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>

        {/* Where the campus is */}
        <Reveal>
          <div className="rounded-3xl bg-[#F5F1E8] border border-[#0FA958]/15 p-7 sm:p-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#C97F0F]">
                Where the campus is
              </p>
              <h3 className="font-serif text-2xl font-bold text-[#0B7A43] mt-1">
                {SCHOOL_INFO.shortName}
              </h3>
              <p className="mt-2 text-sm sm:text-base text-[#3A453E] flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#0B7A43] shrink-0 mt-1" />
                <span>{SCHOOL_INFO.addressFull}</span>
              </p>
            </div>
            <a
              href={SCHOOL_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#0B7A43] hover:bg-[#0B3B2A] hover:-translate-y-0.5 text-white font-semibold text-sm px-6 py-3 shrink-0 transition-all"
            >
              <Navigation className="w-4 h-4" />
              <span>Get Directions</span>
            </a>
          </div>
        </Reveal>

        {/* Locality Q&As */}
        <div>
          <h3 className="font-serif text-2xl font-bold text-[#0B7A43] mb-5">
            Common questions from {data.name} families
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {data.qas.map((qa, idx) => (
              <Reveal key={qa.q} delay={idx * 70}>
                <div className="h-full rounded-2xl bg-white border border-[#0FA958]/15 p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <h4 className="font-serif text-lg font-bold text-[#0B7A43]">
                    {qa.q}
                  </h4>
                  <p className="mt-2 text-sm text-[#3A453E] leading-relaxed">
                    {qa.a}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <BottomCtaCard />
    </div>
  );
}

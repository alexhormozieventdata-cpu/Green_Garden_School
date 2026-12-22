import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useLocation } from 'react-router-dom';
import { GraduationCap, CheckCircle2, Phone, ArrowRight, Clock } from 'lucide-react';
import PageHero from '../components/PageHero';
import BottomCtaCard from '../components/BottomCtaCard';
import Reveal from '../components/Reveal';
import { CLASSES_DATA, SCHOOL_INFO } from '../data/schoolData';
import { useEnquiry } from '../context/EnquiryContext';

const CLASS_THEMES = {
  'play-group': { heroTheme: 'cyan', rhythm: ['Welcome & Circle Time', 'Sensory & Motor Play', 'Rhymes & Story Hour', 'Art & Happy Snacks'] },
  nursery: { heroTheme: 'cyan', rhythm: ['Morning Prayer & Song', 'Phonics & Picture Cards', 'Number Games', 'Craft & Outdoor Play'] },
  lkg: { heroTheme: 'green', rhythm: ['Assembly & Greeting', 'English & Hindi Letters', 'Shapes & Counting', 'Storytelling & Drawing'] },
  ukg: { heroTheme: 'green', rhythm: ['Reading Readiness', 'Early Addition & Math', 'EVS Discovery', 'Show & Tell Confidence'] },
  primary: { heroTheme: 'green', rhythm: ['Core Languages & Math', 'Smart Board Science/EVS', 'Library Reading Hour', 'Sports & Dance'] },
  middle: { heroTheme: 'teal', rhythm: ['Subject Concept Classes', 'Science & Computer Lab', 'Guided Doubt Clearing', 'Sports & Cultural Clubs'] },
  secondary: { heroTheme: 'forest', rhythm: ['Focused CBSE Lectures', 'Practice Worksheets', 'Periodic Assessment', 'Board Mentoring'] },
};

export default function ClassDetailPage() {
  const location = useLocation();
  const { openEnquiryModal } = useEnquiry();

  const current =
    CLASSES_DATA.find((c) => c.slug === location.pathname) || CLASSES_DATA[0];
  const related = CLASSES_DATA.filter((c) => c.id !== current.id).slice(0, 3);
  const meta = CLASS_THEMES[current.id] || CLASS_THEMES['play-group'];

  const modalClassValue = current.shortName.includes('Primary')
    ? 'Class I'
    : current.shortName.includes('Middle')
    ? 'Class VI'
    : current.shortName.includes('Secondary')
    ? 'Class IX'
    : current.shortName;

  return (
    <div>
      <Helmet>
        <title>{current.name} Admission in Jakariyapur, Patna | Green Garden Global School</title>
        <meta name="description" content={`${current.name} admission and learning information at Green Garden Global School, Jakariyapur, Patna.`} />
      </Helmet>
      <PageHero
        icon={GraduationCap}
        eyebrow={current.stage}
        title={current.name}
        subtitle={current.tagline}
        breadcrumbs={[
          { label: 'Academics', to: '/cbse-curriculum-patna' },
          { label: current.shortName },
        ]}
        theme={meta.heroTheme}
      />

      <section className="max-w-7xl mx-auto px-4 py-14 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <Reveal direction="left">
            <span className="inline-block rounded-full bg-[#FFD84D] text-[#3A2A0A] text-xs font-bold px-3.5 py-1">
              {current.ageRange}
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#0B7A43] mt-3">
              What this class offers
            </h2>
            <p className="mt-3 text-base text-[#3A453E] leading-relaxed">
              {current.description}
            </p>

            <ul className="mt-6 space-y-3.5">
              {current.highlights.map((hl) => (
                <li
                  key={hl}
                  className="flex items-start gap-3 text-sm sm:text-base text-[#1C231F]"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#0B7A43] shrink-0 mt-0.5" />
                  <span>{hl}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openEnquiryModal(modalClassValue)}
                className="rounded-full bg-[#F5A623] hover:bg-[#C97F0F] hover:-translate-y-0.5 text-white font-semibold text-sm px-6 py-3 shadow-sm hover:shadow-md transition-all"
              >
                Enquire for {current.shortName}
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
                src={current.image}
                alt={current.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>

        {/* Daily Learning Rhythm Strip unique per stage */}
        <Reveal>
          <div className="rounded-3xl bg-[#F5F1E8] border border-[#0FA958]/15 p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C97F0F]">
              <Clock className="w-4 h-4" />
              <span>Daily Learning Rhythm — {current.shortName}</span>
            </div>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {meta.rhythm.map((item, idx) => (
                <div
                  key={item}
                  className="rounded-2xl bg-white border border-[#0FA958]/15 p-4 shadow-sm hover:-translate-y-1 transition-all duration-200"
                >
                  <span className="text-[11px] font-extrabold text-[#0B7A43]">
                    0{idx + 1}
                  </span>
                  <p className="font-serif text-base font-bold text-[#1C231F] mt-1">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Related classes */}
        <div className="pt-2">
          <p className="text-xs font-bold uppercase tracking-wider text-[#C97F0F]">
            Related classes
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B7A43] mt-1">
            Explore other stages
          </h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
            {related.map((cls, idx) => (
              <Reveal key={cls.id} delay={idx * 60}>
                <Link
                  to={cls.slug}
                  className="group block h-full rounded-2xl bg-white border border-[#0FA958]/15 hover:border-[#0B7A43]/40 p-6 shadow-sm hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300"
                >
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#C97F0F]">
                    {cls.ageRange}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-[#0B7A43] mt-1">
                    {cls.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#3A453E]">{cls.tagline}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0B7A43] group-hover:text-[#C97F0F] transition-colors">
                    <span>View {cls.shortName}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <BottomCtaCard preselectedClass={modalClassValue} />
    </div>
  );
}

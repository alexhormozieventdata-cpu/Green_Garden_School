import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Smile, CheckCircle2, ArrowRight, Palette, BookHeart, Music2 } from 'lucide-react';
import PageHero from '../components/PageHero';
import BottomCtaCard from '../components/BottomCtaCard';
import Reveal from '../components/Reveal';
import { CLASSES_DATA } from '../data/schoolData';
import { useEnquiry } from '../context/EnquiryContext';

const PRESCHOOL_CLASSES = CLASSES_DATA.slice(0, 4);

const PLAY_PILLARS = [
  { icon: Palette, title: 'Hands-On Discovery', desc: 'Colors, clay, blocks, and sensory play every morning.' },
  { icon: BookHeart, title: 'Warm Care', desc: 'Patient early-years teachers helping toddlers feel at home.' },
  { icon: Music2, title: 'Rhymes & Expression', desc: 'Action songs, storytelling circles, and cheerful stage confidence.' },
];

export default function KidsGardenPage({ mode = 'overview' }) {
  const { openEnquiryModal } = useEnquiry();

  const headers = {
    overview: {
      title: 'Kids Garden School — Play & Learn',
      subtitle: 'Our dedicated early childhood unit in Jakariyapur, Patna for Play Group, Nursery, LKG, and UKG.',
      crumbs: [{ label: 'Kids Garden School' }],
    },
    about: {
      title: 'About Kids Garden School',
      subtitle: 'Play, Learn, Explore and Grow — a warm first school philosophy for young children.',
      crumbs: [
        { label: 'Kids Garden School', to: '/play-school-jakariyapur-patna' },
        { label: 'About Kids Garden' },
      ],
    },
    classes: {
      title: 'Kids Garden School Classes',
      subtitle: 'Play Group, Nursery, LKG, and UKG structured around joyful discovery.',
      crumbs: [
        { label: 'Kids Garden School', to: '/play-school-jakariyapur-patna' },
        { label: 'Kids Garden Classes' },
      ],
    },
  };

  const current = headers[mode] || headers.overview;

  return (
    <div>
      <Helmet>
        <title>{`${current.title} | Patna`}</title>
        <meta name="description" content={current.subtitle} />
      </Helmet>
      <PageHero
        icon={Smile}
        eyebrow="Early Years Unit"
        title={current.title}
        subtitle={current.subtitle}
        breadcrumbs={current.crumbs}
        theme="cyan"
      />

      <section className="max-w-7xl mx-auto px-4 py-14 space-y-14">
        {mode !== 'classes' && (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <Reveal direction="left">
                <div className="group rounded-3xl overflow-hidden shadow-lg border border-cyan-200 aspect-[4/3]">
                  <img
                    src="/images/kids-garden.webp"
                    alt="Kids Garden School Classroom"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </Reveal>

              <Reveal direction="right" delay={100}>
                <p className="text-xs font-bold uppercase tracking-wider text-[#0E7C93]">
                  Early learning focus
                </p>
                <h2 className="font-serif text-3xl font-bold text-[#0B7A43] mt-2">
                  {mode === 'about'
                    ? 'Gentle care & joyful curiosity'
                    : 'Play, Learn, Explore and Grow'}
                </h2>
                <p className="mt-4 text-base text-[#3A453E] leading-relaxed">
                  Kids Garden School forms the foundational wing of Green Garden Global School. Every classroom is designed to make children feel safe, loved, and excited to learn through songs, hands-on toys, colorful visuals, and caring teacher guidance.
                </p>
                <ul className="mt-5 space-y-3 text-sm sm:text-base text-[#1C231F]">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-[#0B7A43] shrink-0 mt-0.5" />
                    <span>Phonics, storytelling, rhymes, and early number games</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-[#0B7A43] shrink-0 mt-0.5" />
                    <span>Art, craft, block play, and fine motor development</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-[#0B7A43] shrink-0 mt-0.5" />
                    <span>Smooth transition directly into Primary School on the same campus</span>
                  </li>
                </ul>

                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => openEnquiryModal('Play Group')}
                    className="rounded-full bg-[#F5A623] hover:bg-[#C97F0F] hover:-translate-y-0.5 text-white font-semibold text-sm px-6 py-3 shadow-sm hover:shadow-md transition-all"
                  >
                    Enquire for Play School
                  </button>
                  <Link
                    to="/classes-kids-garden-school"
                    className="group inline-flex items-center gap-1.5 rounded-full border border-[#0B7A43] text-[#0B7A43] font-semibold text-sm px-5 py-3 hover:bg-[#0B7A43]/5 transition"
                  >
                    <span>View Preschool Classes</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {PLAY_PILLARS.map((p, idx) => {
                const Icon = p.icon;
                return (
                  <Reveal key={p.title} delay={idx * 70}>
                    <div className="group h-full rounded-2xl bg-[#E5F6F9] border border-cyan-200 p-6 hover:-translate-y-1 transition-all duration-300">
                      <div className="w-11 h-11 rounded-xl bg-white text-[#0E7C93] flex items-center justify-center mb-3 shadow-sm group-hover:scale-110 transition-transform">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-serif text-xl font-bold text-[#0B7A43]">{p.title}</h3>
                      <p className="mt-2 text-sm text-[#3A453E]">{p.desc}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </>
        )}

        {/* 4 Preschool Class Cards */}
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#0E7C93]">
            Preschool Programs
          </p>
          <h2 className="font-serif text-3xl font-bold text-[#0B7A43] mt-1">
            Play Group to UKG
          </h2>
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PRESCHOOL_CLASSES.map((cls, idx) => (
              <Reveal key={cls.id} delay={idx * 60}>
                <Link
                  to={cls.slug}
                  className="group block h-full rounded-2xl bg-[#E5F6F9]/70 hover:bg-white border border-cyan-200 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-white">
                    <img
                      src={cls.image}
                      alt={cls.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#0E7C93]">
                      {cls.ageRange}
                    </span>
                    <h3 className="font-serif text-xl font-bold text-[#0B7A43] mt-1">
                      {cls.name}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#3A453E] flex-1">
                      {cls.tagline}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0B7A43]">
                      <span>Explore {cls.shortName}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <BottomCtaCard preselectedClass="Play Group" />
    </div>
  );
}

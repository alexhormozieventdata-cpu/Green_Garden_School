import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Trophy, Music, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import BottomCtaCard from '../components/BottomCtaCard';
import Reveal from '../components/Reveal';
import { ACTIVITIES_DATA } from '../data/schoolData';
import { useEnquiry } from '../context/EnquiryContext';

const DANCE_STYLES = [
  { title: 'Classical Foundations', desc: 'Grace, mudras, rhythm patterns, and expressive storytelling.' },
  { title: 'Folk & Cultural', desc: 'Celebrating regional Indian traditions and festival choreographies.' },
  { title: 'Contemporary Movement', desc: 'Modern expressive sequences building agility and stage poise.' },
  { title: 'Rhythm & Fitness', desc: 'Energetic warm-ups that improve stamina, flexibility, and posture.' },
];

const VARIANT_CONTENT = {
  all: {
    icon: Sparkles,
    theme: 'green',
    eyebrow: 'Co-Curricular Life',
    title: 'School Activities in Patna',
    subtitle: 'Balancing academics with sports, cultural celebrations, classroom projects, and dance.',
    breadcrumbs: [{ label: 'Activities' }],
  },
  sports: {
    icon: Trophy,
    theme: 'amber',
    eyebrow: 'Physical Education',
    title: 'Sports Activities',
    subtitle: 'Building stamina, teamwork, discipline, and joyful sportsmanship across all grades.',
    breadcrumbs: [
      { label: 'Activities', to: '/school-activities-patna' },
      { label: 'Sports Activities' },
    ],
    image: '/images/hero-campus.webp',
    highlights: [
      'Regular morning physical drills and outdoor fitness games',
      'Age-appropriate races, team relays, and group playground activities',
      'Encouraging fair play, resilience, and healthy daily habits',
    ],
    description:
      'Physical movement keeps students energetic and focused in class. Our sports activities promote coordination, confidence, and friendly team spirit across Play Group to Class X.',
  },
  cultural: {
    icon: Sparkles,
    theme: 'pink',
    eyebrow: 'Expression & Tradition',
    title: 'Cultural Activities',
    subtitle: 'Celebrating festivals, stage confidence, music, art, and creative expression.',
    breadcrumbs: [
      { label: 'Activities', to: '/school-activities-patna' },
      { label: 'Cultural Activities' },
    ],
    image: '/images/dance-academy.webp',
    highlights: [
      'Annual cultural events, Independence Day & Republic Day programs',
      'Speech, poetry recitation, drawing, and festival celebrations',
      'Helping every student overcome stage hesitation in a supportive setting',
    ],
    description:
      'Cultural activities help children appreciate heritage, communicate clearly in front of peers, and express creativity with pride.',
  },
  dance: {
    icon: Music,
    theme: 'pink',
    eyebrow: 'Our Performing Arts Wing',
    title: 'Garden Dance Academy',
    subtitle: 'Classical, contemporary, folk, and fitness-oriented dance training for young learners.',
    breadcrumbs: [
      { label: 'Activities', to: '/school-activities-patna' },
      { label: 'Garden Dance Academy' },
    ],
    image: '/images/dance-academy.webp',
    highlights: [
      'Classical, folk, contemporary, and rhythm-based fitness training',
      'Focus on posture, coordination, musicality, and joyful expression',
      'Guided rehearsals for school showcases and annual celebrations',
    ],
    description:
      'Garden Dance Academy brings structured movement and artistic expression right to our campus. Students learn classical basics, energetic folk styles, contemporary choreography, and rhythm fitness.',
    whoCanEnquire:
      'Students of Green Garden Global School and Kids Garden School as well as interested young learners in Jakariyapur and nearby areas can enquire about batch timings and participation.',
  },
};

export default function ActivitiesPage({ variant = 'all' }) {
  const { openEnquiryModal } = useEnquiry();
  const cfg = VARIANT_CONTENT[variant] || VARIANT_CONTENT.all;

  return (
    <div>
      <Helmet>
        <title>{variant === 'dance' ? 'Garden Dance Academy Patna' : variant === 'sports' ? 'School Sports Activities Patna' : variant === 'cultural' ? 'Cultural Activities at School Patna' : 'School Activities in Patna'} | Green Garden Global School</title>
        <meta name="description" content="Sports, dance, music, art and co-curricular activities for students at Green Garden Global School in Patna." />
      </Helmet>
      <PageHero
        icon={cfg.icon}
        eyebrow={cfg.eyebrow}
        title={cfg.title}
        subtitle={cfg.subtitle}
        breadcrumbs={cfg.breadcrumbs}
        theme={cfg.theme}
      />

      {variant === 'all' ? (
        <section className="max-w-7xl mx-auto px-4 py-14 space-y-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ACTIVITIES_DATA.map((act, idx) => (
              <Reveal key={act.id} delay={idx * 70}>
                <Link
                  to={act.path}
                  className="group block h-full rounded-2xl bg-white border border-[#0FA958]/15 hover:border-[#0B7A43]/40 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-emerald-50">
                    <img
                      src={act.image}
                      alt={act.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <h2 className="font-serif text-xl font-bold text-[#0B7A43]">
                      {act.title}
                    </h2>
                    <p className="mt-2 text-sm text-[#3A453E] flex-1">{act.summary}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0B7A43] group-hover:text-[#C97F0F] transition-colors">
                      <span>Explore</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      ) : (
        <section className="max-w-7xl mx-auto px-4 py-14 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <Reveal direction="left">
              <h2 className="font-serif text-3xl font-bold text-[#0B7A43]">
                {cfg.title} at Green Garden
              </h2>
              <p className="mt-4 text-base text-[#3A453E] leading-relaxed">
                {cfg.description}
              </p>
              <ul className="mt-6 space-y-3">
                {cfg.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm sm:text-base text-[#1C231F]"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#0B7A43] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {cfg.whoCanEnquire && (
                <div className="mt-7 rounded-2xl bg-[#FCE9F1] border border-pink-200 p-5">
                  <h3 className="font-serif text-lg font-bold text-[#0B7A43]">
                    Who can enquire
                  </h3>
                  <p className="mt-1.5 text-sm text-[#3A453E] leading-relaxed">
                    {cfg.whoCanEnquire}
                  </p>
                </div>
              )}

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openEnquiryModal()}
                  className="rounded-full bg-[#F5A623] hover:bg-[#C97F0F] hover:-translate-y-0.5 text-white font-semibold text-sm px-6 py-3 shadow-sm hover:shadow-md transition-all"
                >
                  Enquire now
                </button>
                <Link
                  to="/school-activities-patna"
                  className="rounded-full border border-[#0B7A43] text-[#0B7A43] font-semibold text-sm px-5 py-3 hover:bg-[#0B7A43]/5 transition"
                >
                  All Activities
                </Link>
              </div>
            </Reveal>

            <Reveal direction="right" delay={100}>
              <div className="group rounded-3xl overflow-hidden shadow-lg border border-[#0FA958]/15 aspect-[4/3]">
                <img
                  src={cfg.image}
                  alt={cfg.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </Reveal>
          </div>

          {variant === 'dance' && (
            <div className="rounded-3xl bg-[#FCE9F1] border border-pink-200 p-7 sm:p-9">
              <p className="text-xs font-bold uppercase tracking-wider text-pink-700">
                Training Styles
              </p>
              <h3 className="font-serif text-2xl font-bold text-[#0B7A43] mt-1">
                What students practice at Garden Dance Academy
              </h3>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {DANCE_STYLES.map((style, idx) => (
                  <Reveal key={style.title} delay={idx * 60}>
                    <div className="h-full rounded-2xl bg-white p-5 border border-pink-100 shadow-sm hover:-translate-y-1 transition-all duration-200">
                      <h4 className="font-serif text-lg font-bold text-[#0B7A43]">
                        {style.title}
                      </h4>
                      <p className="mt-2 text-xs sm:text-sm text-[#3A453E] leading-relaxed">
                        {style.desc}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      <BottomCtaCard />
    </div>
  );
}

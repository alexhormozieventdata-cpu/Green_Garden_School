import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { CalendarDays, Phone, Sparkles, Trophy, Music, Flag } from 'lucide-react';
import PageHero from '../components/PageHero';
import BottomCtaCard from '../components/BottomCtaCard';
import Reveal from '../components/Reveal';
import { SCHOOL_INFO } from '../data/schoolData';

const ANNUAL_HIGHLIGHTS = [
  {
    icon: Flag,
    title: 'National Celebrations',
    desc: 'Republic Day and Independence Day flag hoisting, patriotic songs, and cultural marches.',
  },
  {
    icon: Music,
    title: 'Annual Cultural Showcase',
    desc: 'Stage dances with Garden Dance Academy, skits, and student talent recognition.',
  },
  {
    icon: Trophy,
    title: 'Annual Sports Meet',
    desc: 'Track races, fun relays, and team games encouraging fitness and sportsmanship.',
  },
  {
    icon: Sparkles,
    title: 'Festival & Theme Days',
    desc: 'Children’s Day, Teachers’ Day, Saraswati Puja, and creative classroom exhibitions.',
  },
];

export default function EventsPage() {
  const [activeTab, setActiveTab] = useState('upcoming');

  return (
    <div>
      <Helmet>
        <title>School Events in Patna | Green Garden Global School</title>
        <meta name="description" content="Annual functions, sports meets, festivals and school celebrations at Green Garden Global School, Patna." />
      </Helmet>
      <PageHero
        icon={CalendarDays}
        eyebrow="School Calendar"
        title="School Events in Patna"
        subtitle="Stay updated on school celebrations, parent orientation days, sports meets, and cultural programs."
        breadcrumbs={[{ label: 'Events' }]}
        theme="amber"
      />

      <section className="max-w-6xl mx-auto px-4 py-14 space-y-12">
        <div>
          <div className="flex items-center gap-3 mb-7">
            <button
              type="button"
              onClick={() => setActiveTab('upcoming')}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                activeTab === 'upcoming'
                  ? 'bg-[#0B7A43] text-white shadow-md'
                  : 'bg-white border border-[#0FA958]/20 text-[#3A453E] hover:text-[#0B7A43]'
              }`}
            >
              Upcoming Events
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('past')}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                activeTab === 'past'
                  ? 'bg-[#0B7A43] text-white shadow-md'
                  : 'bg-white border border-[#0FA958]/20 text-[#3A453E] hover:text-[#0B7A43]'
              }`}
            >
              Past Events
            </button>
          </div>

          <div
            key={activeTab}
            className="animate-fade-in rounded-3xl border-2 border-dashed border-[#0FA958]/30 bg-white p-10 text-center space-y-4"
          >
            <div className="mx-auto w-14 h-14 rounded-2xl bg-emerald-50 text-[#0B7A43] flex items-center justify-center animate-float-slow">
              <CalendarDays className="w-7 h-7" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-[#0B7A43]">
              {activeTab === 'upcoming'
                ? 'No upcoming events are listed right now'
                : 'Past event archive is being updated'}
            </h2>
            <p className="text-sm sm:text-base text-[#3A453E] max-w-xl mx-auto">
              {activeTab === 'upcoming'
                ? 'Please check back soon for our next academic calendar updates, or call our school office for current event dates.'
                : 'Highlights and photographs from recent school celebrations are added regularly in our School Gallery.'}
            </p>
            <div className="pt-2">
              <a
                href={SCHOOL_INFO.telPrimary}
                className="inline-flex items-center gap-2 rounded-full bg-[#F5A623] hover:bg-[#C97F0F] hover:-translate-y-0.5 text-white font-semibold text-sm px-6 py-2.5 shadow-sm transition-all"
              >
                <Phone className="w-4 h-4" />
                <span>Call {SCHOOL_INFO.phonePrimary}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Annual Campus Traditions Grid */}
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#C97F0F]">
            Throughout the Year
          </p>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B7A43] mt-1">
            Annual school celebrations &amp; programs
          </h3>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ANNUAL_HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 60}>
                  <div className="group h-full rounded-2xl bg-[#F5F1E8] hover:bg-white border border-[#0FA958]/15 p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                    <div className="w-11 h-11 rounded-xl bg-white text-[#0B7A43] flex items-center justify-center mb-4 shadow-sm group-hover:bg-[#0B7A43] group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="font-serif text-lg font-bold text-[#0B7A43]">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-xs sm:text-sm text-[#3A453E] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <BottomCtaCard />
    </div>
  );
}

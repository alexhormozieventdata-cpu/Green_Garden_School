import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Building2, CheckCircle2, ArrowRight, Eye, Target, Sparkles, Compass } from 'lucide-react';
import PageHero from '../components/PageHero';
import BottomCtaCard from '../components/BottomCtaCard';
import Reveal from '../components/Reveal';

const FINDINGS = [
  'Seamless progression from Play Group to Class X on one campus',
  'Play & Learn early childhood foundation via Kids Garden School',
  'Structured CBSE curriculum with smart classroom visual aids',
  'Co-curricular balance through sports, cultural events & Garden Dance Academy',
];

const PILLARS = [
  {
    icon: Compass,
    title: 'One-Campus Journey',
    desc: 'From toddler Play Group steps right through Class X board preparation.',
  },
  {
    icon: Sparkles,
    title: 'Concept Clarity',
    desc: 'Interactive explanations rather than rote memorization.',
  },
  {
    icon: Eye,
    title: 'Attentive Care',
    desc: 'Supportive teachers and safe campus supervision every day.',
  },
  {
    icon: Target,
    title: 'Parent Partnership',
    desc: 'Direct phone, WhatsApp, and in-person campus communication.',
  },
];

export default function AboutPage() {
  return (
    <div>
      <Helmet>
        <title>About Green Garden Global School | Patna</title>
        <meta name="description" content="Learn about Green Garden Global School, its CBSE curriculum, teaching approach and campus in Jakariyapur, Patna." />
      </Helmet>
      <PageHero
        icon={Building2}
        eyebrow="About Our School"
        title="Green Garden Global School"
        subtitle="A caring, disciplined CBSE learning campus in Jakariyapur, Patna — from Play Group to Class X."
        breadcrumbs={[{ label: 'About Us' }]}
        theme="green"
      />

      <section className="max-w-7xl mx-auto px-4 py-14 space-y-14">
        {/* 4 Core Pillars Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.title} delay={idx * 60}>
                <div className="group h-full rounded-2xl bg-white border border-[#0FA958]/20 p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#0B7A43] flex items-center justify-center mb-3 group-hover:scale-110 group-hover:bg-[#0B7A43] group-hover:text-white transition-all duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#0B7A43]">{pillar.title}</h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#3A453E]">{pillar.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <Reveal direction="left">
            <p className="text-xs font-bold uppercase tracking-wider text-[#C97F0F]">
              Who we are
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#0B7A43] mt-2">
              Nurturing confident learners in Jakariyapur, Patna
            </h2>
            <p className="mt-4 text-base text-[#3A453E] leading-relaxed">
              Green Garden Global School (A Unit of Kids Garden School) serves families across Jakariyapur, Pahari, Rohani Nagar, Ashok Chak, and Nandlal Chhapra with quality school education from Play Group through Class X.
            </p>
            <p className="mt-3 text-base text-[#3A453E] leading-relaxed">
              We believe children thrive best when academic rigor goes hand in hand with emotional encouragement, personal values, and joyful discovery.
            </p>
          </Reveal>
          <Reveal direction="right" delay={100}>
            <div className="group rounded-3xl overflow-hidden shadow-lg border border-[#0FA958]/15 aspect-[4/3]">
              <img
                src="/images/hero-campus.webp"
                alt="Green Garden Global School Campus"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>

        {/* Vision & Mission Dual Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Reveal delay={50}>
            <div className="h-full rounded-3xl bg-[#0B7A43] text-white p-8 shadow-md hover:-translate-y-1 transition-all duration-300">
              <span className="inline-block rounded-full bg-[#FFD84D] text-[#3A2A0A] text-xs font-bold px-3 py-1">
                Our Vision
              </span>
              <h3 className="font-serif text-2xl font-bold mt-3">
                Curiosity, character &amp; readiness for life
              </h3>
              <p className="mt-3 text-sm sm:text-base text-white/85 leading-relaxed">
                To build an approachable neighborhood school where every child from Play Group to Class X feels valued, learns with clarity, and grows into a confident, respectful young citizen.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="h-full rounded-3xl bg-[#F5F1E8] border border-[#0FA958]/20 p-8 shadow-sm hover:-translate-y-1 transition-all duration-300">
              <span className="inline-block rounded-full bg-[#0B7A43] text-white text-xs font-bold px-3 py-1">
                Our Mission
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#0B7A43] mt-3">
                Structured CBSE learning with joyful expression
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#3A453E] leading-relaxed">
                Combine Play &amp; Learn early childhood care at Kids Garden School with strong CBSE classroom instruction, smart visuals, sports, cultural participation, and Garden Dance Academy.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Reveal>
            <div className="h-full rounded-3xl bg-white border border-[#0FA958]/15 p-8 shadow-sm hover:shadow-md transition-shadow">
              <p className="text-xs font-bold uppercase tracking-wider text-[#C97F0F]">
                Our approach
              </p>
              <h3 className="font-serif text-2xl font-bold text-[#0B7A43] mt-2">
                Concept clarity &amp; steady personal growth
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#3A453E] leading-relaxed">
                Starting from Play &amp; Learn foundations in Kids Garden School to focused CBSE board preparation in Classes IX and X, our faculty mentors each student at an age-appropriate pace while staying closely connected with parents.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/cbse-curriculum-patna"
                  className="group inline-flex items-center gap-1.5 rounded-full bg-[#0B7A43] text-white text-sm font-semibold px-5 py-2.5 hover:bg-[#0B3B2A] hover:-translate-y-0.5 transition-all"
                >
                  <span>Explore Academics</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/play-school-jakariyapur-patna"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#0B7A43] text-[#0B7A43] text-sm font-semibold px-5 py-2.5 hover:bg-[#0B7A43]/5 transition"
                >
                  <span>Kids Garden School</span>
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="h-full rounded-3xl bg-white border border-[#0FA958]/15 p-8 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-[#C97F0F]">
                What you will find here
              </p>
              <h3 className="font-serif text-2xl font-bold text-[#0B7A43] mt-2">
                Highlights of our campus
              </h3>
              <ul className="mt-5 space-y-3.5">
                {FINDINGS.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#1C231F]">
                    <CheckCircle2 className="w-5 h-5 text-[#0B7A43] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <BottomCtaCard />
    </div>
  );
}

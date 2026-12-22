import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { BookOpen, CheckCircle2, ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import BottomCtaCard from '../components/BottomCtaCard';
import Reveal from '../components/Reveal';
import { CLASSES_DATA } from '../data/schoolData';

const STAGES = [
  {
    id: 'early',
    label: 'Early Years (Play Group – UKG)',
    title: 'Play & Learn Foundation',
    desc: 'Phonics, storytelling, rhymes, motor-skill games, and joyful classroom socialization under Kids Garden School.',
    subjects: ['English Phonics & Rhymes', 'Hindi Varnamala', 'Early Number Sense', 'Art, Craft & Sensory Play'],
    link: '/play-school-jakariyapur-patna',
    linkLabel: 'Visit Kids Garden School',
  },
  {
    id: 'primary',
    label: 'Primary Wing (Class I–V)',
    title: 'Strong Core Fundamentals',
    desc: 'Fluency in reading, writing, numeracy, and environmental curiosity paired with smart classroom visual learning.',
    subjects: ['English & Hindi', 'Mathematics', 'Environmental Studies / Science', 'General Knowledge & Computer'],
    link: '/primary-school-jakariyapur-patna',
    linkLabel: 'Explore Primary Wing',
  },
  {
    id: 'middle',
    label: 'Middle Wing (Class VI–VIII)',
    title: 'Conceptual Depth & Reasoning',
    desc: 'Structured CBSE subject specialization, scientific inquiry, project work, and regular concept assessments.',
    subjects: ['Mathematics', 'Science', 'Social Science', 'English, Hindi & Computer'],
    link: '/middle-school-jakariyapur-patna',
    linkLabel: 'Explore Middle Wing',
  },
  {
    id: 'secondary',
    label: 'Secondary Wing (Class IX–X)',
    title: 'Focused Board Readiness',
    desc: 'Comprehensive CBSE syllabus completion, periodic revision tests, doubt clearing, and personal mentoring.',
    subjects: ['Mathematics', 'Science (Physics, Chem, Bio)', 'Social Science', 'English & Hindi / IT'],
    link: '/secondary-school-jakariyapur-patna',
    linkLabel: 'Explore Secondary Wing',
  },
];

export default function AcademicsPage() {
  const [selectedStage, setSelectedStage] = useState('early');
  const activeStage = STAGES.find((s) => s.id === selectedStage) || STAGES[0];

  return (
    <div>
      <Helmet>
        <title>CBSE Curriculum in Jakariyapur, Patna | Green Garden Global School</title>
        <meta name="description" content="Explore structured CBSE curriculum from Play Group to Class X at Green Garden Global School in Patna." />
      </Helmet>
      <PageHero
        icon={BookOpen}
        eyebrow="Academics"
        title="CBSE Curriculum in Patna"
        subtitle="A structured, stage-by-stage educational journey from Play Group to Class X."
        breadcrumbs={[{ label: 'Academics' }]}
        theme="forest"
      />

      <section className="max-w-7xl mx-auto px-4 py-14 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <Reveal direction="left">
            <p className="text-xs font-bold uppercase tracking-wider text-[#C97F0F]">
              Curriculum Overview
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#0B7A43] mt-2">
              CBSE Curriculum, stage by stage
            </h2>
            <p className="mt-4 text-base text-[#3A453E] leading-relaxed">
              Our academic framework follows the Central Board of Secondary Education (CBSE) structure, ensuring students build strong language comprehension, mathematical confidence, scientific curiosity, and civic values at every level.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-[#1C231F]">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0B7A43]" />
                <span>Smart classroom audio-visual learning aids</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0B7A43]" />
                <span>Regular assessments and parent progress interaction</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0B7A43]" />
                <span>Continuous campus path without changing schools up to Class X</span>
              </li>
            </ul>
          </Reveal>
          <Reveal direction="right" delay={100}>
            <div className="group rounded-3xl overflow-hidden shadow-lg border border-[#0FA958]/15 aspect-[4/3]">
              <img
                src="/images/academics-classroom.webp"
                alt="CBSE Classroom Learning"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>

        {/* Interactive Academic Wing Explorer */}
        <Reveal>
          <div className="rounded-3xl bg-white border border-[#0FA958]/20 p-6 sm:p-8 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-[#C97F0F]">
              Interactive Wing Explorer
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B7A43] mt-1">
              Our approach to learning by stage
            </h2>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {STAGES.map((stage) => {
                const isActive = stage.id === selectedStage;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setSelectedStage(stage.id)}
                    className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 ${
                      isActive
                        ? 'bg-[#0B7A43] text-white shadow-md'
                        : 'bg-[#FFFCF4] border border-[#0FA958]/25 text-[#3A453E] hover:border-[#0B7A43] hover:text-[#0B7A43]'
                    }`}
                  >
                    {stage.label}
                  </button>
                );
              })}
            </div>

            <div
              key={activeStage.id}
              className="animate-fade-in mt-6 rounded-2xl bg-[#F5F1E8] p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-6 items-center"
            >
              <div>
                <h3 className="font-serif text-2xl font-bold text-[#0B7A43]">
                  {activeStage.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-[#3A453E] leading-relaxed">
                  {activeStage.desc}
                </p>
                <Link
                  to={activeStage.link}
                  className="group mt-5 inline-flex items-center gap-2 rounded-full bg-[#F5A623] hover:bg-[#C97F0F] text-white font-semibold text-sm px-5 py-2.5 transition-all"
                >
                  <span>{activeStage.linkLabel}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
              <div className="bg-white rounded-2xl p-5 border border-[#0FA958]/15">
                <p className="text-xs font-bold uppercase tracking-wider text-[#C97F0F] mb-3">
                  Key Focus Areas
                </p>
                <ul className="space-y-2">
                  {activeStage.subjects.map((sub) => (
                    <li key={sub} className="flex items-center gap-2 text-sm text-[#1C231F] font-medium">
                      <CheckCircle2 className="w-4 h-4 text-[#0FA958] shrink-0" />
                      <span>{sub}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>

        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#C97F0F]">
            Our classes
          </p>
          <h2 className="font-serif text-3xl font-bold text-[#0B7A43] mt-2">
            Explore every class page
          </h2>
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CLASSES_DATA.map((cls, idx) => (
              <Reveal key={cls.id} delay={idx * 50}>
                <Link
                  to={cls.slug}
                  className="group block h-full rounded-2xl bg-[#F5F1E8] hover:bg-white border border-[#0FA958]/15 hover:border-[#0B7A43]/40 p-5 shadow-sm hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300"
                >
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#C97F0F]">
                    {cls.ageRange}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-[#0B7A43] mt-1">
                    {cls.name}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#3A453E]">
                    {cls.tagline}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0B7A43] group-hover:text-[#C97F0F] transition-colors">
                    <span>View Class Details</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <BottomCtaCard />
    </div>
  );
}

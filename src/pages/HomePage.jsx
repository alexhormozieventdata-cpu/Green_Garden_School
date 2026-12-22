import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  BookOpen,
  Smile,
  Music,
  MapPin,
  ArrowRight,
  Building2,
  BookMarked,
  Sparkles,
  Trophy,
  MessageCircle,
  HeartHandshake,
  CalendarDays,
  ChevronDown,
  Phone,
  Navigation,
} from 'lucide-react';
import HeroSlider from '../components/HeroSlider';
import LightboxModal from '../components/LightboxModal';
import Reveal from '../components/Reveal';
import {
  ACTIVITIES_DATA,
  CLASSES_DATA,
  FACILITIES_DATA,
  FAQS_DATA,
  FEATURE_STRIP,
  GALLERY_ITEMS,
  SCHOOL_INFO,
  WHY_CHOOSE_CARDS,
} from '../data/schoolData';
import { BLOG_POSTS } from '../data/blogData';
import { useEnquiry } from '../context/EnquiryContext';

const ICON_MAP = {
  GraduationCap,
  BookOpen,
  Smile,
  Music,
  MapPin,
  Building2,
  BookMarked,
  Sparkles,
  Trophy,
  MessageCircle,
  HeartHandshake,
};

export default function HomePage() {
  const { openEnquiryModal } = useEnquiry();
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const previewGallery = GALLERY_ITEMS.slice(0, 4);
  const previewBlog = BLOG_POSTS.slice(0, 3);
  const previewFaqs = FAQS_DATA.slice(0, 5);

  return (
    <div>
      <Helmet>
        <title>Green Garden Global School | Best CBSE School in Jakariyapur, Patna</title>
        <meta name="description" content="Green Garden Global School offers Play Group to Class X admission with CBSE curriculum in Jakariyapur, Patna, Bihar." />
      </Helmet>
      {/* 1. Hero Slider */}
      <HeroSlider />

      {/* 2. 5-Item Feature Strip */}
      <section className="bg-white border-b border-[#0FA958]/10 py-6 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {FEATURE_STRIP.map((item, idx) => {
            const Icon = ICON_MAP[item.iconName] || GraduationCap;
            return (
              <Reveal key={item.title} delay={idx * 60}>
                <div className="group h-full flex items-center gap-3.5 rounded-2xl border border-[#0FA958]/15 hover:border-[#0FA958]/45 bg-[#FFFCF4] hover:bg-white px-4 py-3.5 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                  <div
                    className={`w-11 h-11 rounded-xl ${item.colorBg} ${item.colorText} flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#1C231F] leading-snug group-hover:text-[#0B7A43] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#5B6B62] mt-0.5">{item.subtitle}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 3. About the School */}
      <section className="py-16 px-4 bg-[#FFFCF4]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <Reveal direction="left">
            <p className="text-xs font-bold uppercase tracking-wider text-[#C97F0F]">
              About the school
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B7A43] mt-2 leading-tight">
              Welcome to Green Garden Global School
            </h2>
            <p className="mt-4 text-base text-[#3A453E] leading-relaxed">
              Located at Hanuman Chowk, Jakariyapur, Patna, Green Garden Global School offers a warm, structured learning pathway from Play Group to Class X under the{' '}
              <Link
                to="/cbse-curriculum-patna"
                className="font-semibold text-[#0B7A43] underline decoration-[#F5A623] underline-offset-4 hover:text-[#0B3B2A] transition-colors"
              >
                CBSE curriculum
              </Link>
              .
            </p>
            <p className="mt-3 text-base text-[#3A453E] leading-relaxed">
              Together with our early years unit, Kids Garden School, we focus on clear conceptual understanding, disciplined daily habits, and joyful co-curricular growth in a supportive neighbourhood campus.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/about-green-garden-global-school"
                className="group inline-flex items-center gap-2 rounded-full bg-[#0B7A43] hover:bg-[#0B3B2A] text-white font-semibold text-sm px-6 py-3 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>Read more about us</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/cbse-curriculum-patna"
                className="inline-flex items-center gap-2 rounded-full border border-[#0B7A43]/30 hover:border-[#0B7A43] hover:bg-[#0B7A43]/5 text-[#0B7A43] font-semibold text-sm px-5 py-3 hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>CBSE Curriculum</span>
              </Link>
            </div>
          </Reveal>

          <Reveal direction="right" delay={100}>
            <div className="group rounded-3xl overflow-hidden shadow-xl border border-[#0FA958]/15 aspect-[4/3] bg-[#0B3B2A]">
              <img
                src="/images/hero-campus.webp"
                alt="Green Garden Global School Jakariyapur Campus"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Our Educational Journey (Class Cards) */}
      <section className="py-16 px-4 bg-[#F5F1E8]">
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-wider text-[#C97F0F]">
              Our Educational Journey
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B7A43] mt-2">
              A clear path from Play Group to Class X
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#3A453E]">
              Explore each stage of learning designed to match your child&apos;s age, curiosity, and academic readiness.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CLASSES_DATA.map((cls, idx) => (
              <Reveal key={cls.id} delay={idx * 60}>
                <Link
                  to={cls.slug}
                  className="group h-full rounded-2xl bg-white border border-[#0FA958]/15 hover:border-[#0B7A43]/40 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-emerald-50">
                    <img
                      src={cls.image}
                      alt={cls.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#C97F0F]">
                      {cls.ageRange}
                    </span>
                    <h3 className="font-serif text-xl font-bold text-[#0B7A43] mt-1 group-hover:text-[#0B3B2A] transition-colors">
                      {cls.name}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#3A453E] flex-1 leading-relaxed">
                      {cls.tagline}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#0B7A43] group-hover:text-[#C97F0F] transition-colors">
                      <span>Explore {cls.shortName}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform duration-200" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Kids Garden School Feature */}
      <section className="py-16 px-4 bg-[#E5F6F9]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <Reveal direction="left">
            <div className="group rounded-3xl overflow-hidden shadow-lg border border-cyan-200 aspect-[4/3] bg-white">
              <img
                src="/images/kids-garden.webp"
                alt="Kids Garden School Play and Learn"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </Reveal>

          <Reveal direction="right" delay={100}>
            <p className="text-xs font-bold uppercase tracking-wider text-[#0E7C93]">
              Play, Learn, Explore and Grow.
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B7A43] mt-2 leading-tight">
              A Happy Beginning at Kids Garden School
            </h2>
            <p className="mt-4 text-base text-[#3A453E] leading-relaxed">
              Our dedicated Play &amp; Learn early years wing welcomes toddlers and preschoolers into Play Group, Nursery, LKG, and UKG with colorful classrooms, caring mentors, and playful hands-on discovery.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                to="/play-school-jakariyapur-patna"
                className="group inline-flex items-center gap-2 rounded-full bg-[#0B7A43] hover:bg-[#0B3B2A] text-white font-semibold text-sm px-6 py-3 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>Explore Kids Garden</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <button
                type="button"
                onClick={() => openEnquiryModal('Play Group')}
                className="rounded-full bg-[#F5A623] hover:bg-[#C97F0F] text-white font-semibold text-sm px-6 py-3 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
              >
                Enquire now
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. Why Choose Our School */}
      <section className="py-16 px-4 bg-[#0B7A43] text-white">
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-wider text-[#FFD84D]">
              Why Choose Our School?
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold mt-2">
              What parents can count on
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_CHOOSE_CARDS.map((card, idx) => {
              const Icon = ICON_MAP[card.iconName] || Sparkles;
              return (
                <Reveal key={card.title} delay={idx * 70}>
                  <div className="group h-full rounded-2xl bg-[#0B3B2A]/60 hover:bg-[#0B3B2A]/90 border border-white/15 hover:border-[#FFD84D]/50 p-6 backdrop-blur-sm hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300">
                    <div className="w-11 h-11 rounded-xl bg-[#F5A623]/20 text-[#FFD84D] flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#F5A623] group-hover:text-white">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-white">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm text-white/80 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Academics */}
      <section className="py-16 px-4 bg-[#FFFCF4]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <Reveal direction="left">
            <p className="text-xs font-bold uppercase tracking-wider text-[#C97F0F]">
              Academics
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B7A43] mt-2 leading-tight">
              A structured academic approach
            </h2>
            <p className="mt-4 text-base text-[#3A453E] leading-relaxed">
              Following the CBSE curriculum, our teaching pairs strong language and mathematical foundations with interactive smart classrooms, regular revision, and thoughtful student guidance up to Class X.
            </p>
            <div className="mt-7">
              <Link
                to="/cbse-curriculum-patna"
                className="group inline-flex items-center gap-2 rounded-full bg-[#0B7A43] hover:bg-[#0B3B2A] text-white font-semibold text-sm px-6 py-3 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>CBSE Curriculum in Patna</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <Reveal direction="right" delay={100}>
            <div className="group rounded-3xl overflow-hidden shadow-xl border border-[#0FA958]/15 aspect-[4/3] bg-white">
              <img
                src="/images/academics-classroom.webp"
                alt="CBSE Smart Classroom Academics"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. School Facilities */}
      <section className="py-16 px-4 bg-[#F5F1E8]">
        <div className="max-w-7xl mx-auto">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#C97F0F]">
                School Facilities
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B7A43] mt-2">
                Facilities at our Jakariyapur campus
              </h2>
            </div>
            <Link
              to="/school-facilities-jakariyapur"
              className="group inline-flex items-center gap-1.5 text-sm font-bold text-[#0B7A43] hover:text-[#0B3B2A] transition-colors"
            >
              <span>All Facilities</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FACILITIES_DATA.map((fac, idx) => (
              <Reveal key={fac.id} delay={idx * 70}>
                <div className="group h-full rounded-2xl bg-white border border-[#0FA958]/15 hover:border-[#0B7A43]/35 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col">
                  <div className="aspect-[16/10] overflow-hidden bg-emerald-50">
                    <img
                      src={fac.image}
                      alt={fac.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <h3 className="font-serif text-xl font-bold text-[#0B7A43]">
                      {fac.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#3A453E] flex-1 leading-relaxed">
                      {fac.shortDesc}
                    </p>
                    <Link
                      to="/school-facilities-jakariyapur"
                      className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0B7A43] group-hover:text-[#C97F0F] transition-colors"
                    >
                      <span>Details</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. School Activities */}
      <section className="py-16 px-4 bg-[#FFFCF4]">
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-wider text-[#C97F0F]">
              School Activities
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B7A43] mt-2">
              Learning beyond the classroom
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ACTIVITIES_DATA.map((act, idx) => (
              <Reveal key={act.id} delay={idx * 70}>
                <Link
                  to={act.path}
                  className="group block relative rounded-2xl overflow-hidden aspect-[4/5] shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 bg-[#0B3B2A]"
                >
                  <img
                    src={act.image}
                    alt={act.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B3B2A] via-[#0B3B2A]/40 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white transition-transform duration-300 group-hover:-translate-y-1">
                    <h3 className="font-serif text-xl font-bold">{act.title}</h3>
                    <p className="mt-1.5 text-xs text-white/85 leading-relaxed">
                      {act.summary}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#FFD84D]">
                      <span>Explore</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Garden Dance Academy Feature */}
      <section className="py-16 px-4 bg-[#FCE9F1]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <Reveal direction="left">
            <p className="text-xs font-bold uppercase tracking-wider text-pink-700">
              Garden Dance Academy
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B7A43] mt-2 leading-tight">
              Dance at Green Garden
            </h2>
            <p className="mt-4 text-base text-[#3A453E] leading-relaxed">
              Garden Dance Academy nurtures rhythm, posture, teamwork, and joyful stage expression through classical, folk, contemporary, and fitness-oriented dance sessions.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                to="/garden-dance-academy-patna"
                className="group inline-flex items-center gap-2 rounded-full bg-[#0B7A43] hover:bg-[#0B3B2A] text-white font-semibold text-sm px-6 py-3 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>Garden Dance Academy</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <button
                type="button"
                onClick={() => openEnquiryModal()}
                className="rounded-full bg-[#F5A623] hover:bg-[#C97F0F] text-white font-semibold text-sm px-6 py-3 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
              >
                Enquire now
              </button>
            </div>
          </Reveal>

          <Reveal direction="right" delay={100}>
            <div className="group rounded-3xl overflow-hidden shadow-lg border border-pink-200 aspect-[4/3] bg-white">
              <img
                src="/images/dance-academy.webp"
                alt="Garden Dance Academy Students"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 11. Upcoming Events */}
      <section className="py-16 px-4 bg-[#FFFCF4]">
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-wider text-[#C97F0F]">
              Upcoming Events
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B7A43] mt-2">
              What&apos;s happening at school
            </h2>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-8 max-w-3xl mx-auto rounded-3xl border-2 border-dashed border-[#0FA958]/30 hover:border-[#0B7A43]/60 bg-white p-8 sm:p-10 text-center transition-colors duration-300">
              <div className="mx-auto w-12 h-12 rounded-2xl bg-emerald-50 text-[#0B7A43] flex items-center justify-center mb-4 animate-float-slow">
                <CalendarDays className="w-6 h-6" />
              </div>
              <p className="text-sm sm:text-base text-[#3A453E]">
                No upcoming events are listed right now. Check our{' '}
                <Link
                  to="/school-events-patna"
                  className="font-semibold text-[#0B7A43] underline decoration-[#F5A623] underline-offset-4 hover:text-[#0B3B2A] transition-colors"
                >
                  School Events in Patna
                </Link>{' '}
                page for updates.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 12. Gallery Preview */}
      <section className="py-16 px-4 bg-[#F5F1E8]">
        <div className="max-w-7xl mx-auto">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#C97F0F]">
                Gallery
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B7A43] mt-2">
                A look at school life
              </h2>
            </div>
            <Link
              to="/school-gallery-jakariyapur"
              className="group inline-flex items-center gap-2 rounded-full bg-[#0B7A43] hover:bg-[#0B3B2A] text-white font-semibold text-sm px-5 py-2.5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 self-start sm:self-auto"
            >
              <span>View All Gallery</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {previewGallery.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 70}>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group w-full text-left rounded-2xl overflow-hidden bg-white border border-[#0FA958]/15 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300"
                >
                  <div className="aspect-[4/5] overflow-hidden bg-emerald-50 relative">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-4 text-white transition-transform duration-300 group-hover:-translate-y-0.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#FFD84D]">
                        {item.category}
                      </span>
                      <p className="font-serif text-base font-bold mt-0.5">{item.title}</p>
                    </div>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 13. From the Blog */}
      <section className="py-16 px-4 bg-[#FFFCF4]">
        <div className="max-w-7xl mx-auto">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#C97F0F]">
                From the Blog
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B7A43] mt-2">
                Helpful reading for parents
              </h2>
            </div>
            <Link
              to="/blog"
              className="group inline-flex items-center gap-2 rounded-full border border-[#0B7A43] text-[#0B7A43] hover:bg-[#0B7A43] hover:text-white font-semibold text-sm px-5 py-2.5 hover:-translate-y-0.5 transition-all duration-200 self-start sm:self-auto"
            >
              <span>All articles</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <div className="mt-9 grid grid-cols-1 md:grid-cols-3 gap-6">
            {previewBlog.map((post, idx) => (
              <Reveal key={post.slug} delay={idx * 80}>
                <article className="group h-full rounded-2xl bg-white border border-[#0FA958]/15 hover:border-[#0B7A43]/35 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col">
                  <div className="aspect-[16/10] overflow-hidden bg-emerald-50">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center justify-between text-xs text-[#5B6B62]">
                      <span className="font-bold text-[#C97F0F] uppercase tracking-wider">
                        {post.category}
                      </span>
                      <span>{post.date}</span>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-[#0B7A43] mt-2 leading-snug">
                      <Link to={`/blog/${post.slug}`} className="hover:underline">
                        {post.title}
                      </Link>
                    </h3>
                    <p className="mt-2.5 text-sm text-[#3A453E] flex-1 leading-relaxed">
                      {post.excerpt}
                    </p>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#0B7A43] group-hover:text-[#C97F0F] transition-colors"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 14. FAQs Accordion */}
      <section className="py-16 px-4 bg-[#F5F1E8]">
        <div className="max-w-4xl mx-auto">
          <Reveal className="text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-[#C97F0F]">
              FAQs
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B7A43] mt-2">
              Questions parents ask
            </h2>
          </Reveal>

          <div className="mt-9 space-y-3">
            {previewFaqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <Reveal key={faq.question} delay={idx * 45}>
                  <div className="rounded-2xl bg-white border border-[#0FA958]/15 hover:border-[#0B7A43]/40 overflow-hidden shadow-sm transition-colors duration-200">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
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
                      <div className="animate-fade-in px-6 pb-5 text-sm text-[#3A453E] leading-relaxed border-t border-stone-100 pt-3">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="mt-8 text-center">
            <Link
              to="/school-admission-faq-patna"
              className="group inline-flex items-center gap-2 rounded-full bg-[#0B7A43] hover:bg-[#0B3B2A] text-white font-semibold text-sm px-6 py-3 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
            >
              <span>View All FAQs</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 15. Admissions CTA Banner */}
      <section className="cta-gradient-banner text-white py-16 px-4 text-center">
        <Reveal className="max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold leading-tight">
            Give Your Child a Brighter Tomorrow!
          </h2>
          <p className="mt-3 text-base sm:text-lg text-white/90">
            Admissions Open from Play Group to Class X. Connect with our team at Hanuman Chowk, Jakariyapur, Patna.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={() => openEnquiryModal()}
              className="rounded-full bg-[#F5A623] hover:bg-[#C97F0F] text-white font-semibold text-sm sm:text-base px-7 py-3.5 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
            >
              Enquire for Admission
            </button>
            <Link
              to="/contact-green-garden-global-school"
              className="rounded-full bg-white hover:bg-[#FFFCF4] text-[#0B7A43] font-semibold text-sm sm:text-base px-7 py-3.5 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
            >
              Talk to Us
            </Link>
          </div>
        </Reveal>
      </section>

      {/* 16. Find Us / Location & Embedded Map */}
      <section className="py-16 px-4 bg-[#FFFCF4]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <Reveal direction="left">
            <p className="text-xs font-bold uppercase tracking-wider text-[#C97F0F]">
              Find Us
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B7A43] mt-2">
              Visit Green Garden Global School
            </h2>
            <div className="mt-5 space-y-3 text-sm sm:text-base text-[#3A453E]">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-[#0B7A43] shrink-0 mt-0.5" />
                <span>{SCHOOL_INFO.addressFull}</span>
              </p>
              <div className="flex flex-wrap items-center gap-5">
                <a
                  href={SCHOOL_INFO.telPrimary}
                  className="inline-flex items-center gap-2 font-bold text-[#0B7A43] hover:underline"
                >
                  <Phone className="w-4 h-4 text-[#0FA958]" />
                  <span>{SCHOOL_INFO.phonePrimary}</span>
                </a>
                <a
                  href={SCHOOL_INFO.telSecondary}
                  className="inline-flex items-center gap-2 font-bold text-[#0B7A43] hover:underline"
                >
                  <Phone className="w-4 h-4 text-[#0FA958]" />
                  <span>{SCHOOL_INFO.phoneSecondary}</span>
                </a>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={SCHOOL_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#0B7A43] hover:bg-[#0B3B2A] text-white font-semibold text-sm px-5 py-2.5 shadow-sm hover:-translate-y-0.5 transition-all duration-200"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions</span>
              </a>
              <a
                href={SCHOOL_INFO.whatsappDefaultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1ebe57] text-white font-semibold text-sm px-5 py-2.5 shadow-sm hover:-translate-y-0.5 transition-all duration-200"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
              <Link
                to="/contact-green-garden-global-school"
                className="inline-flex items-center gap-2 rounded-full border border-[#0B7A43] text-[#0B7A43] hover:bg-[#0B7A43]/5 font-semibold text-sm px-5 py-2.5 hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>Contact Us</span>
              </Link>
            </div>
          </Reveal>

          <Reveal direction="right" delay={100}>
            <div className="rounded-3xl overflow-hidden shadow-lg border border-[#0FA958]/20 h-[340px] bg-stone-200">
              <iframe
                title="Green Garden Global School Map"
                src={SCHOOL_INFO.mapsEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Lightbox for Gallery Preview */}
      <LightboxModal
        items={previewGallery}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </div>
  );
}

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { HERO_SLIDES } from '../data/schoolData';
import { useEnquiry } from '../context/EnquiryContext';

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const { openEnquiryModal } = useEnquiry();

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused]);

  const current = HERO_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      aria-label="Featured highlights"
      className="relative h-[520px] sm:h-[600px] bg-[#0B3B2A] overflow-hidden select-none"
    >
      {HERO_SLIDES.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ${
            idx === activeIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            width="1600"
            height="900"
            loading={idx === activeIndex ? 'eager' : 'lazy'}
            fetchPriority={idx === activeIndex ? 'high' : 'low'}
            decoding="async"
            className={`w-full h-full object-cover object-center ${
              idx === activeIndex ? 'animate-ken-burns' : ''
            }`}
          />
          <div className="absolute inset-0 hero-gradient-overlay" />
        </div>
      ))}

      {/* Slide Content */}
      <div className="relative z-10 max-w-7xl mx-auto h-full px-4 sm:px-10 lg:px-20 flex items-center">
        <div key={current.id} className="max-w-2xl text-white animate-fade-up">
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-bold leading-[1.12] tracking-tight">
            {current.title}
          </h2>
          <p className="mt-4 text-lg sm:text-2xl font-semibold text-white/95">
            {current.subtitle}
          </p>
          <p className="mt-2.5 text-sm sm:text-base text-white/85 max-w-xl leading-relaxed">
            {current.description}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            {current.primaryCta.action === 'enquiry' ? (
              <button
                type="button"
                onClick={() => openEnquiryModal()}
                className="rounded-full bg-[#F5A623] hover:bg-[#C97F0F] text-white font-semibold text-sm sm:text-base px-6 py-3 shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              >
                {current.primaryCta.label}
              </button>
            ) : (
              <Link
                to={current.primaryCta.to}
                className="rounded-full bg-[#F5A623] hover:bg-[#C97F0F] text-white font-semibold text-sm sm:text-base px-6 py-3 shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              >
                {current.primaryCta.label}
              </Link>
            )}

            {current.secondaryCta.action === 'enquiry' ? (
              <button
                type="button"
                onClick={() => openEnquiryModal()}
                className="rounded-full bg-white hover:bg-[#FFFCF4] text-[#0B7A43] font-semibold text-sm sm:text-base px-6 py-3 shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              >
                {current.secondaryCta.label}
              </button>
            ) : (
              <Link
                to={current.secondaryCta.to}
                className="rounded-full bg-white hover:bg-[#FFFCF4] text-[#0B7A43] font-semibold text-sm sm:text-base px-6 py-3 shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              >
                {current.secondaryCta.label}
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Left / Right Arrow Buttons */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Previous slide"
        className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/20 hover:bg-[#F5A623] hover:scale-110 backdrop-blur-sm text-white flex items-center justify-center transition-all duration-200"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={handleNext}
        aria-label="Next slide"
        className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/20 hover:bg-[#F5A623] hover:scale-110 backdrop-blur-sm text-white flex items-center justify-center transition-all duration-200"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Bottom Controls: Pause & Dots */}
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
        className="absolute left-4 sm:left-6 bottom-5 z-20 w-9 h-9 rounded-full bg-white/20 hover:bg-white/35 backdrop-blur-sm text-white flex items-center justify-center transition"
      >
        {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
      </button>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {HERO_SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-2.5 rounded-full transition-all ${
              idx === activeIndex
                ? 'w-7 bg-[#F5A623]'
                : 'w-2.5 bg-white/60 hover:bg-white'
            }`}
          />
        ))}
      </div>
    </section>
  );
}

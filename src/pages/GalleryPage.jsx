import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Images, ZoomIn } from 'lucide-react';
import PageHero from '../components/PageHero';
import BottomCtaCard from '../components/BottomCtaCard';
import LightboxModal from '../components/LightboxModal';
import Reveal from '../components/Reveal';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/schoolData';

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const getCount = (cat) =>
    cat === 'All'
      ? GALLERY_ITEMS.length
      : GALLERY_ITEMS.filter((i) => i.category === cat).length;

  return (
    <div>
      <Helmet>
        <title>School Gallery in Jakariyapur, Patna | Green Garden Global School</title>
        <meta name="description" content="View campus, classroom, activity and student gallery photos from Green Garden Global School, Patna." />
      </Helmet>
      <PageHero
        icon={Images}
        eyebrow="Campus Life"
        title="School Gallery"
        subtitle="Moments from classrooms, events, celebrations, Kids Garden School, and Garden Dance Academy."
        breadcrumbs={[{ label: 'Gallery' }]}
        theme="pink"
      />

      <section className="max-w-7xl mx-auto px-4 py-14">
        {/* Category Filter Tabs with counts */}
        <div className="flex flex-wrap items-center gap-2.5 mb-8">
          {GALLERY_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIndex(null);
                }}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  active
                    ? 'bg-[#0B7A43] text-white shadow-md scale-[1.02]'
                    : 'bg-white border border-[#0FA958]/20 text-[#3A453E] hover:border-[#0B7A43] hover:text-[#0B7A43]'
                }`}
              >
                {category} <span className="opacity-75">({getCount(category)})</span>
              </button>
            );
          })}
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredItems.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 40}>
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group w-full text-left rounded-2xl overflow-hidden bg-white border border-[#0FA958]/15 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300"
              >
                <div className="aspect-[4/5] overflow-hidden relative bg-emerald-50">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-200">
                    <ZoomIn className="w-4 h-4" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-4 text-white">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#FFD84D]">
                      {item.category}
                    </span>
                    <h2 className="font-serif text-base font-bold mt-0.5 leading-snug">
                      {item.title}
                    </h2>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      <LightboxModal
        items={filteredItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />

      <BottomCtaCard />
    </div>
  );
}

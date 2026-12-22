import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import BottomCtaCard from '../components/BottomCtaCard';
import { FACILITIES_DATA } from '../data/schoolData';

export default function FacilitiesPage() {
  return (
    <div>
      <Helmet>
        <title>School Facilities in Jakariyapur, Patna | Green Garden Global School</title>
        <meta name="description" content="Explore classrooms, library, sports and student facilities at Green Garden Global School in Jakariyapur, Patna." />
      </Helmet>
      <PageHero
        icon={ShieldCheck}
        eyebrow="Campus Infrastructure"
        title="School Facilities in Jakariyapur"
        subtitle="Thoughtful infrastructure supporting safe, engaging, and convenient everyday schooling."
        breadcrumbs={[{ label: 'Facilities' }]}
      />

      <section className="max-w-7xl mx-auto px-4 py-14 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {FACILITIES_DATA.map((fac) => (
            <article
              key={fac.id}
              className="group rounded-3xl bg-white border border-[#0FA958]/15 hover:border-[#0B7A43]/35 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
            >
              <div className="aspect-[16/9] overflow-hidden bg-emerald-50">
                <img
                  src={fac.image}
                  alt={fac.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-7 flex-1 flex flex-col">
                <h2 className="font-serif text-2xl font-bold text-[#0B7A43]">
                  {fac.title}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#3A453E] leading-relaxed">
                  {fac.details}
                </p>
                <ul className="mt-5 space-y-2">
                  {fac.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm font-medium text-[#1C231F]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#0B7A43] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="rounded-2xl bg-[#F5F1E8] border border-[#0FA958]/15 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#C97F0F]">
              Explore more
            </p>
            <h3 className="font-serif text-xl font-bold text-[#0B7A43] mt-1">
              See our campus in person or browse our gallery
            </h3>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/contact-green-garden-global-school"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0B7A43] text-white text-sm font-semibold px-5 py-2.5 hover:bg-[#0B3B2A] transition"
            >
              <span>Visit us — contact</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/school-gallery-jakariyapur"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#0B7A43] text-[#0B7A43] text-sm font-semibold px-5 py-2.5 hover:bg-white transition"
            >
              <span>Gallery</span>
            </Link>
          </div>
        </div>
      </section>

      <BottomCtaCard />
    </div>
  );
}

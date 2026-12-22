import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const THEME_CLASSES = {
  green: 'bg-gradient-to-r from-[#0B7A43] via-[#0B7A43] to-[#0E7C93]',
  cyan: 'bg-gradient-to-r from-[#0E7C93] via-[#0B7A43] to-[#0FA958]',
  pink: 'bg-gradient-to-r from-[#831843] via-[#0B7A43] to-[#0E7C93]',
  forest: 'bg-gradient-to-r from-[#0B3B2A] via-[#0B7A43] to-[#0E7C93]',
  amber: 'bg-gradient-to-r from-[#92400E] via-[#0B7A43] to-[#0E7C93]',
};

export default function PageHero({
  icon: Icon,
  eyebrow,
  title,
  subtitle,
  breadcrumbs = [],
  theme = 'green',
}) {
  const gradientClass = THEME_CLASSES[theme] || THEME_CLASSES.green;

  return (
    <section className={`relative overflow-hidden ${gradientClass} text-white py-12 sm:py-16 px-4`}>
      {/* Subtle animated decorative accents */}
      <div className="pointer-events-none absolute -right-16 -top-16 w-64 h-64 rounded-full bg-white/10 blur-2xl animate-float-slow" />
      <div className="pointer-events-none absolute right-24 bottom-0 w-36 h-36 rounded-full bg-[#F5A623]/15 blur-xl" />

      <div className="relative z-10 max-w-7xl mx-auto animate-fade-up">
        {breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-white/80 mb-5"
          >
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={crumb.label}>
                <ChevronRight className="w-3.5 h-3.5 opacity-70" />
                {crumb.to && idx < breadcrumbs.length - 1 ? (
                  <Link to={crumb.to} className="hover:text-white transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#FFD84D] font-medium">{crumb.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        <div className="flex items-start gap-4 sm:gap-5">
          {Icon && (
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center shrink-0 shadow-md">
              <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-[#FFD84D]" />
            </div>
          )}
          <div>
            {eyebrow && (
              <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#FFD84D] mb-1.5">
                {eyebrow}
              </p>
            )}
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold leading-tight">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-3 text-base sm:text-lg text-white/90 max-w-3xl leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

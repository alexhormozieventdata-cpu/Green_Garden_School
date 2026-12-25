import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, ChevronRight, MessageCircle } from 'lucide-react';
import { CLASSES_DATA, SCHOOL_INFO } from '../data/schoolData';
import { useEnquiry } from '../context/EnquiryContext';

const QUICK_LINKS = [
  { label: 'About Us', path: '/about-green-garden-global-school' },
  { label: 'Academics', path: '/cbse-curriculum-patna' },
  { label: 'Admissions', path: '/school-admission-jakariyapur-patna' },
  { label: 'Facilities', path: '/school-facilities-jakariyapur' },
  { label: 'Activities', path: '/school-activities-patna' },
  { label: 'Gallery', path: '/school-gallery-jakariyapur' },
  { label: 'Events', path: '/school-events-patna' },
  { label: 'FAQs', path: '/school-admission-faq-patna' },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact Us', path: '/contact-green-garden-global-school' },
];

const LOCALITY_ROUTES = [
  { label: 'Jakariyapur', path: '/contact-green-garden-global-school' },
  { label: 'Pahari', path: '/school-near-pahari-patna' },
  { label: 'Rohani Nagar', path: '/school-near-rohani-nagar-patna' },
  { label: 'Ashok Chak', path: '/school-near-ashok-chak-patna' },
  { label: 'Nandlal Chhapra', path: '/school-near-nandlal-chhapra-patna' },
];

export default function Footer() {
  const { openEnquiryModal } = useEnquiry();

  return (
    <footer className="bg-[#0B3B2A] text-white">
      <div className="max-w-7xl mx-auto px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.15fr_1fr_1fr] gap-10">
          {/* Column 1: Brand & Contact */}
          <div className="space-y-4">
            <div className="inline-flex max-w-full items-center gap-3 rounded-xl bg-white px-4 py-2.5 shadow-sm">
              <Link
                to="/"
                className="shrink-0"
                aria-label="Go to Green Garden Global School home"
              >
                <img
                  src="/images/branding/logo-full.png"
                  alt="Green Garden Global School"
                  width="280"
                  height="64"
                  loading="lazy"
                  decoding="async"
                  className="h-12 sm:h-14 w-auto max-w-[120px] sm:max-w-[150px] object-contain"
                />
              </Link>
              <a
                href="http://localhost:5173/"
                className="text-[#0B3B2A] leading-tight min-w-0"
                aria-label="Green Garden Global School, a unit of Kids Garden School"
              >
                <span className="block whitespace-nowrap font-serif text-[11px] sm:text-[14px] lg:text-[16px] leading-tight tracking-tight font-extrabold text-[#0B7A43]">
                  GREEN GARDEN GLOBAL SCHOOL
                </span>
                <span className="inline-block mt-1 rounded-full bg-[#FFD84D] text-[#3A2A0A] text-[9px] sm:text-xs font-bold px-3 py-0.5">
                  (A Unit of Kids Garden School)
                </span>
                
                <span className="block text-[9px] mt-1 sm:text-xs">
                  Play Group to Xth (C.B.S.E. Curriculum)
                </span>
              </a>
            </div>
            <p className="text-sm text-white/80 leading-relaxed max-w-md">
              A caring, structured CBSE learning environment from Play Group to Class X, nurturing curious young minds at our Jakariyapur campus in Patna.
            </p>

            <div className="space-y-2.5 text-sm text-white/90">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F5A623] shrink-0 mt-1" />
                <span>{SCHOOL_INFO.addressFull}</span>
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={SCHOOL_INFO.telPrimary}
                  className="inline-flex items-center gap-1.5 hover:text-[#FFD84D] transition font-semibold"
                >
                  <Phone className="w-4 h-4 text-[#F5A623]" />
                  <span>{SCHOOL_INFO.phonePrimary}</span>
                </a>
              </div>
            </div>

            {/* 5 Locality Pills */}
            <div className="flex flex-wrap gap-2 pt-1">
              {LOCALITY_ROUTES.map((loc) => (
                <Link
                  key={loc.label}
                  to={loc.path}
                  className="rounded-full bg-white/10 hover:bg-[#F5A623] hover:text-white hover:-translate-y-0.5 text-xs font-medium px-3 py-1 text-white/90 transition-all duration-200"
                >
                  {loc.label}
                </Link>
              ))}
            </div>

            {/* Call & WhatsApp Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={SCHOOL_INFO.telPrimary}
                className="inline-flex items-center gap-2 rounded-full bg-[#F5A623] hover:bg-[#C97F0F] hover:-translate-y-0.5 text-white font-semibold text-sm px-5 py-2.5 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <Phone className="w-4 h-4" />
                <span>Call now</span>
              </a>
              <a
                href={SCHOOL_INFO.whatsappDefaultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#FFFCF4] hover:-translate-y-0.5 text-[#0B3B2A] font-semibold text-sm px-5 py-2.5 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <MessageCircle className="w-4 h-4 text-[#0B7A43]" />
                <span>WhatsApp</span>
              </a>
            </div>

            <div className="pt-1">
              <p className="text-xs text-white/70 mb-2">Follow us</p>
              <div className="flex items-center gap-2.5" aria-label="Social media">
                <a href="https://www.facebook.com/profile.php?id=61594012810574" target="_blank" rel="noopener noreferrer" aria-label="Facebook" title="Facebook" className="w-9 h-9 rounded-full bg-[#1877F2] text-white flex items-center justify-center hover:scale-110 transition-transform">
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="w-5 h-5" fill="currentColor">
                    <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2v-2c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V21h3.4Z" />
                  </svg>
                </a>
                <a href="https://www.instagram.com/gardengroupscho" target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram" className="w-9 h-9 rounded-full bg-gradient-to-br from-[#833AB4] via-[#E1306C] to-[#FCAF45] text-white flex items-center justify-center hover:scale-110 transition-transform">
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </a>
                <a href="https://www.youtube.com/@vikashparshad1886" target="_blank" rel="noopener noreferrer" aria-label="YouTube" title="YouTube" className="w-9 h-9 rounded-full bg-[#FF0000] text-white flex items-center justify-center hover:scale-110 transition-transform">
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="w-5 h-5" fill="currentColor">
                    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-bold text-white mb-4">
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-y-2.5 gap-x-4 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="group inline-flex items-center gap-1.5 text-white/80 hover:text-[#FFD84D] hover:translate-x-1 transition-all duration-200"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-[#F5A623] transition-transform group-hover:translate-x-0.5" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => openEnquiryModal()}
                  className="inline-flex items-center gap-1.5 text-[#FFD84D] hover:text-white font-semibold transition"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-[#F5A623]" />
                  <span>Admission Enquiry</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Academics & Our Units */}
          <div className="space-y-6">
            <div>
              <h3 className="font-serif text-lg font-bold text-white mb-4">
                Academics
              </h3>
              <ul className="space-y-2.5 text-sm">
                {CLASSES_DATA.map((cls) => (
                  <li key={cls.id}>
                    <Link
                      to={cls.slug}
                      className="inline-flex items-center gap-1.5 text-white/80 hover:text-[#FFD84D] transition"
                    >
                      <ChevronRight className="w-3.5 h-3.5 text-[#F5A623]" />
                      <span>{cls.shortName}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-lg font-bold text-white mb-3">
                Our Units
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link
                    to="/play-school-jakariyapur-patna"
                    className="inline-flex items-center gap-1.5 text-white/80 hover:text-[#FFD84D] transition"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-[#F5A623]" />
                    <span>Kids Garden School</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/garden-dance-academy-patna"
                    className="inline-flex items-center gap-1.5 text-white/80 hover:text-[#FFD84D] transition"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-[#F5A623]" />
                    <span>Garden Dance Academy</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 bg-[#082d20]">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:pr-24 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/75">
          <p>
            © 2026 Green Garden Global School · Kids Garden School · Garden Dance Academy
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/privacy-policy" className="hover:text-white transition">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition">
              Terms &amp; Conditions
            </Link>
            <span className="text-white/60">{SCHOOL_INFO.timingsNote}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

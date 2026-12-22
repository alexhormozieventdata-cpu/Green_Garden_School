import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Phone,
  MapPin,
  Home,
  ChevronDown,
  Menu,
  X,
} from 'lucide-react';
import { NAV_ITEMS, SCHOOL_INFO } from '../data/schoolData';
import { useEnquiry } from '../context/EnquiryContext';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const { openEnquiryModal } = useEnquiry();
  const location = useLocation();

  const isNavItemActive = (item) => {
    if (item.path === location.pathname) return true;
    if (item.children) {
      return item.children.some((child) => child.path === location.pathname);
    }
    if (item.path === '/blog' && location.pathname.startsWith('/blog/')) return true;
    return false;
  };

  return (
    <>
      {/* 1. Top Announcement Bar */}
      <div className="bg-[#0B7A43] text-white text-xs sm:text-sm py-2 px-4 border-b border-white/15">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <p className="font-medium tracking-wide">
            Admissions Open — Play Group to Class X · Explore Kids Garden School (Play &amp; Learn)
          </p>
          <a
            href={SCHOOL_INFO.telPrimary}
            className="inline-flex items-center gap-1.5 font-semibold hover:text-[#FFD84D] transition"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>{SCHOOL_INFO.phonePrimary}</span>
          </a>
        </div>
      </div>

      {/* 2. Main Brand Banner */}
      <header className="bg-white border-b-4 border-[#F5A623]">
        <div className="max-w-7xl mx-auto px-4 py-3 sm:py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <Link to="/" className="group flex items-center gap-3 sm:gap-5">
            <img
              src="/images/branding/logo-full.png"
              alt="Green Garden Global School Emblem"
              width="210"
              height="112"
              fetchPriority="high"
              decoding="async"
              className="h-20 w-auto max-w-[150px] sm:h-24 sm:max-w-[180px] lg:h-28 lg:max-w-[210px] object-contain shrink-0 transition-transform duration-300 group-hover:scale-105"
            />
            <div className="text-center sm:text-left">
              <h1 className="font-serif font-extrabold text-xl sm:text-2xl lg:text-[28px] tracking-tight text-[#0B7A43] school-title-shadow leading-tight">
                {SCHOOL_INFO.name}
              </h1>
              <div className="mt-1 flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <span className="inline-block rounded-full bg-[#FFD84D] text-[#3A2A0A] text-[11px] sm:text-xs font-bold px-3 py-0.5">
                  {SCHOOL_INFO.unitTag}
                </span>
              </div>
              <p className="mt-1.5 text-xs sm:text-sm text-[#3A453E] flex items-center justify-center sm:justify-start gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#0FA958] shrink-0" />
                <span>Address : {SCHOOL_INFO.addressShort}</span>
              </p>
              <p className="text-xs sm:text-sm font-bold text-[#1C231F] mt-0.5">
                {SCHOOL_INFO.curriculum}
              </p>
            </div>
          </Link>

          {/* Desktop Contact & CTA */}
          <div className="hidden md:flex flex-col items-end gap-1.5 shrink-0">
            <a
              href={SCHOOL_INFO.telPrimary}
              className="inline-flex items-center gap-1.5 text-base font-extrabold text-[#0B7A43] hover:text-[#0B3B2A] transition"
            >
              <Phone className="w-4 h-4 text-[#0FA958]" />
              <span>Mob. {SCHOOL_INFO.phonePrimary}</span>
            </a>
            <a
              href={SCHOOL_INFO.telSecondary}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B7A43] hover:text-[#0B3B2A] transition"
            >
              <Phone className="w-3.5 h-3.5 text-[#0FA958]" />
              <span>{SCHOOL_INFO.phoneSecondary}</span>
            </a>
            <button
              type="button"
              onClick={() => openEnquiryModal()}
              className="mt-1 rounded-full bg-[#F5A623] hover:bg-[#C97F0F] text-white font-semibold text-sm px-5 py-2 shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
            >
              Admission Enquiry
            </button>
          </div>
        </div>
      </header>

      {/* 3. Sticky Navigation Bar */}
      <nav
        aria-label="Primary navigation"
        className="sticky top-0 z-50 bg-[#0B7A43] text-white shadow-md shadow-black/10"
      >
        <div className="max-w-7xl mx-auto px-4">
          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center justify-center gap-0.5 xl:gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isNavItemActive(item);
              const hasChildren = Boolean(item.children?.length);
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => hasChildren && setOpenDropdown(item.label)}
                  onMouseLeave={() => hasChildren && setOpenDropdown(null)}
                >
                  <NavLink
                    to={item.path}
                    aria-label={item.isHome ? 'Home' : undefined}
                    className={`relative flex items-center gap-1 px-2.5 xl:px-3 py-3 text-[13px] font-semibold whitespace-nowrap border-b-[3px] transition-all duration-200 ${
                      active
                        ? 'border-[#F5A623] text-white'
                        : 'border-transparent text-white/95 hover:text-[#FFD84D] hover:bg-white/10'
                    }`}
                  >
                    {item.isHome ? (
                      <Home className="w-4 h-4" />
                    ) : (
                      <span>{item.label}</span>
                    )}
                    {hasChildren && (
                      <ChevronDown
                        className={`w-3.5 h-3.5 opacity-80 transition-transform duration-200 ${
                          openDropdown === item.label ? 'rotate-180' : ''
                        }`}
                      />
                    )}
                  </NavLink>

                  {hasChildren && openDropdown === item.label && (
                    <div className="animate-slide-down absolute left-0 top-full min-w-[215px] rounded-b-xl bg-white text-[#1C231F] shadow-xl border border-stone-200 py-1.5 z-50">
                      {item.children.map((child) => (
                        <NavLink
                          key={child.path}
                          to={child.path}
                          onClick={() => setOpenDropdown(null)}
                          className={({ isActive }) =>
                            `block px-4 py-2 text-sm font-medium transition-all duration-150 ${
                              isActive
                                ? 'bg-emerald-50 text-[#0B7A43] font-semibold border-l-2 border-[#F5A623]'
                                : 'hover:bg-[#FFFCF4] hover:text-[#0B7A43] hover:pl-5'
                            }`
                          }
                        >
                          {child.label}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Mobile / Tablet Bar */}
          <div className="flex lg:hidden items-center justify-between py-2.5">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="inline-flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm font-semibold hover:bg-white/10 transition"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              <span>Menu</span>
            </button>

            <div className="flex items-center gap-2.5">
              <a
                href={SCHOOL_INFO.telPrimary}
                aria-label="Call school"
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition"
              >
                <Phone className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => openEnquiryModal()}
                className="rounded-full bg-[#F5A623] hover:bg-[#C97F0F] text-white font-semibold text-xs sm:text-sm px-4 py-2 transition"
              >
                Admission Enquiry
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#0B3B2A] border-t border-white/10 max-h-[78vh] overflow-y-auto px-4 py-3 space-y-1">
            {NAV_ITEMS.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const isExpanded = mobileExpanded === item.label;
              return (
                <div key={item.label} className="border-b border-white/10 last:border-b-0">
                  {hasChildren ? (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setMobileExpanded(isExpanded ? null : item.label)
                        }
                        className="w-full flex items-center justify-between py-2.5 text-sm font-semibold text-white/95"
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isExpanded && (
                        <div className="pl-4 pb-2 space-y-1">
                          {item.children.map((child) => (
                            <NavLink
                              key={child.path}
                              to={child.path}
                              onClick={() => setMobileOpen(false)}
                              className={({ isActive }) =>
                                `block py-1.5 text-sm ${
                                  isActive
                                    ? 'text-[#FFD84D] font-semibold'
                                    : 'text-white/80 hover:text-white'
                                }`
                              }
                            >
                              {child.label}
                            </NavLink>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <NavLink
                      to={item.path}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `block py-2.5 text-sm font-semibold ${
                          isActive ? 'text-[#FFD84D]' : 'text-white/95 hover:text-white'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </nav>
    </>
  );
}

import React, { useState } from 'react';
import { Menu, X, Phone, BookOpen, GraduationCap } from 'lucide-react';
import { INSTITUTE, Language } from '../data/siteData';

interface NavbarProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  onOpenApply: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, onToggleLang, onOpenApply }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: '#home', label: lang === 'en' ? 'Home' : 'হোম' },
    { href: '#about', label: lang === 'en' ? 'About Us' : 'আমাদের সম্পর্কে' },
    { href: '#courses', label: lang === 'en' ? 'Courses' : 'কোর্সসমূহ' },
    { href: '#mentors', label: lang === 'en' ? 'Mentors' : 'শিক্ষকমণ্ডলী' },
    { href: '#centers', label: lang === 'en' ? 'Centers' : 'শাখাসমূহ' },
    { href: '#contact', label: lang === 'en' ? 'Contact' : 'যোগাযোগ' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px] gap-4">
          {/* Zone 1: Brand Identity */}
          <a
            href="#home"
            className="flex items-center gap-3 shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F44] rounded-lg"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-[#0B1F44] text-[#F59E0B] shrink-0 transition-transform duration-200 group-hover:scale-[1.03]">
              <BookOpen className="w-5 h-5" aria-hidden="true" />
              <GraduationCap
                className="w-3.5 h-3.5 text-white absolute -top-1 -right-1 bg-[#DC2626] rounded-full p-0.5"
                aria-hidden="true"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-[15px] sm:text-base font-extrabold tracking-tight text-[#0B1F44] leading-tight whitespace-nowrap">
                {lang === 'en' ? INSTITUTE.nameUpperEn : INSTITUTE.nameBn}
              </span>
              <span className="text-[11px] font-medium text-slate-500 leading-tight whitespace-nowrap truncate max-w-[200px] sm:max-w-[270px] xl:max-w-none">
                {lang === 'en'
                  ? 'Computer Training Centre · AIYCSM Affiliated'
                  : 'কম্পিউটার প্রশিক্ষণ কেন্দ্র · AIYCSM অনুমোদিত'}
              </span>
            </div>
          </a>

          {/* Zone 2: Primary Nav Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-700"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#0B1F44] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-[#F59E0B] hover:after:w-full after:transition-all after:duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Language Switch, Quick Phone, Primary CTA */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            {/* Bilingual Toggle */}
            <div
              className="flex items-center p-0.5 bg-slate-100 rounded-lg border border-slate-200"
              role="group"
              aria-label="Language Switcher"
            >
              <button
                type="button"
                onClick={() => onToggleLang('en')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#0B1F44] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#0B1F44]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onToggleLang('bn')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === 'bn'
                    ? 'bg-[#0B1F44] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#0B1F44]'
                }`}
              >
                বাংলা
              </button>
            </div>

            <a
              href={`tel:+91${INSTITUTE.primaryPhone}`}
              className="hidden xl:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-[#0B1F44] bg-slate-100 hover:bg-slate-200/80 rounded-lg transition-colors whitespace-nowrap shrink-0 tabular-nums"
              title="Call Vivekananda Shikshamandir"
            >
              <Phone className="w-3.5 h-3.5 text-[#DC2626]" aria-hidden="true" />
              {INSTITUTE.primaryPhone}
            </a>

            <button
              type="button"
              onClick={onOpenApply}
              className="px-4 py-2 text-xs sm:text-sm font-bold text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#DC2626]"
            >
              {lang === 'en' ? 'Apply Now' : 'এখনই ভর্তি হোন'}
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleLang(lang === 'en' ? 'bn' : 'en')}
              className="px-2.5 py-1.5 text-xs font-bold text-[#0B1F44] bg-slate-100 border border-slate-200 rounded-md whitespace-nowrap"
              aria-label="Toggle Bengali or English"
            >
              {lang === 'en' ? 'বাংলা' : 'EN'}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="p-2 text-[#0B1F44] rounded-lg hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F44]"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-5 shadow-lg">
          <nav className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 hover:text-[#0B1F44] rounded-lg"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col gap-2.5">
            <a
              href={`tel:+91${INSTITUTE.primaryPhone}`}
              className="flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-bold text-[#0B1F44] bg-slate-100 rounded-lg tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#DC2626]" aria-hidden="true" />
              {lang === 'en' ? `Call ${INSTITUTE.primaryPhone}` : `কল করুন: ${INSTITUTE.primaryPhone}`}
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenApply();
              }}
              className="w-full py-2.5 px-4 text-sm font-bold text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-lg"
            >
              {lang === 'en' ? 'Apply Now (Admission Fee ₹100)' : 'এখনই ভর্তি হোন (ভর্তি ফি মাত্র ১০০ টাকা)'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

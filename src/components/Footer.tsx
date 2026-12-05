import React from 'react';
import {
  BookOpen,
  GraduationCap,
  Phone,
  MessageCircle,
  MapPin,
} from 'lucide-react';
import {
  CENTERS,
  INSTITUTE,
  Language,
  buildWhatsAppUrl,
} from '../data/siteData';

interface FooterProps {
  lang: Language;
  onOpenCertInfo: () => void;
  onOpenPolicy: () => void;
  onOpenApply: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  onOpenCertInfo,
  onOpenPolicy,
  onOpenApply,
}) => {
  const quickWaUrl = buildWhatsAppUrl(
    lang === 'en'
      ? `Hello ${INSTITUTE.nameEn}, I would like to enquire about courses and admission.`
      : `নমস্কার ${INSTITUTE.nameBn}, আমি কোর্স ও ভর্তি সম্পর্কে জানতে চাই।`
  );

  return (
    <>
      <footer className="bg-[#06132B] text-slate-300 pt-14 pb-24 md:pb-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Brand Column */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-[#0B1F44] border border-white/15 text-[#F59E0B] shrink-0">
                  <BookOpen className="w-5 h-5" aria-hidden="true" />
                  <GraduationCap
                    className="w-3.5 h-3.5 text-white absolute -top-1 -right-1 bg-[#DC2626] rounded-full p-0.5"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <p className="text-lg font-extrabold tracking-tight text-white">
                    {INSTITUTE.nameUpperEn}
                  </p>
                  <p className="text-xs font-semibold text-[#F59E0B]">
                    {INSTITUTE.nameBn}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm italic font-medium text-white/90">
                {lang === 'en' ? INSTITUTE.mottoEn : INSTITUTE.mottoBn}
              </p>

              <p className="mt-3 text-xs sm:text-sm text-slate-400 leading-relaxed max-w-md">
                {lang === 'en'
                  ? 'Computer Training Centre & Academic Coaching operated by Ramakrishna Mission alumni, experienced school teachers, and IT professionals. Affiliated by All India Yuva Computer Saksharata Mission (AIYCSM).'
                  : 'রামকৃষ্ণ মিশনের ছাত্র-শিক্ষক ও অভিজ্ঞ আইটি প্রফেশনালদের দ্বারা পরিচালিত কম্পিউটার প্রশিক্ষণ ও একাডেমিক কেন্দ্র। অল ইন্ডিয়া যুবা কম্পিউটার সাক্ষরতা মিশন (AIYCSM) অনুমোদিত।'}
              </p>

              {/* Contact Numbers */}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={`tel:+91${INSTITUTE.primaryPhone}`}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-bold text-white tabular-nums transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
                  {INSTITUTE.primaryPhone}
                </a>
                <a
                  href={`tel:+91${INSTITUTE.secondaryPhone}`}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-bold text-white tabular-nums transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
                  {INSTITUTE.secondaryPhone}
                </a>
              </div>
              <p className="mt-2 text-xs text-slate-400">
                {lang === 'en'
                  ? 'Call & WhatsApp available on 7003440263 / 8642895112'
                  : 'কল ও হোয়াটসঅ্যাপ: 7003440263 / 8642895112'}
              </p>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-3">
              <h3 className="text-sm font-bold text-white">
                {lang === 'en' ? 'Quick Links' : 'গুরুত্বপূর্ণ লিংক'}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a href="#courses" className="hover:text-[#F59E0B] transition-colors">
                    {lang === 'en' ? 'Explore All Courses' : 'সকল কোর্সসমূহ'}
                  </a>
                </li>
                <li>
                  <a href="#mentors" className="hover:text-[#F59E0B] transition-colors">
                    {lang === 'en' ? 'Our Mentors & Faculty' : 'আমাদের শিক্ষকমণ্ডলী'}
                  </a>
                </li>
                <li>
                  <a href="#centers" className="hover:text-[#F59E0B] transition-colors">
                    {lang === 'en' ? 'Our 5 Branch Centers' : 'আমাদের ৫টি শাখা কেন্দ্র'}
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenCertInfo}
                    className="hover:text-[#F59E0B] transition-colors cursor-pointer text-left"
                  >
                    {lang === 'en'
                      ? 'Certificate Verification Info'
                      : 'সার্টিফিকেট ভেরিফিকেশন তথ্য'}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenPolicy}
                    className="hover:text-[#F59E0B] transition-colors cursor-pointer text-left"
                  >
                    {lang === 'en' ? 'Admission Policy (₹100 Fee)' : 'ভর্তি নিয়মাবলী (১০০ টাকা ফি)'}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenApply}
                    className="text-[#F59E0B] font-semibold hover:underline cursor-pointer text-left"
                  >
                    {lang === 'en' ? 'Online Registration Form' : 'অনলাইন রেজিস্ট্রেশন ফর্ম'}
                  </button>
                </li>
              </ul>
            </div>

            {/* Branches List */}
            <div className="lg:col-span-4">
              <h3 className="text-sm font-bold text-white">
                {lang === 'en' ? 'Branch Locations' : 'শাখাসমূহের ঠিকানা'}
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs sm:text-sm text-slate-400">
                {CENTERS.map((center) => (
                  <li key={center.id} className="flex items-start gap-2">
                    <MapPin
                      className="w-3.5 h-3.5 text-[#F59E0B] mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="text-slate-200 font-semibold">
                        {center.name[lang]}:
                      </strong>{' '}
                      {center.address[lang]}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
            <p>
              © {new Date().getFullYear()} {INSTITUTE.nameEn} ({INSTITUTE.nameBn}).{' '}
              {lang === 'en' ? 'All rights reserved.' : 'সর্বস্বত্ব সংরক্ষিত।'}
            </p>
            <p>
              {lang === 'en'
                ? 'Affiliated by All India Yuva Computer Saksharata Mission (AIYCSM)'
                : 'অল ইন্ডিয়া যুবা কম্পিউটার সাক্ষরতা মিশন (AIYCSM) অনুমোদিত'}
            </p>
          </div>
        </div>
      </footer>

      {/* Desktop Floating WhatsApp Chat Button */}
      <a
        href={quickWaUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${INSTITUTE.nameEn} on WhatsApp`}
        className="hidden md:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2.5 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg transition-transform duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-emerald-600"
      >
        <MessageCircle className="w-5 h-5" aria-hidden="true" />
        <span className="whitespace-nowrap">
          {lang === 'en' ? 'WhatsApp Us' : 'হোয়াটসঅ্যাপ'}
        </span>
      </a>

      {/* Mobile Compact Sticky Bottom Call & WhatsApp Bar (52px tall, <15% viewport cap) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 h-[52px] bg-[#0B1F44] border-t border-white/15 grid grid-cols-2 shadow-lg">
        <a
          href={`tel:+91${INSTITUTE.primaryPhone}`}
          className="flex items-center justify-center gap-2 text-xs font-bold text-white bg-[#0B1F44] active:bg-[#132D5E] border-r border-white/15 tabular-nums"
        >
          <Phone className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
          <span>{lang === 'en' ? 'Call Now' : 'কল করুন'}</span>
        </a>
        <a
          href={quickWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 text-xs font-bold text-white bg-emerald-600 active:bg-emerald-700"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span>{lang === 'en' ? 'WhatsApp Chat' : 'হোয়াটসঅ্যাপ'}</span>
        </a>
      </div>
    </>
  );
};

import React, { useEffect } from 'react';
import { X, ShieldCheck, FileText, MailCheck, Phone, MessageCircle } from 'lucide-react';
import { INSTITUTE, Language, buildWhatsAppUrl } from '../data/siteData';
import { AdmissionForm } from './AdmissionForm';

export type ModalMode = 'apply' | 'certificate' | 'policy' | null;

interface InfoModalProps {
  mode: ModalMode;
  lang: Language;
  defaultCourse?: string;
  defaultCenter?: string;
  onClose: () => void;
}

export const InfoModal: React.FC<InfoModalProps> = ({
  mode,
  lang,
  defaultCourse,
  defaultCenter,
  onClose,
}) => {
  useEffect(() => {
    if (!mode) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mode, onClose]);

  if (!mode) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#06132B]/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto bg-white rounded-xl border border-slate-200 shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-6 py-5 bg-[#0B1F44] text-white border-b border-white/10">
          <div>
            <p className="text-xs font-bold text-[#F59E0B]">
              {lang === 'en' ? INSTITUTE.nameUpperEn : INSTITUTE.nameBn}
            </p>
            <h3 className="mt-1 text-lg sm:text-xl font-extrabold leading-snug">
              {mode === 'apply' &&
                (lang === 'en'
                  ? 'Online Registration & Quick Enquiry'
                  : 'অনলাইন রেজিস্ট্রেশন ও ভর্তির ফর্ম')}
              {mode === 'certificate' &&
                (lang === 'en'
                  ? 'Certificate Verification & Home Delivery'
                  : 'সার্টিফিকেট ভেরিফিকেশন ও হোম ডেলিভারি')}
              {mode === 'policy' &&
                (lang === 'en'
                  ? 'Admission Policy & Fee Structure'
                  : 'ভর্তি নিয়মাবলী ও ফি সংক্রান্ত তথ্য')}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          {mode === 'apply' && (
            <AdmissionForm
              lang={lang}
              defaultCourse={defaultCourse}
              defaultCenter={defaultCenter}
              compact
            />
          )}

          {mode === 'certificate' && (
            <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
              <div className="flex items-start gap-3 p-4 rounded-lg bg-slate-50 border border-slate-200">
                <ShieldCheck className="w-5 h-5 text-[#0B1F44] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-bold text-[#0B1F44]">
                    {lang === 'en'
                      ? 'All India Yuva Computer Saksharata Mission (AIYCSM)'
                      : 'অল ইন্ডিয়া যুবা কম্পিউটার সাক্ষরতা মিশন (AIYCSM) অনুমোদিত'}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600">
                    {lang === 'en'
                      ? `Every student completing an examination through ${INSTITUTE.nameEn} receives a verified AIYCSM certificate with registration & enrollment ID, valid for Railway, State/Central Govt., School, and Private sector recruitment across India.`
                      : `${INSTITUTE.nameBn}-এর প্রতিটি কোর্স শেষে পরীক্ষা দিয়ে ভারত সরকার অনুমোদিত AIYCSM সার্টিফিকেট প্রদান করা হয়, যা রেলওয়ে, স্কুল, অফিস ও সমস্ত সরকারি-বেসরকারি চাকরিতে বৈধ।`}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-lg bg-slate-50 border border-slate-200">
                <MailCheck className="w-5 h-5 text-[#DC2626] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-bold text-[#0B1F44]">
                    {lang === 'en'
                      ? 'Hard Copy Delivery by Indian Post / Courier'
                      : 'ডাকযোগে হার্ড-কপি সার্টিফিকেট হোম ডেলিভারি'}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600">
                    {lang === 'en'
                      ? 'Students residing outside our branch towns or working professionals can opt for hard-copy certificate dispatch directly to their verified home postal address.'
                      : 'যে সকল শিক্ষার্থী দূরবর্তী স্থানে থাকেন, তাদের জন্য ডাকযোগে/পোস্টের মাধ্যমে সরাসরি বাড়ির ঠিকানায় হার্ড-কপি সার্টিফিকেট পাঠানোর ব্যবস্থা রয়েছে।'}
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppUrl(
                    `Hello ${INSTITUTE.nameEn}, I want to verify or enquire about an AIYCSM Computer Certificate.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  {lang === 'en' ? 'Verify via WhatsApp' : 'হোয়াটসঅ্যাপে যাচাই করুন'}
                </a>
                <a
                  href={`tel:+91${INSTITUTE.primaryPhone}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-bold text-[#0B1F44] bg-slate-100 hover:bg-slate-200 rounded-lg tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#DC2626]" aria-hidden="true" />
                  {INSTITUTE.primaryPhone}
                </a>
              </div>
            </div>
          )}

          {mode === 'policy' && (
            <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
              <div className="flex items-start gap-3 p-4 rounded-lg bg-slate-50 border border-slate-200">
                <FileText className="w-5 h-5 text-[#0B1F44] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-2">
                  <p className="font-bold text-[#0B1F44]">
                    {lang === 'en'
                      ? 'Simple, Transparent Admission Process'
                      : 'সহজ ও স্বচ্ছ ভর্তি প্রক্রিয়া'}
                  </p>
                  <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-600">
                    <li>
                      {lang === 'en'
                        ? 'Admission Fee is only ₹100 (ভর্তি ফি মাত্র ১০০ টাকা) across all branches.'
                        : 'সকল শাখায় ভর্তি ফি মাত্র ১০০ টাকা এবং অত্যন্ত স্বল্প মাসিক ফি।'}
                    </li>
                    <li>
                      {lang === 'en'
                        ? 'Documents needed: 2 passport-size photos, Aadhaar Card / Birth Certificate copy, and last exam marksheet (for Diploma/PGDCA).'
                        : 'প্রয়োজনীয় নথি: ২ কপি পাসপোর্ট ছবি, আধার কার্ডের ফটোকপি এবং সর্বশেষ পরীক্ষার মার্কশিট (ডিপ্লোমা কোর্সের জন্য)।'}
                    </li>
                    <li>
                      {lang === 'en'
                        ? 'Merit-based scholarship discounts available for deserving and financially constrained students.'
                        : 'মেধাবী ও আর্থিকভাবে পিছিয়ে পড়া ছাত্রছাত্রীদের জন্য বিশেষ স্কলারশিপের ব্যবস্থা রয়েছে।'}
                    </li>
                    <li>
                      {lang === 'en'
                        ? 'Flexible batch shifts available for school students, college students, homemakers, and working professionals.'
                        : 'স্কুল-কলেজের ছাত্রছাত্রী, গৃহিণী এবং কর্মজীবীদের জন্য আলাদা ও সুবিধাজনক ব্যাচ টাইমিং।'}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

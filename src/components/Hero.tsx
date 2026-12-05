import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  MailCheck,
  MessageCircle,
  MonitorCheck,
  Wallet,
} from 'lucide-react';
import { INSTITUTE, Language, buildWhatsAppUrl } from '../data/siteData';

interface HeroProps {
  lang: Language;
  onOpenApply: () => void;
}

export const Hero: React.FC<HeroProps> = ({ lang, onOpenApply }) => {
  const [imgError, setImgError] = useState(false);

  const heroWhatsAppMessage =
    lang === 'en'
      ? `Hello ${INSTITUTE.nameEn}, I would like to enquire about computer courses and admission (₹100 admission fee). Please share batch details.`
      : `নমস্কার ${INSTITUTE.nameBn}, আমি কম্পিউটার কোর্স ও ভর্তি (ভর্তি ফি ১০০ টাকা) সম্পর্কে বিস্তারিত জানতে চাই।`;

  const trustHighlights = [
    {
      icon: Award,
      title: lang === 'en' ? 'Govt. Approved Certificate' : 'ভারত সরকার স্বীকৃত সার্টিফিকেট',
      sub: lang === 'en' ? 'Affiliated by AIYCSM · All India Valid' : 'AIYCSM অনুমোদিত · সারা ভারতে বৈধ',
    },
    {
      icon: MonitorCheck,
      title: lang === 'en' ? '100% Practical Training' : '১০০% প্র্যাকটিক্যাল ক্লাস',
      sub: lang === 'en' ? 'Individual PCs & Separate Batches' : 'প্রতিটি ছাত্রের জন্য আধুনিক ল্যাব ও আলাদা ব্যাচ',
    },
    {
      icon: Wallet,
      title: lang === 'en' ? 'Affordable Fees & Scholarship' : 'স্বল্প ফি ও স্কলারশিপ সুবিধা',
      sub: lang === 'en' ? 'Admission Fee Only ₹100' : 'ভর্তি ফি মাত্র ১০০ টাকা · মেধাবী বৃত্তি',
    },
    {
      icon: MailCheck,
      title: lang === 'en' ? 'Hard Copy Certificate Delivery' : 'ডাকযোগে সার্টিফিকেট হোম ডেলিভারি',
      sub: lang === 'en' ? 'Sent directly to your home by Post' : 'পোস্টের মাধ্যমে সরাসরি আপনার বাড়ির ঠিকানায়',
    },
  ];

  return (
    <section id="home" className="relative bg-[#0B1F44] text-white overflow-hidden">
      {/* Subtle architectural background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-[460px] h-[460px] rounded-full bg-[#F59E0B]/10 blur-3xl"
      />

      {/* Urgent Admission Top Ribbon */}
      <div className="relative border-b border-white/10 bg-[#DC2626]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-center text-xs sm:text-sm font-bold tracking-wide text-white">
          <span>
            {lang === 'en'
              ? 'Admission Going On (ভর্তি চলছে!)'
              : 'ভর্তি চলছে! নতুন সেশনে রেজিস্ট্রেশন শুরু হয়েছে'}
          </span>
          <span aria-hidden="true" className="opacity-60">
            •
          </span>
          <span className="text-[#FDE68A]">
            {lang === 'en'
              ? 'Admission Fee Only ₹100 (ভর্তি ফি মাত্র ১০০ টাকা)'
              : 'ভর্তি ফি মাত্র ১০০ টাকা • সীমিত আসন'}
          </span>
          <button
            type="button"
            onClick={onOpenApply}
            className="underline underline-offset-4 hover:text-[#FDE68A] transition-colors cursor-pointer"
          >
            {lang === 'en' ? 'Register Online →' : 'অনলাইনে রেজিস্ট্রেশন করুন →'}
          </button>
        </div>
      </div>

      {/* Main Split Hero Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Copy & CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs sm:text-sm font-semibold text-[#F59E0B] tracking-wide mb-3">
                {lang === 'en'
                  ? 'Affiliated by All India Yuva Computer Saksharata Mission (AIYCSM) · West Bengal'
                  : 'অল ইন্ডিয়া যুবা কম্পিউটার সাক্ষরতা মিশন (AIYCSM) অনুমোদিত · পশ্চিমবঙ্গ'}
              </p>

              <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight leading-[1.15] text-white text-balance">
                {lang === 'en' ? (
                  <>
                    Build Your Career with Computer Education
                    <span className="block mt-2.5 text-2xl sm:text-3xl lg:text-[32px] font-bold text-[#F59E0B] leading-snug">
                      স্বপ্ন আপনার, বাস্তবায়িত করার দায়িত্ব আমাদের!
                    </span>
                  </>
                ) : (
                  <>
                    কম্পিউটার শিক্ষায় গড়ুন আপনার উজ্জ্বল ক্যারিয়ার
                    <span className="block mt-2.5 text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#F59E0B] leading-snug">
                      স্বপ্ন আপনার, বাস্তবায়িত করার দায়িত্ব আমাদের!
                    </span>
                  </>
                )}
              </h1>

              <p className="mt-5 text-base sm:text-[17px] text-slate-200 leading-relaxed max-w-2xl">
                {lang === 'en'
                  ? `Welcome to ${INSTITUTE.nameEn} (${INSTITUTE.nameBn}) — operated by Ramakrishna Mission alumni, experienced school teachers, and senior IT professionals. Gain 100% practical computer skills with Govt. Approved Certificates valid across India for Government & Private jobs.`
                  : `${INSTITUTE.nameBn} — রামকৃষ্ণ মিশনের প্রাক্তন ছাত্র, অভিজ্ঞ স্কুল শিক্ষক ও সিনিয়র আইটি প্রফেশনালদের দ্বারা পরিচালিত কম্পিউটার প্রশিক্ষণ কেন্দ্র। ১০০% প্র্যাকটিক্যাল ক্লাস এবং ভারত সরকার অনুমোদিত সার্টিফিকেট যা সারা ভারতে সরকারি ও বেসরকারি চাকরির পরীক্ষায় বৈধ।`}
              </p>

              {/* CTA Row */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#courses"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-bold text-[#0B1F44] bg-[#F59E0B] hover:bg-[#D97706] rounded-lg transition-colors whitespace-nowrap shrink-0 shadow-sm"
                >
                  {lang === 'en' ? 'Explore Courses' : 'সকল কোর্স দেখুন'}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={buildWhatsAppUrl(heroWhatsAppMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  {lang === 'en' ? 'WhatsApp Enquiry' : 'হোয়াটসঅ্যাপে যোগাযোগ'}
                </a>

                <button
                  type="button"
                  onClick={onOpenApply}
                  className="inline-flex items-center justify-center px-5 py-3.5 text-sm sm:text-base font-semibold text-white border border-white/25 hover:bg-white/10 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {lang === 'en' ? 'Online Admission' : 'অনলাইন ভর্তি ফর্ম'}
                </button>
              </div>
            </div>

            {/* Quiet Academic Credibility Line */}
            <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#F59E0B] shrink-0" aria-hidden="true" />
                {lang === 'en' ? '5 Centers in West Bengal' : 'পশ্চিমবঙ্গের ৫টি শাখা কেন্দ্র'}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#F59E0B] shrink-0" aria-hidden="true" />
                {lang === 'en' ? 'Class 2 to Job-Oriented Diplomas' : 'দ্বিতীয় শ্রেণী থেকে চাকরি-মুখী ডিপ্লোমা'}
              </span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <CheckCircle2 className="w-4 h-4 text-[#F59E0B] shrink-0" aria-hidden="true" />
                {lang === 'en'
                  ? `Helpline: ${INSTITUTE.primaryPhone} / ${INSTITUTE.secondaryPhone}`
                  : `হেল্পলাইন: ${INSTITUTE.primaryPhone} / ${INSTITUTE.secondaryPhone}`}
              </span>
            </div>
          </div>

          {/* Right Column: Authentic Computer Lab Visual Card */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 flex flex-col rounded-xl overflow-hidden border border-white/15 bg-[#132D5E] shadow-xl">
              <div className="relative flex-1 min-h-[250px] sm:min-h-[300px] overflow-hidden bg-[#06132B]">
                {!imgError ? (
                  <img
                    src="/assets/extracted/computer_lab_hero.jpg"
                    alt="Vivekananda Shikshamandir Modern Practical Computer Lab"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#0B1F44] to-[#1D3F7D]">
                    <MonitorCheck className="w-12 h-12 text-[#F59E0B] mb-3" />
                    <p className="text-base font-bold text-white">{INSTITUTE.nameEn}</p>
                    <p className="text-xs text-slate-300 mt-1">100% Practical Computer Training Lab</p>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#06132B]/90 via-[#06132B]/20 to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-xs font-semibold text-[#F59E0B]">
                    {lang === 'en' ? 'Hands-On Practical Lab' : 'আধুনিক প্র্যাকটিক্যাল কম্পিউটার ল্যাব'}
                  </p>
                  <p className="text-sm sm:text-base font-bold text-white mt-0.5">
                    {lang === 'en'
                      ? 'Maslandapur · Bhagwangola · Dankuni · Dumdum Cantt · Belgharia'
                      : 'মছলন্দপুর · ভগবানগোলা · ডানকুনি · দমদম ক্যান্ট · বেলঘরিয়া'}
                  </p>
                </div>
              </div>

              {/* Lower Summary Bar inside Visual Frame */}
              <div className="p-5 bg-[#06132B] border-t border-white/10 grid grid-cols-3 gap-3 text-center">
                <div>
                  <p className="text-lg sm:text-xl font-extrabold text-[#F59E0B] tabular-nums">₹100</p>
                  <p className="text-[11px] sm:text-xs text-slate-300 mt-0.5">
                    {lang === 'en' ? 'Admission Fee' : 'মাত্র ভর্তি ফি'}
                  </p>
                </div>
                <div className="border-x border-white/10 px-2">
                  <p className="text-lg sm:text-xl font-extrabold text-white tabular-nums">20+</p>
                  <p className="text-[11px] sm:text-xs text-slate-300 mt-0.5">
                    {lang === 'en' ? 'Career Courses' : 'চাকরিমুখী কোর্স'}
                  </p>
                </div>
                <div>
                  <p className="text-lg sm:text-xl font-extrabold text-[#F59E0B] tabular-nums">100%</p>
                  <p className="text-[11px] sm:text-xs text-slate-300 mt-0.5">
                    {lang === 'en' ? 'Practical Lab' : 'প্র্যাকটিক্যাল ক্লাস'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Trust Highlights Row below Hero Split */}
        <div className="mt-10 pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustHighlights.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center text-[#F59E0B] shrink-0">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white leading-snug">{item.title}</p>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">{item.sub}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import {
  Award,
  ShieldCheck,
  Laptop,
  GraduationCap,
  MailCheck,
  Wallet,
  ArrowRight,
  FileCheck2,
} from 'lucide-react';
import { HIGHLIGHTS, HighlightItem, INSTITUTE, Language } from '../data/siteData';

interface WhyChooseUsProps {
  lang: Language;
  onOpenApply: (courseName?: string) => void;
  onOpenCertInfo: () => void;
}

const iconMap: Record<HighlightItem['iconName'], React.ComponentType<{ className?: string }>> = {
  award: Award,
  shield: ShieldCheck,
  laptop: Laptop,
  graduation: GraduationCap,
  mail: MailCheck,
  wallet: Wallet,
};

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({
  lang,
  onOpenApply,
  onOpenCertInfo,
}) => {
  const [labImgError, setLabImgError] = useState(false);

  return (
    <section id="about" className="py-16 lg:py-24 bg-[#F8FAFC] border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-bold text-[#DC2626] tracking-wide">
            {lang === 'en'
              ? `Why Choose ${INSTITUTE.nameEn}`
              : `কেন ${INSTITUTE.nameBn}-এ শিখবেন?`}
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B1F44] tracking-tight text-balance">
            {lang === 'en'
              ? 'Academic Discipline Meets Job-Ready Practical Computer Training'
              : 'রামকৃষ্ণ মিশনের আদর্শে আধুনিক ও চাকরি-মুখী কম্পিউটার শিক্ষা'}
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            {lang === 'en'
              ? 'From Class 2 school students to Post-Madhyamik learners, college graduates, homemakers, and job seekers — every batch is designed for real skill mastery and nationwide certificate recognition.'
              : 'দ্বিতীয় শ্রেণীর স্কুল ছাত্রছাত্রী থেকে শুরু করে মাধ্যমিক পরীক্ষার্থী, কলেজ পড়ুয়া, গৃহিণী এবং চাকরিপ্রার্থী—সবার জন্য উপযোগী ব্যাচ ও ভারত সরকার স্বীকৃত সার্টিফিকেট।'}
          </p>
        </div>

        {/* 6-Card Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {HIGHLIGHTS.map((item) => {
            const Icon = iconMap[item.iconName];
            return (
              <article
                key={item.id}
                className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between transition-colors duration-200 hover:border-[#0B1F44]/35"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-lg bg-[#0B1F44] text-[#F59E0B] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="text-sm font-bold text-slate-400 tabular-nums">
                      {item.number}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#0B1F44] leading-snug">
                    {item.title[lang]}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {item.description[lang]}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Adjacent Proof & Special Batch Spotlight */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Post-Madhyamik Special Batch Spotlight */}
          <div className="lg:col-span-7 bg-[#0B1F44] text-white rounded-xl overflow-hidden border border-[#0B1F44] grid grid-cols-1 sm:grid-cols-12">
            <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <p className="text-xs font-bold text-[#F59E0B]">
                  {lang === 'en'
                    ? 'Post-Madhyamik Special Batch · 3 & 6 Months'
                    : 'মাধ্যমিক পরীক্ষার্থীদের জন্য বিশেষ সুযোগ · ৩ ও ৬ মাস'}
                </p>
                <h3 className="mt-2 text-xl sm:text-2xl font-extrabold leading-snug text-balance">
                  {lang === 'en'
                    ? 'Turn Post-Exam Holidays into a Certified Computer Advantage'
                    : 'মাধ্যমিক পরীক্ষার পর ছুটির সময়ে শিখে নিন বেসিক থেকে অ্যাডভান্সড কম্পিউটার'}
                </h3>
                <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                  {lang === 'en'
                    ? 'Build essential MS Office, Internet, Typing & foundational IT skills with an AIYCSM Govt. Approved Certificate that supports Class XI–XII studies and future exams.'
                    : 'এই কোর্সটি পরবর্তীকালে একাদশ-দ্বাদশ শ্রেণীর পড়াশোনা এবং যেকোনো চাকরির পরীক্ষায় আপনাকে অনেক এগিয়ে রাখবে।'}
                </p>
              </div>
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() =>
                    onOpenApply('Certificate / Basic Computer Course / CCC')
                  }
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold text-[#0B1F44] bg-[#F59E0B] hover:bg-[#D97706] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  {lang === 'en' ? 'Book Post-Madhyamik Seat' : 'বিশেষ ব্যাচে আসন বুক করুন'}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="sm:col-span-5 relative min-h-[200px] bg-[#132D5E]">
              {!labImgError ? (
                <img
                  src="/assets/extracted/classroom_practical.jpg"
                  alt="Students learning in practical batch at Vivekananda Shikshamandir"
                  referrerPolicy="no-referrer"
                  onError={() => setLabImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-6 text-center text-slate-300 text-xs">
                  100% Practical Classroom Training
                </div>
              )}
            </div>
          </div>

          {/* Govt. Certificate & Home Delivery Info Card */}
          <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 text-[#0B1F44]">
                <FileCheck2 className="w-5 h-5 text-[#DC2626] shrink-0" aria-hidden="true" />
                <span className="text-xs font-bold text-[#DC2626]">
                  {lang === 'en'
                    ? 'AIYCSM Affiliation · Certificate Home Delivery'
                    : 'AIYCSM অনুমোদন · ডাকযোগে সার্টিফিকেট'}
                </span>
              </div>
              <h3 className="mt-2.5 text-xl font-extrabold text-[#0B1F44] leading-snug">
                {lang === 'en'
                  ? 'Need a Valid Computer Certificate for Govt. or Private Jobs?'
                  : 'চাকরি, অফিস, রেলওয়ে বা স্কুলের জন্য কম্পিউটার সার্টিফিকেট খুঁজছেন?'}
              </h3>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                {lang === 'en'
                  ? 'Already know computers or enrolling fresh? Complete your structured assessment at Vivekananda Shikshamandir and receive your Govt. approved hard-copy certificate delivered safely to your home address by Post.'
                  : 'কম্পিউটার জানেন কিন্তু সার্টিফিকেট নেই, অথবা নতুন করে শিখতে চান? আমাদের সেন্টারে ভর্তি হয়ে পরীক্ষা শেষে ডাকযোগে/পোস্টের মাধ্যমে আপনার বাড়ির ঠিকানায় ভারত সরকার অনুমোদিত সার্টিফিকেট পান।'}
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={onOpenCertInfo}
                className="text-sm font-bold text-[#0B1F44] hover:text-[#DC2626] transition-colors underline underline-offset-4 cursor-pointer"
              >
                {lang === 'en' ? 'Certificate Verification Details' : 'সার্টিফিকেট ভেরিফিকেশন তথ্য'}
              </button>
              <span className="text-xs font-semibold text-slate-500">
                {lang === 'en' ? 'Valid Across India' : 'সারা ভারতে গ্রহণযোগ্য'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

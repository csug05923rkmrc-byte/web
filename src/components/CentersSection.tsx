import React from 'react';
import { MapPin, Navigation, Phone, Clock, ArrowRight } from 'lucide-react';
import { CENTERS, INSTITUTE, Language } from '../data/siteData';

interface CentersSectionProps {
  lang: Language;
  onApplyAtCenter: (centerName: string) => void;
}

export const CentersSection: React.FC<CentersSectionProps> = ({
  lang,
  onApplyAtCenter,
}) => {
  return (
    <section id="centers" className="py-16 lg:py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-bold text-[#DC2626] tracking-wide">
            {lang === 'en'
              ? 'Our Centers & Branch Network · 5 Locations'
              : 'আমাদের শাখাসমূহ · পশ্চিমবঙ্গের ৫টি কেন্দ্র'}
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B1F44] tracking-tight text-balance">
            {lang === 'en'
              ? `Visit Your Nearest ${INSTITUTE.nameEn} Center`
              : `আপনার নিকটতম ${INSTITUTE.nameBn} কেন্দ্রে আজই যোগাযোগ করুন`}
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            {lang === 'en'
              ? 'All branches offer standardized AIYCSM curriculum, dedicated practical lab hours, and direct mentor support. Certificate home delivery by post is available across West Bengal.'
              : 'প্রতিটি শাখায় একই মানের AIYCSM সিলেবাস, প্র্যাকটিক্যাল কম্পিউটার ল্যাব এবং অভিজ্ঞ শিক্ষকদের গাইডেন্স পাওয়া যায়।'}
          </p>
        </div>

        {/* Centers Grid — Maslandapur Main Center prominent, followed by 4 branches */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CENTERS.map((center) => {
            const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              center.mapsQuery
            )}`;
            return (
              <article
                key={center.id}
                className={`rounded-xl border p-6 flex flex-col justify-between transition-colors duration-200 ${
                  center.isMain
                    ? 'md:col-span-2 lg:col-span-2 bg-[#0B1F44] text-white border-[#0B1F44]'
                    : 'bg-[#F8FAFC] text-[#0B1F44] border-slate-200 hover:border-[#0B1F44]/40'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                          center.isMain
                            ? 'bg-[#F59E0B] text-[#0B1F44]'
                            : 'bg-[#0B1F44] text-[#F59E0B]'
                        }`}
                      >
                        <MapPin className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p
                          className={`text-xs font-bold ${
                            center.isMain ? 'text-[#F59E0B]' : 'text-[#DC2626]'
                          }`}
                        >
                          {center.tag?.[lang]} · {center.district[lang]}
                        </p>
                        <h3 className="text-xl font-extrabold leading-snug mt-0.5">
                          {center.name[lang]}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p
                    className={`mt-4 text-sm sm:text-[15px] leading-relaxed ${
                      center.isMain ? 'text-slate-200' : 'text-slate-700'
                    }`}
                  >
                    {center.address[lang]}
                  </p>

                  <div
                    className={`mt-4 pt-4 border-t flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 text-xs sm:text-sm ${
                      center.isMain
                        ? 'border-white/15 text-slate-200'
                        : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    <a
                      href={`tel:+91${INSTITUTE.primaryPhone}`}
                      className="inline-flex items-center gap-1.5 font-semibold hover:underline tabular-nums"
                    >
                      <Phone
                        className={`w-3.5 h-3.5 shrink-0 ${
                          center.isMain ? 'text-[#F59E0B]' : 'text-[#DC2626]'
                        }`}
                        aria-hidden="true"
                      />
                      {center.phone}
                    </a>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock
                        className={`w-3.5 h-3.5 shrink-0 ${
                          center.isMain ? 'text-[#F59E0B]' : 'text-slate-500'
                        }`}
                        aria-hidden="true"
                      />
                      {center.timings[lang]}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-bold rounded-lg transition-colors whitespace-nowrap ${
                      center.isMain
                        ? 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                        : 'bg-white hover:bg-slate-100 text-[#0B1F44] border border-slate-300'
                    }`}
                  >
                    <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                    {lang === 'en' ? 'Get Directions' : 'লোকেশন দেখুন'}
                  </a>

                  <button
                    type="button"
                    onClick={() => onApplyAtCenter(center.name.en)}
                    className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-bold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                      center.isMain
                        ? 'bg-[#F59E0B] hover:bg-[#D97706] text-[#0B1F44]'
                        : 'bg-[#0B1F44] hover:bg-[#132D5E] text-white'
                    }`}
                  >
                    {lang === 'en' ? 'Apply at this Center' : 'এই শাখায় ভর্তি হোন'}
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

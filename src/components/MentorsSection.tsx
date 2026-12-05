import React, { useState } from 'react';
import { Award, Briefcase, GraduationCap, BookOpenCheck } from 'lucide-react';
import { INSTITUTE, Language, MENTORS, MentorItem } from '../data/siteData';

interface MentorsSectionProps {
  lang: Language;
}

const MentorAvatar: React.FC<{ mentor: MentorItem }> = ({ mentor }) => {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative w-32 h-32 mx-auto rounded-full overflow-hidden ring-4 ring-[#F59E0B]/35 bg-white shadow-sm shrink-0">
      {!failed ? (
        <img
          src={mentor.photo}
          alt={`${mentor.name.en} — Mentor at ${INSTITUTE.nameEn}`}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover object-top scale-[1.06]"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-[#0B1F44] text-[#F59E0B] text-2xl font-extrabold">
          {mentor.initials}
        </div>
      )}
    </div>
  );
};

export const MentorsSection: React.FC<MentorsSectionProps> = ({ lang }) => {
  return (
    <section id="mentors" className="py-16 lg:py-24 bg-[#F8FAFC] border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-bold text-[#DC2626] tracking-wide">
            {lang === 'en'
              ? 'Our Mentors & Lead Faculty'
              : 'আমাদের অভিজ্ঞ মেন্টর ও শিক্ষকমণ্ডলী'}
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B1F44] tracking-tight text-balance">
            {lang === 'en'
              ? 'Learn Directly from Experienced Teachers & Industry IT Professionals'
              : 'অভিজ্ঞ স্কুল শিক্ষক এবং শীর্ষ আইটি প্রফেশনালদের সরাসরি তত্ত্বাবধানে শিখুন'}
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            {lang === 'en'
              ? `${INSTITUTE.nameEn} is guided by dedicated educators and senior technologists who combine strong academic fundamentals with real-world corporate expertise.`
              : `${INSTITUTE.nameBn}-এ প্রতিটি ছাত্রছাত্রী পায় স্কুল শিক্ষা এবং আন্তর্জাতিক কর্পোরেট আইটি জগতের অভিজ্ঞ মেন্টরদের সঠিক দিকনির্দেশনা।`}
          </p>
        </div>

        {/* 3-Column Mentor Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-7">
          {MENTORS.map((mentor, idx) => (
            <article
              key={mentor.id}
              className="bg-white rounded-xl border border-slate-200 p-7 flex flex-col justify-between transition-colors duration-200 hover:border-[#0B1F44]/40"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-slate-400 mb-5">
                  <span>
                    {lang === 'en' ? `Mentor 0${idx + 1}` : `মেন্টর ০${idx + 1}`}
                  </span>
                  <span className="text-[#0B1F44]">{mentor.distinction[lang]}</span>
                </div>

                <MentorAvatar mentor={mentor} />

                <div className="mt-5 text-center">
                  <h3 className="text-xl font-extrabold text-[#0B1F44]">
                    {mentor.name[lang]}
                  </h3>
                  <p className="mt-1 text-sm font-bold text-[#D97706]">
                    {mentor.role[lang]}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-700">
                    {mentor.organization[lang]}
                  </p>
                </div>

                <dl className="mt-6 pt-5 border-t border-slate-100 space-y-3 text-sm">
                  <div className="flex items-start gap-2.5">
                    <Briefcase
                      className="w-4 h-4 text-[#0B1F44] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <dd className="text-slate-700 font-medium">{mentor.experience[lang]}</dd>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <GraduationCap
                      className="w-4 h-4 text-[#0B1F44] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <dd className="text-slate-700 font-medium">{mentor.education}</dd>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <BookOpenCheck
                      className="w-4 h-4 text-[#DC2626] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <dd className="text-slate-800 font-semibold">{mentor.notable[lang]}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-center gap-2 text-xs font-bold text-[#0B1F44]">
                <Award className="w-4 h-4 text-[#F59E0B] shrink-0" aria-hidden="true" />
                <span>{mentor.distinction[lang]}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

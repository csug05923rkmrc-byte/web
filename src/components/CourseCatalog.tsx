import React, { useMemo, useState } from 'react';
import {
  Check,
  Clock,
  MessageCircle,
  Search,
  X,
  ArrowUpRight,
} from 'lucide-react';
import {
  CATEGORY_TABS,
  COURSES,
  CourseCategory,
  CourseItem,
  INSTITUTE,
  Language,
  buildWhatsAppUrl,
} from '../data/siteData';

interface CourseCatalogProps {
  lang: Language;
  onEnquireCourse: (courseTitle: string) => void;
}

export const CourseCatalog: React.FC<CourseCatalogProps> = ({
  lang,
  onEnquireCourse,
}) => {
  const [activeCategory, setActiveCategory] = useState<CourseCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categoryCounts = useMemo(() => {
    const counts: Record<CourseCategory, number> = {
      all: COURSES.length,
      diploma: 0,
      accounting: 0,
      programming: 0,
      school: 0,
      vocational: 0,
    };
    for (const c of COURSES) {
      counts[c.category] += 1;
    }
    return counts;
  }, []);

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return COURSES.filter((course) => {
      const matchesCat =
        activeCategory === 'all' || course.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      const haystack = [
        course.code,
        course.title.en,
        course.title.bn,
        course.summary.en,
        course.summary.bn,
        ...course.highlights.en,
        ...course.highlights.bn,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeCategory, searchQuery]);

  const getCourseWhatsApp = (course: CourseItem) => {
    const msg =
      lang === 'en'
        ? `Hello ${INSTITUTE.nameEn}, I am interested in "${course.title.en}" (${course.duration.en}). Please share course fees, batch timings, and admission process.`
        : `নমস্কার ${INSTITUTE.nameBn}, আমি "${course.title.bn}" (${course.duration.bn}) কোর্সটি সম্পর্কে জানতে চাই। অনুগ্রহ করে ফি ও ব্যাচের সময় জানান।`;
    return buildWhatsAppUrl(msg);
  };

  return (
    <section id="courses" className="py-16 lg:py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-bold text-[#DC2626] tracking-wide">
              {lang === 'en'
                ? 'Interactive Course Catalog · AIYCSM Certified'
                : 'আমাদের জনপ্রিয় কম্পিউটার ও একাডেমিক কোর্সসমূহ'}
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B1F44] tracking-tight text-balance">
              {lang === 'en'
                ? 'Courses Designed for School Excellence, Govt. Exams & IT Careers'
                : 'স্কুল পরীক্ষা, সরকারি চাকরি ও আধুনিক আইটি ক্যারিয়ারের সম্পূর্ণ কোর্স তালিকা'}
            </h2>
          </div>

          {/* Search Field */}
          <div className="w-full lg:w-80">
            <label htmlFor="course-search" className="sr-only">
              {lang === 'en' ? 'Search courses' : 'কোর্স খুঁজুন'}
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="course-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  lang === 'en'
                    ? 'Search ADCA, Tally, Python, Class 12...'
                    : 'খুঁজুন: ADCA, Tally, Python, Class 12...'
                }
                className="w-full pl-10 pr-9 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-[#0B1F44] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#0B1F44] focus:ring-2 focus:ring-[#0B1F44]/15 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-8 flex items-center gap-1.5 overflow-x-auto pb-2 -mx-1 px-1"
          role="tablist"
          aria-label="Course Categories"
        >
          {CATEGORY_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                  isActive
                    ? 'bg-[#0B1F44] text-white border-[#0B1F44]'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:text-[#0B1F44]'
                }`}
              >
                <span>{tab.label[lang]}</span>
                <span
                  className={`ml-2 text-xs tabular-nums ${
                    isActive ? 'text-[#F59E0B]' : 'text-slate-400'
                  }`}
                >
                  {categoryCounts[tab.id]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Courses Grid */}
        {filteredCourses.length === 0 ? (
          <div className="mt-10 py-14 px-6 text-center bg-slate-50 rounded-xl border border-slate-200">
            <p className="text-base font-bold text-[#0B1F44]">
              {lang === 'en'
                ? 'No matching courses found.'
                : 'আপনার খোঁজা নামে কোনো কোর্স পাওয়া যায়নি।'}
            </p>
            <p className="mt-1 text-sm text-slate-600">
              {lang === 'en'
                ? 'Try clearing your search or selecting All Courses.'
                : 'অনুগ্রহ করে সার্চ মুছে ফেলুন অথবা সকল কোর্স দেখুন।'}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="mt-4 px-4 py-2 text-sm font-bold text-white bg-[#0B1F44] hover:bg-[#132D5E] rounded-lg cursor-pointer"
            >
              {lang === 'en' ? 'Show All Courses' : 'সকল কোর্স দেখুন'}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => (
              <article
                key={course.id}
                className={`rounded-xl border p-6 flex flex-col justify-between transition-colors duration-200 ${
                  course.featured
                    ? 'bg-[#F8FAFC] border-[#0B1F44]/30 hover:border-[#0B1F44]'
                    : 'bg-white border-slate-200 hover:border-[#0B1F44]/40'
                }`}
              >
                <div>
                  {/* Clean Unboxed Metadata Kicker */}
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 font-bold text-[#0B1F44]">
                      <span>{course.code}</span>
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-600 font-semibold tabular-nums">
                        <Clock className="w-3.5 h-3.5 text-[#F59E0B]" aria-hidden="true" />
                        {course.duration[lang]}
                      </span>
                    </div>
                    {course.badgeText && (
                      <span className="text-[11px] font-bold text-[#DC2626] whitespace-nowrap">
                        {course.badgeText[lang]}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="mt-3 text-lg font-extrabold text-[#0B1F44] leading-snug">
                    {course.title[lang]}
                  </h3>

                  {/* Mode Line */}
                  <p className="mt-1.5 text-xs font-medium text-slate-500">
                    {course.mode[lang]}
                  </p>

                  {/* Description */}
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {course.summary[lang]}
                  </p>

                  {/* Syllabus Highlights */}
                  <ul className="mt-4 pt-4 border-t border-slate-200/80 space-y-1.5">
                    {course.highlights[lang].map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-700"
                      >
                        <Check
                          className="w-3.5 h-3.5 text-[#0B1F44] mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Actions */}
                <div className="mt-6 pt-4 border-t border-slate-200/80 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onEnquireCourse(course.title.en)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-bold text-white bg-[#0B1F44] hover:bg-[#132D5E] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {lang === 'en' ? 'Enquire Now' : 'ভর্তির তথ্য জানুন'}
                    <ArrowUpRight className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
                  </button>
                  <a
                    href={getCourseWhatsApp(course)}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={
                      lang === 'en'
                        ? `WhatsApp enquiry for ${course.code}`
                        : `${course.code} সম্পর্কে হোয়াটসঅ্যাপ করুন`
                    }
                    className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-colors shrink-0"
                    aria-label={`WhatsApp enquiry for ${course.title.en}`}
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

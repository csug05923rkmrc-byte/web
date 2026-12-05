import React from 'react';
import { Phone, MessageCircle, MapPin, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { INSTITUTE, Language, buildWhatsAppUrl } from '../data/siteData';
import { AdmissionForm } from './AdmissionForm';

interface ContactAdmissionSectionProps {
  lang: Language;
  defaultCourse?: string;
  defaultCenter?: string;
}

export const ContactAdmissionSection: React.FC<ContactAdmissionSectionProps> = ({
  lang,
  defaultCourse,
  defaultCenter,
}) => {
  const directWaUrl = buildWhatsAppUrl(
    lang === 'en'
      ? `Hello ${INSTITUTE.nameEn}, I want to enquire about admission and course fees.`
      : `নমস্কার ${INSTITUTE.nameBn}, আমি ভর্তি ও কোর্স ফি সম্পর্কে জানতে চাই।`
  );

  return (
    <section id="contact" className="py-16 lg:py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Direct Helpline & Admission Info */}
          <div className="lg:col-span-5 bg-[#0B1F44] text-white rounded-xl p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs sm:text-sm font-bold text-[#F59E0B]">
                {lang === 'en'
                  ? 'Admission Going On · Limited Seats'
                  : 'ভর্তি চলছে · সীমিত আসন'}
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold leading-tight text-balance">
                {lang === 'en'
                  ? `Start Your Journey at ${INSTITUTE.nameEn}`
                  : `${INSTITUTE.nameBn}-এ আজই ভর্তি হোন`}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                {lang === 'en'
                  ? 'Fill in the quick enquiry form to generate a ready-to-send WhatsApp application, or call our admission desk directly for batch timings and scholarship eligibility.'
                  : 'পাশের ফর্মটি পূরণ করে সরাসরি হোয়াটসঅ্যাপে আপনার ভর্তির তথ্য পাঠান, অথবা ব্যাচের সময় ও স্কলারশিপের জন্য আমাদের হেল্পলাইনে ফোন করুন।'}
              </p>

              {/* Highlights List */}
              <ul className="mt-6 space-y-3 text-sm text-slate-200">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-[#F59E0B] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    {lang === 'en'
                      ? 'Admission Fee Only ₹100 (ভর্তি ফি মাত্র ১০০ টাকা)'
                      : 'ভর্তি ফি মাত্র ১০০ টাকা ও স্বল্প মাসিক ফি'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-[#F59E0B] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    {lang === 'en'
                      ? 'All India Yuva Computer Saksharata Mission (AIYCSM) Certificate'
                      : 'ভারত সরকার অনুমোদিত AIYCSM সার্টিফিকেট'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-[#F59E0B] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    {lang === 'en'
                      ? 'Hard Copy Certificate Home Delivery Available by Post'
                      : 'ডাকযোগে/পোস্টে সার্টিফিকেট হোম ডেলিভারি সুবিধা'}
                  </span>
                </li>
              </ul>
            </div>

            {/* Direct Call & Address Details */}
            <div className="mt-8 pt-6 border-t border-white/15 space-y-4">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#F59E0B] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-400">
                    {lang === 'en' ? 'Call & WhatsApp Helpline' : 'কল ও হোয়াটসঅ্যাপ হেল্পলাইন'}
                  </p>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-base font-extrabold text-white tabular-nums">
                    <a href={`tel:+91${INSTITUTE.primaryPhone}`} className="hover:text-[#F59E0B]">
                      {INSTITUTE.primaryPhone}
                    </a>
                    <span className="text-white/30">/</span>
                    <a href={`tel:+91${INSTITUTE.secondaryPhone}`} className="hover:text-[#F59E0B]">
                      {INSTITUTE.secondaryPhone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#F59E0B] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-400">
                    {lang === 'en' ? 'Main Center (Maslandapur)' : 'প্রধান কেন্দ্র (মছলন্দপুর)'}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-slate-200">
                    {lang === 'en'
                      ? 'Ram Sita Pally, Tetulia Road, Maslandapur, West Bengal'
                      : 'রাম সীতা পল্লী, তেঁতুলিয়া রোড, মছলন্দপুর, পশ্চিমবঙ্গ'}
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={directWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  {lang === 'en'
                    ? 'Chat Directly on WhatsApp'
                    : 'সরাসরি হোয়াটসঅ্যাপে কথা বলুন'}
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Online Registration / Quick Enquiry Form */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-6 border-b border-slate-100">
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#0B1F44]">
                    {lang === 'en'
                      ? 'Online Registration / Quick Enquiry'
                      : 'অনলাইন রেজিস্ট্রেশন / ভর্তির ফর্ম'}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-500">
                    {lang === 'en'
                      ? 'Select your preferred branch and course to get instant batch & fee guidance.'
                      : 'আপনার পছন্দের শাখা ও কোর্স বেছে নিন এবং তাৎক্ষণিক ভর্তির তথ্য জানুন।'}
                  </p>
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B1F44]">
                  <ShieldCheck className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
                  <span>{lang === 'en' ? 'Official Desk' : 'অফিশিয়াল ডেস্ক'}</span>
                </div>
              </div>

              <AdmissionForm
                lang={lang}
                defaultCourse={defaultCourse}
                defaultCenter={defaultCenter}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Check,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
import {
  CENTERS,
  COURSES,
  INSTITUTE,
  Language,
  QUALIFICATIONS,
  buildWhatsAppUrl,
} from '../data/siteData';

interface AdmissionFormProps {
  lang: Language;
  defaultCourse?: string;
  defaultCenter?: string;
  compact?: boolean;
}

interface FormState {
  studentName: string;
  phone: string;
  center: string;
  course: string;
  qualification: string;
}

interface FormErrors {
  studentName?: string;
  phone?: string;
  center?: string;
  course?: string;
  qualification?: string;
}

export const AdmissionForm: React.FC<AdmissionFormProps> = ({
  lang,
  defaultCourse = '',
  defaultCenter = '',
  compact = false,
}) => {
  const [form, setForm] = useState<FormState>({
    studentName: '',
    phone: '',
    center: defaultCenter || CENTERS[0].name.en,
    course: defaultCourse || COURSES[0].title.en,
    qualification: QUALIFICATIONS[1].value,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (defaultCourse) {
      setForm((prev) => ({ ...prev, course: defaultCourse }));
      setSubmittedMessage(null);
    }
  }, [defaultCourse]);

  useEffect(() => {
    if (defaultCenter) {
      setForm((prev) => ({ ...prev, center: defaultCenter }));
      setSubmittedMessage(null);
    }
  }, [defaultCenter]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.studentName.trim().length < 2) {
      next.studentName =
        lang === 'en'
          ? 'Please enter the student full name.'
          : 'অনুগ্রহ করে ছাত্র/ছাত্রীর সম্পূর্ণ নাম লিখুন।';
    }
    const digitsOnly = form.phone.replace(/\D/g, '');
    if (!/^[6-9]\d{9}$/.test(digitsOnly)) {
      next.phone =
        lang === 'en'
          ? 'Enter a valid 10-digit Indian mobile / WhatsApp number.'
          : 'অনুগ্রহ করে সঠিক ১০ সংখ্যার মোবাইল / হোয়াটসঅ্যাপ নম্বর দিন।';
    }
    if (!form.center) {
      next.center =
        lang === 'en' ? 'Please select a preferred center.' : 'একটি শাখা নির্বাচন করুন।';
    }
    if (!form.course) {
      next.course =
        lang === 'en' ? 'Please select a course.' : 'একটি কোর্স নির্বাচন করুন।';
    }
    if (!form.qualification) {
      next.qualification =
        lang === 'en'
          ? 'Please select class or qualification.'
          : 'শ্রেণী বা শিক্ষাগত যোগ্যতা নির্বাচন করুন।';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const cleanPhone = form.phone.replace(/\D/g, '');
    const msg = [
      `New Admission Enquiry — ${INSTITUTE.nameEn} (${INSTITUTE.nameBn})`,
      `----------------------------------------`,
      `Student Name: ${form.studentName.trim()}`,
      `Phone / WhatsApp: +91 ${cleanPhone}`,
      `Preferred Center: ${form.center}`,
      `Selected Course: ${form.course}`,
      `Class / Qualification: ${form.qualification}`,
      `----------------------------------------`,
      `Please share admission details (₹100 Admission Fee) & upcoming batch timings.`,
    ].join('\n');

    setSubmittedMessage(msg);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  if (submittedMessage) {
    const waUrl = buildWhatsAppUrl(submittedMessage);
    return (
      <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h4 className="text-base sm:text-lg font-extrabold text-[#0B1F44]">
              {lang === 'en'
                ? 'Enquiry Summary Ready to Send!'
                : 'আপনার ভর্তির আবেদন প্রস্তুত!'}
            </h4>
            <p className="mt-1 text-xs sm:text-sm text-slate-700">
              {lang === 'en'
                ? `Click below to send your pre-filled admission details directly to ${INSTITUTE.nameEn} on WhatsApp (${INSTITUTE.primaryPhone}).`
                : `নিচের বাটনে ক্লিক করে সরাসরি হোয়াটসঅ্যাপে (${INSTITUTE.primaryPhone}) ${INSTITUTE.nameBn}-এ আপনার তথ্য পাঠিয়ে দিন।`}
            </p>
          </div>
        </div>

        <pre className="mt-4 p-4 rounded-lg bg-white border border-emerald-200 text-xs text-slate-700 whitespace-pre-wrap font-sans leading-relaxed">
          {submittedMessage}
        </pre>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            {lang === 'en'
              ? `Submit via WhatsApp (${INSTITUTE.primaryPhone})`
              : `হোয়াটসঅ্যাপে পাঠান (${INSTITUTE.primaryPhone})`}
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-3 text-xs sm:text-sm font-bold text-[#0B1F44] bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                {lang === 'en' ? 'Copied' : 'কপি হয়েছে'}
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                {lang === 'en' ? 'Copy Summary' : 'কপি করুন'}
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setSubmittedMessage(null)}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-3 text-xs sm:text-sm font-semibold text-slate-600 hover:text-[#0B1F44] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            {lang === 'en' ? 'Edit' : 'পরিবর্তন করুন'}
          </button>
        </div>
      </div>
    );
  }

  const inputBase =
    'w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-[#0B1F44] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B1F44]/15 transition-colors';

  return (
    <form onSubmit={handleSubmit} noValidate className={compact ? 'space-y-4' : 'space-y-5'}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Student Name */}
        <div>
          <label
            htmlFor={compact ? 'modal-student-name' : 'page-student-name'}
            className="block text-xs sm:text-sm font-bold text-[#0B1F44] mb-1.5"
          >
            {lang === 'en' ? 'Student Full Name *' : 'ছাত্র / ছাত্রীর সম্পূর্ণ নাম *'}
          </label>
          <input
            id={compact ? 'modal-student-name' : 'page-student-name'}
            type="text"
            value={form.studentName}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, studentName: e.target.value }));
              if (errors.studentName) setErrors((prev) => ({ ...prev, studentName: undefined }));
            }}
            placeholder={lang === 'en' ? 'e.g. Arindam Chatterjee' : 'উদাহরণ: অরিন্দম চ্যাটার্জী'}
            aria-invalid={Boolean(errors.studentName)}
            className={`${inputBase} ${
              errors.studentName
                ? 'border-[#DC2626] focus:border-[#DC2626]'
                : 'border-slate-300 focus:border-[#0B1F44]'
            }`}
          />
          {errors.studentName && (
            <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#DC2626]">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.studentName}</span>
            </p>
          )}
        </div>

        {/* Phone / WhatsApp */}
        <div>
          <label
            htmlFor={compact ? 'modal-student-phone' : 'page-student-phone'}
            className="block text-xs sm:text-sm font-bold text-[#0B1F44] mb-1.5"
          >
            {lang === 'en' ? 'Phone / WhatsApp Number *' : 'ফোন / হোয়াটসঅ্যাপ নম্বর *'}
          </label>
          <input
            id={compact ? 'modal-student-phone' : 'page-student-phone'}
            type="tel"
            inputMode="numeric"
            maxLength={14}
            value={form.phone}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, phone: e.target.value }));
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            placeholder={lang === 'en' ? '10-digit mobile number' : '১০ সংখ্যার মোবাইল নম্বর'}
            aria-invalid={Boolean(errors.phone)}
            className={`${inputBase} tabular-nums ${
              errors.phone
                ? 'border-[#DC2626] focus:border-[#DC2626]'
                : 'border-slate-300 focus:border-[#0B1F44]'
            }`}
          />
          {errors.phone && (
            <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#DC2626]">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Preferred Center */}
        <div>
          <label
            htmlFor={compact ? 'modal-center' : 'page-center'}
            className="block text-xs sm:text-sm font-bold text-[#0B1F44] mb-1.5"
          >
            {lang === 'en' ? 'Preferred Center *' : 'পছন্দের শাখা কেন্দ্র *'}
          </label>
          <select
            id={compact ? 'modal-center' : 'page-center'}
            value={form.center}
            onChange={(e) => setForm((prev) => ({ ...prev, center: e.target.value }))}
            className={`${inputBase} border-slate-300 focus:border-[#0B1F44]`}
          >
            {CENTERS.map((center) => (
              <option key={center.id} value={center.name.en}>
                {lang === 'en'
                  ? `${center.name.en}${center.isMain ? ' (Main Center)' : ''}`
                  : `${center.name.bn}${center.isMain ? ' (প্রধান কেন্দ্র)' : ''}`}
              </option>
            ))}
          </select>
        </div>

        {/* Class / Qualification */}
        <div>
          <label
            htmlFor={compact ? 'modal-qualification' : 'page-qualification'}
            className="block text-xs sm:text-sm font-bold text-[#0B1F44] mb-1.5"
          >
            {lang === 'en' ? 'Class / Qualification *' : 'শ্রেণী / শিক্ষাগত যোগ্যতা *'}
          </label>
          <select
            id={compact ? 'modal-qualification' : 'page-qualification'}
            value={form.qualification}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, qualification: e.target.value }))
            }
            className={`${inputBase} border-slate-300 focus:border-[#0B1F44]`}
          >
            {QUALIFICATIONS.map((q) => (
              <option key={q.value} value={q.value}>
                {lang === 'en' ? q.en : q.bn}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Course Selection */}
      <div>
        <label
          htmlFor={compact ? 'modal-course' : 'page-course'}
          className="block text-xs sm:text-sm font-bold text-[#0B1F44] mb-1.5"
        >
          {lang === 'en' ? 'Course Selection *' : 'কোর্স নির্বাচন করুন *'}
        </label>
        <select
          id={compact ? 'modal-course' : 'page-course'}
          value={form.course}
          onChange={(e) => setForm((prev) => ({ ...prev, course: e.target.value }))}
          className={`${inputBase} border-slate-300 focus:border-[#0B1F44]`}
        >
          {COURSES.map((course) => (
            <option key={course.id} value={course.title.en}>
              {lang === 'en'
                ? `${course.title.en} (${course.duration.en})`
                : `${course.title.bn} (${course.duration.bn})`}
            </option>
          ))}
        </select>
      </div>

      {/* Submit CTA */}
      <div className="pt-1">
        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-bold text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-lg transition-colors cursor-pointer shadow-xs"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          {lang === 'en'
            ? 'Generate WhatsApp Enquiry & Submit'
            : 'ভর্তির আবেদন তৈরি করুন ও হোয়াটসঅ্যাপে পাঠান'}
        </button>
        <p className="mt-2.5 text-center text-xs text-slate-500">
          {lang === 'en'
            ? `Admission Fee Only ₹100 · Direct WhatsApp response on ${INSTITUTE.primaryPhone}`
            : `ভর্তি ফি মাত্র ১০০ টাকা · সরাসরি হোয়াটসঅ্যাপ সহায়তা: ${INSTITUTE.primaryPhone}`}
        </p>
      </div>
    </form>
  );
};

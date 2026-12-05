export type Language = 'en' | 'bn';

export type CourseCategory =
  | 'all'
  | 'diploma'
  | 'accounting'
  | 'programming'
  | 'school'
  | 'vocational';

export interface CourseItem {
  id: string;
  code: string;
  title: { en: string; bn: string };
  category: Exclude<CourseCategory, 'all'>;
  duration: { en: string; bn: string };
  mode: { en: string; bn: string };
  summary: { en: string; bn: string };
  highlights: { en: string[]; bn: string[] };
  featured?: boolean;
  badgeText?: { en: string; bn: string };
}

export interface MentorItem {
  id: string;
  name: { en: string; bn: string };
  role: { en: string; bn: string };
  organization: { en: string; bn: string };
  experience: { en: string; bn: string };
  education: string;
  notable: { en: string; bn: string };
  distinction: { en: string; bn: string };
  photo: string;
  initials: string;
}

export interface CenterItem {
  id: string;
  name: { en: string; bn: string };
  tag?: { en: string; bn: string };
  address: { en: string; bn: string };
  district: { en: string; bn: string };
  phone: string;
  timings: { en: string; bn: string };
  mapsQuery: string;
  isMain?: boolean;
}

export interface HighlightItem {
  id: string;
  number: string;
  iconName: 'award' | 'shield' | 'laptop' | 'graduation' | 'mail' | 'wallet';
  title: { en: string; bn: string };
  description: { en: string; bn: string };
}

export const INSTITUTE = {
  nameEn: 'Vivekananda Shikshamandir',
  nameUpperEn: 'VIVEKANANDA SHIKSHAMANDIR',
  nameBn: 'বিবেকানন্দ শিক্ষামন্দির',
  subtitleEn: 'Computer Training Centre • Affiliated by All India Yuva Computer Saksharata Mission (AIYCSM)',
  subtitleBn: 'কম্পিউটার প্রশিক্ষণ কেন্দ্র • অল ইন্ডিয়া যুবা কম্পিউটার সাক্ষরতা মিশন (AIYCSM) অনুমোদিত',
  mottoEn: 'Learn Today... Build a Better Tomorrow...',
  mottoBn: 'আজ শিখুন... আগামীকালের উজ্জ্বল ভবিষ্যৎ গড়ুন...',
  primaryPhone: '7003440263',
  secondaryPhone: '8642895112',
  whatsappNumber: '917003440263',
  admissionFee: '₹100',
};

export const CATEGORY_TABS: { id: CourseCategory; label: { en: string; bn: string } }[] = [
  { id: 'all', label: { en: 'All Courses', bn: 'সকল কোর্স' } },
  { id: 'diploma', label: { en: 'Diploma & Degree', bn: 'ডিপ্লোমা ও সার্টিফিকেট' } },
  { id: 'accounting', label: { en: 'Accounting & Office', bn: 'অ্যাকাউন্টিং ও অফিস' } },
  { id: 'programming', label: { en: 'Programming & AI', bn: 'প্রোগ্রামিং ও AI' } },
  { id: 'school', label: { en: 'School & Tuition', bn: 'স্কুল ও টিউশন' } },
  { id: 'vocational', label: { en: 'Vocational', bn: 'ভোকেশনাল ও প্রশিক্ষণ' } },
];

export const HIGHLIGHTS: HighlightItem[] = [
  {
    id: 'expert-guidance',
    number: '01',
    iconName: 'award',
    title: {
      en: 'Expert Guidance',
      bn: 'অভিজ্ঞ শিক্ষকদের তত্ত্বাবধান',
    },
    description: {
      en: 'Operated by Ramakrishna Mission alumni, experienced school teachers, and senior IT professionals with years of classroom and industry mentorship.',
      bn: 'রামকৃষ্ণ মিশনের প্রাক্তন ছাত্র, অভিজ্ঞ স্কুল শিক্ষক এবং সিনিয়র আইটি প্রফেশনালদের সরাসরি পরিচালনায় প্রতিটি ক্লাস।',
    },
  },
  {
    id: 'govt-certification',
    number: '02',
    iconName: 'shield',
    title: {
      en: 'Govt. Approved Certification',
      bn: 'ভারত সরকার স্বীকৃত সার্টিফিকেট',
    },
    description: {
      en: 'Affiliated by AIYCSM. Certificates are valid across India for Railway, Office, School, and all State/Central Govt. & Private job examinations.',
      bn: 'AIYCSM অনুমোদিত সার্টিফিকেট রেলওয়ে, অফিস, স্কুল এবং সমস্ত রাজ্য ও কেন্দ্রীয় সরকারি ও বেসরকারি চাকরির পরীক্ষায় বৈধ।',
    },
  },
  {
    id: 'practical-flexible',
    number: '03',
    iconName: 'laptop',
    title: {
      en: '100% Practical & Flexible Timing',
      bn: '১০০% প্র্যাকটিক্যাল ও সুবিধাজনক সময়',
    },
    description: {
      en: 'Dedicated lab systems, separate batches, online support, and flexible schedules designed for students, job seekers, homemakers, and working professionals.',
      bn: 'আলাদা ব্যাচ, হাতে-কলমে কম্পিউটার ল্যাব, অনলাইন সাপোর্ট এবং ছাত্রছাত্রী, চাকরিপ্রার্থী, গৃহিণী ও কর্মজীবীদের জন্য উপযোগী সময়।',
    },
  },
  {
    id: 'post-madhyamik',
    number: '04',
    iconName: 'graduation',
    title: {
      en: 'Post-Madhyamik Special Batch',
      bn: 'মাধ্যমিক পরীক্ষার্থীদের বিশেষ ব্যাচ',
    },
    description: {
      en: 'Focused 3-month and 6-month basic-to-advanced computer courses during post-exam holidays to build a strong foundation for Class XI–XII and future careers.',
      bn: 'মাধ্যমিক পরীক্ষার পর ছুটির ৩ মাস ও ৬ মাসের বিশেষ বেসিক থেকে অ্যাডভান্সড কম্পিউটার কোর্স—ভবিষ্যৎ পড়াশোনার মজবুত ভিত্তি।',
    },
  },
  {
    id: 'home-delivery',
    number: '05',
    iconName: 'mail',
    title: {
      en: 'Home Delivery of Certificates',
      bn: 'ডাকযোগে সার্টিফিকেট হোম ডেলিভারি',
    },
    description: {
      en: 'Hard-copy verified certificates are securely dispatched directly to your home address via Indian Post or courier after successful examination.',
      bn: 'পরীক্ষা শেষে ভারত সরকার অনুমোদিত হার্ড-কপি সার্টিফিকেট ডাকযোগে বা কুরিয়ারের মাধ্যমে সরাসরি আপনার বাড়ির ঠিকানায় পাঠানো হয়।',
    },
  },
  {
    id: 'scholarships-fees',
    number: '06',
    iconName: 'wallet',
    title: {
      en: 'Scholarships & Low Fees',
      bn: 'স্বল্প ফি ও স্কলারশিপ সুবিধা',
    },
    description: {
      en: 'Start with just ₹100 admission fee and affordable monthly installments, with dedicated scholarship facilities for meritorious and deserving students.',
      bn: 'ভর্তি ফি মাত্র ১০০ টাকা এবং অত্যন্ত স্বল্প মাসিক ফিতে কম্পিউটার শেখার সুযোগ, সাথে মেধাবী ছাত্রছাত্রীদের জন্য স্কলারশিপ।',
    },
  },
];

export const COURSES: CourseItem[] = [
  // 1. Diploma & Certificate Courses
  {
    id: 'adca',
    code: 'ADCA',
    title: {
      en: 'Advance Diploma in Computer Application (ADCA)',
      bn: 'অ্যাডভান্সড ডিপ্লোমা ইন কম্পিউটার অ্যাপ্লিকেশন (ADCA)',
    },
    category: 'diploma',
    duration: { en: '12 Months', bn: '১২ মাস' },
    mode: { en: 'Offline / Hybrid · 100% Practical', bn: 'অফলাইন / হাইব্রিড · ১০০% প্র্যাকটিক্যাল' },
    summary: {
      en: 'Comprehensive 1-year career diploma covering MS Office, Tally Prime with GST, DTP, Internet, and Programming essentials.',
      bn: 'সরকারি ও বেসরকারি চাকরির জন্য সম্পূর্ণ ১ বছরের ডিপ্লোমা কোর্স—এমএস অফিস, ট্যালি প্রাইম (GST), ডিটিপি এবং প্রোগ্রামিং।',
    },
    highlights: {
      en: ['MS Office & Internet', 'Tally Prime with GST', 'DTP & Graphic Basics', 'AIYCSM Govt. Certificate'],
      bn: ['এমএস অফিস ও ইন্টারনেট', 'ট্যালি প্রাইম ও GST', 'ডিটিপি ও ডিজাইন', 'ভারত সরকার স্বীকৃত সার্টিফিকেট'],
    },
    featured: true,
    badgeText: { en: 'Most Popular', bn: 'সবচেয়ে জনপ্রিয়' },
  },
  {
    id: 'dca',
    code: 'DCA',
    title: {
      en: 'Diploma in Computer Application (DCA)',
      bn: 'ডিপ্লোমা ইন কম্পিউটার অ্যাপ্লিকেশন (DCA)',
    },
    category: 'diploma',
    duration: { en: '6 Months', bn: '৬ মাস' },
    mode: { en: 'Offline / Hybrid · 100% Practical', bn: 'অফলাইন / হাইব্রিড · ১০০% প্র্যাকটিক্যাল' },
    summary: {
      en: 'Essential 6-month foundation diploma widely required for Clerk, Railway, Panchayat, and office-level government jobs.',
      bn: 'রেলওয়ে, অফিস, স্কুল ও রাজ্য সরকারি চাকরির জন্য অপরিহার্য ৬ মাসের বেসিক থেকে ইন্টারমিডিয়েট ডিপ্লোমা কোর্স।',
    },
    highlights: {
      en: ['Computer Fundamentals & Windows', 'Word, Excel & PowerPoint', 'Internet & E-Governance', 'Govt. Job Valid Certificate'],
      bn: ['কম্পিউটার ফান্ডামেন্টালস', 'ওয়ার্ড, এক্সেল ও পাওয়ারপয়েন্ট', 'ইন্টারনেট ও অনলাইন পরিষেবা', 'সারা ভারতে বৈধ সার্টিফিকেট'],
    },
  },
  {
    id: 'adit-dit',
    code: 'ADIT / DIT',
    title: {
      en: 'Advance Diploma / Diploma in Information Technology',
      bn: 'অ্যাডভান্সড ডিপ্লোমা / ডিপ্লোমা ইন ইনফরমেশন টেকনোলজি',
    },
    category: 'diploma',
    duration: { en: '12 Months', bn: '১২ মাস' },
    mode: { en: 'Offline · Lab Intensive', bn: 'অফলাইন · সম্পূর্ণ প্র্যাকটিক্যাল' },
    summary: {
      en: 'In-depth IT curriculum blending office productivity, database management, web fundamentals, and programming logic.',
      bn: 'আধুনিক ইনফরমেশন টেকনোলজি, ডেটাবেস, ওয়েব ফান্ডামেন্টালস এবং প্রোগ্রামিং লজিকের পূর্ণাঙ্গ ১২ মাসের প্রশিক্ষণ।',
    },
    highlights: {
      en: ['Office Suite & DBMS', 'HTML, CSS & Web Basics', 'Programming Foundations', 'Project Submission'],
      bn: ['অফিস স্যুট ও ডেটাবেস', 'HTML, CSS ও ওয়েব বেসিক', 'প্রোগ্রামিং ফাউন্ডেশন', 'প্র্যাকটিক্যাল প্রজেক্ট'],
    },
  },
  {
    id: 'pgdca',
    code: 'PGDCA',
    title: {
      en: 'Post Graduate Diploma in Computer Application',
      bn: 'পোস্ট গ্র্যাজুয়েট ডিপ্লোমা ইন কম্পিউটার অ্যাপ্লিকেশন (PGDCA)',
    },
    category: 'diploma',
    duration: { en: '12 Months', bn: '১২ মাস' },
    mode: { en: 'Offline / Flexible Batch', bn: 'অফলাইন / সুবিধাজনক ব্যাচ' },
    summary: {
      en: 'Post-graduation level computer qualification for graduates targeting Group-B/C government posts, banking, and corporate IT roles.',
      bn: 'স্নাতক ছাত্রছাত্রীদের জন্য উচ্চতর কম্পিউটার ডিপ্লোমা—ব্যাংকিং, সরকারি পরীক্ষা ও কর্পোরেট আইটি চাকরির উপযোগী।',
    },
    highlights: {
      en: ['Advanced Office & DBMS', 'C / Python / Java Track', 'System Analysis & Web', 'AIYCSM Verified Marksheet'],
      bn: ['অ্যাডভান্সড অফিস ও DBMS', 'C / Python / Java প্রোগ্রামিং', 'সিস্টেম অ্যানালিসিস ও ওয়েব', 'ভেরিফায়েড মার্কশিট ও সার্টিফিকেট'],
    },
  },
  {
    id: 'cca-bcc-ccc',
    code: 'CCA / BCC / CCC',
    title: {
      en: 'Certificate / Basic Computer Course / CCC',
      bn: 'সার্টিফিকেট / বেসিক কম্পিউটার কোর্স (CCA / BCC / CCC)',
    },
    category: 'diploma',
    duration: { en: '3 – 6 Months', bn: '৩ – ৬ মাস' },
    mode: { en: 'Offline · Post-Madhyamik Friendly', bn: 'অফলাইন · মাধ্যমিক পরীক্ষার্থীদের জন্য আদর্শ' },
    summary: {
      en: 'Beginner-friendly digital literacy courses ideal for school students, Post-Madhyamik holiday batches, and first-time learners.',
      bn: 'নতুন শিক্ষার্থী ও মাধ্যমিক পরীক্ষার ছুটির ৩-৬ মাসের জন্য একদম গোড়া থেকে সহজ ভাষায় কম্পিউটার শেখার কোর্স।',
    },
    highlights: {
      en: ['Zero Prior Knowledge Needed', 'Digital Literacy & Typing', 'MS Office & Email Skills', 'Hard Copy Post Delivery Available'],
      bn: ['একদম শুরু থেকে শেখানো হয়', 'টাইপিং ও বেসিক অপারেশন', 'ওয়ার্ড, এক্সেল ও ই-মেইল', 'ডাকযোগে সার্টিফিকেট সুবিধা'],
    },
  },
  {
    id: 'cica-dica-doam',
    code: 'CICA / DICA / DOAM',
    title: {
      en: 'Diploma in Office Automation & Management',
      bn: 'ডিপ্লোমা ইন অফিস অটোমেশন ও ম্যানেজমেন্ট (CICA / DICA / DOAM)',
    },
    category: 'diploma',
    duration: { en: '6 – 12 Months', bn: '৬ – ১২ মাস' },
    mode: { en: 'Offline / Hybrid · Practical', bn: 'অফলাইন / হাইব্রিড · প্র্যাকটিক্যাল' },
    summary: {
      en: 'Job-focused office automation curriculum covering documentation, spreadsheet reporting, presentation design, and digital filing.',
      bn: 'আধুনিক অফিস পরিচালনার জন্য ডকুমেন্টেশন, স্প্রেডশিট রিপোর্টিং, প্রেজেন্টেশন এবং ডিজিটাল অফিস ম্যানেজমেন্ট।',
    },
    highlights: {
      en: ['Complete Office Automation', 'Official Letter & Report Drafting', 'Spreadsheet Formulas & Charts', 'AIYCSM Certified Diploma'],
      bn: ['সম্পূর্ণ অফিস অটোমেশন', 'অফিশিয়াল রিপোর্ট ও ডকুমেন্টেশন', 'এক্সেল ফর্মুলা ও চার্ট', 'AIYCSM অনুমোদিত ডিপ্লোমা'],
    },
  },

  // 2. Accounting & Corporate Office
  {
    id: 'tally-prime-gst',
    code: 'Tally Prime',
    title: {
      en: 'Tally Prime with GST (100% Job-Oriented)',
      bn: 'ট্যালি প্রাইম ও GST — বাংলা ও ইংরেজি মাধ্যমে (১০০% জব অরিয়েন্টেড)',
    },
    category: 'accounting',
    duration: { en: '6 Months', bn: '৬ মাস' },
    mode: { en: 'Offline / Online Support · Practical', bn: 'অফলাইন ও অনলাইন সাপোর্ট · ১০০% গ্যারান্টি' },
    summary: {
      en: 'Professional accounting mastery taught clearly in Bengali & English: Company Creation, Ledger, Voucher, Inventory, GST Billing, P&L, Balance Sheet & Interview Q&A.',
      bn: 'সম্পূর্ণ প্রফেশনাল লেভেল অ্যাকাউন্টিং: পরিচিতি ও ইনস্টলেশন, কোম্পানি ক্রিয়েশন, লেজার, ভাউচার, ইনভেন্টরি, GST বিলিং, P&L, ব্যালেন্স শিট এবং ইন্টারভিউ Q&A।',
    },
    highlights: {
      en: ['Company, Ledger & Group Creation', 'Voucher Entries & Inventory Stock', 'GST Billing, P&L & Balance Sheet', 'Practical Case Studies & Interview Q&A'],
      bn: ['কোম্পানি ও লেজার ক্রিয়েশন', 'ভাউচার এন্ট্রি ও স্টক ম্যানেজমেন্ট', 'GST বিলিং, P&L ও ব্যালেন্স শিট', 'প্র্যাকটিক্যাল উদাহরণ ও ইন্টারভিউ প্রস্তুতি'],
    },
    featured: true,
    badgeText: { en: '100% Job-Oriented', bn: '১০০% জব অরিয়েন্টেড' },
  },
  {
    id: 'cfa',
    code: 'CFA',
    title: {
      en: 'Certificate in Financial Accounting (CFA)',
      bn: 'সার্টিফিকেট ইন ফিন্যান্সিয়াল অ্যাকাউন্টিং (CFA)',
    },
    category: 'accounting',
    duration: { en: '6 Months', bn: '৬ মাস' },
    mode: { en: 'Offline · Practical Lab', bn: 'অফলাইন · প্র্যাকটিক্যাল ল্যাব' },
    summary: {
      en: 'Structured financial accounting certification covering double-entry bookkeeping, computerized accounts, taxation basics, and banking statements.',
      bn: 'ফিন্যান্সিয়াল অ্যাকাউন্টিং, বুককিপিং, কম্পিউটারাইজড হিসাবরক্ষণ, ট্যাক্সেশন এবং ব্যাংকিং স্টেটমেন্ট তৈরির পূর্ণাঙ্গ প্রশিক্ষণ।',
    },
    highlights: {
      en: ['Accounting Principles & Bookkeeping', 'Computerized Accounts & GST', 'Payroll & Banking Reconciliation', 'Govt. Approved Certificate'],
      bn: ['হিসাবশাস্ত্রের মূল নিয়ম ও বুককিপিং', 'কম্পিউটারাইজড অ্যাকাউন্টস ও GST', 'পেরোল ও ব্যাংক রিকনসিলিয়েশন', 'ভারত সরকার স্বীকৃত সার্টিফিকেট'],
    },
  },
  {
    id: 'dtp-graphic',
    code: 'DTP & Design',
    title: {
      en: 'DTP (Desktop Publishing) & Graphic Design',
      bn: 'ডিটিপি (DTP) ও সার্টিফিকেট ইন গ্রাফিক ডিজাইন',
    },
    category: 'accounting',
    duration: { en: '3 Months', bn: '৩ মাস' },
    mode: { en: 'Offline · Studio Practical', bn: 'অফলাইন · প্র্যাকটিক্যাল প্রজেক্ট' },
    summary: {
      en: 'Hands-on training in print design, Bengali/English typesetting, Photoshop, CorelDRAW, and PageMaker for publishing and creative studios.',
      bn: 'ফটোশপ, কোরেলড্র, পেজমেকার, বাংলা ও ইংরেজি টাইপসেটিং, ব্যানার, বই ও পোস্টার ডিজাইনের হাতে-কলমে প্রশিক্ষণ।',
    },
    highlights: {
      en: ['Photoshop & Image Retouching', 'CorelDRAW & Vector Layouts', 'Bengali & English DTP Typesetting', 'Portfolio Ready Designs'],
      bn: ['ফটোশপ ও ইমেজ এডিটিং', 'কোরেলড্র ও ভেক্টর ডিজাইন', 'বাংলা ও ইংরেজি ডিটিপি', 'প্রিন্ট ও ডিজিটাল ডিজাইন পোর্টফোলিও'],
    },
  },
  {
    id: 'ms-office-excel',
    code: 'Office & Excel',
    title: {
      en: 'MS Office & Advanced Excel',
      bn: 'এমএস অফিস (Word, Excel, PowerPoint) ও অ্যাডভান্সড এক্সেল',
    },
    category: 'accounting',
    duration: { en: '3 – 6 Months', bn: '৩ – ৬ মাস' },
    mode: { en: 'Offline / Weekend Batches', bn: 'অফলাইন / উইকেন্ড ব্যাচ' },
    summary: {
      en: 'Master corporate documentation, dynamic presentations, VLOOKUP/XLOOKUP, Pivot Tables, dashboards, and MIS reporting in Excel.',
      bn: 'কর্পোরেট ডকুমেন্টেশন, প্রেজেন্টেশন, VLOOKUP/XLOOKUP, পিভট টেবিল, ড্যাশবোর্ড এবং এমআইএস (MIS) রিপোর্টিং।',
    },
    highlights: {
      en: ['MS Word & PowerPoint Mastery', 'Advanced Formulas & Lookup Functions', 'Pivot Tables & MIS Dashboards', 'Real Corporate Datasets'],
      bn: ['ওয়ার্ড ও পাওয়ারপয়েন্ট এক্সপার্টাইজ', 'অ্যাডভান্সড ফর্মুলা ও লুকআপ', 'পিভট টেবিল ও MIS ড্যাশবোর্ড', 'বাস্তব অফিস ডেটা প্র্যাকটিস'],
    },
  },
  {
    id: 'data-entry-typing',
    code: 'DEO & Typing',
    title: {
      en: 'Data Entry Operator & Speed Typing Course',
      bn: 'ডেটা এন্ট্রি অপারেটর ও টাইপিং কোর্স',
    },
    category: 'accounting',
    duration: { en: '3 Months', bn: '৩ মাস' },
    mode: { en: 'Offline · Daily Typing Drill', bn: 'অফলাইন · প্রতিদিন টাইপিং প্র্যাকটিস' },
    summary: {
      en: 'Targeted speed-building (English & Bengali touch typing) and accuracy training tailored for SSC, WBPSC, Court, and DEO recruitment tests.',
      bn: 'WBPSC, SSC, কোর্ট ও ডেটা এন্ট্রি চাকরির পরীক্ষার জন্য বাংলা ও ইংরেজি স্পিড টাইপিং এবং নির্ভুল ডেটা এন্ট্রি প্রশিক্ষণ।',
    },
    highlights: {
      en: ['Touch Typing Speed Building', 'English & Bengali Typing Practice', 'Form Processing & Excel Entry', 'Exam-Simulated Speed Tests'],
      bn: ['টাচ টাইপিং ও স্পিড বৃদ্ধি', 'ইংরেজি ও বাংলা টাইপিং প্র্যাকটিস', 'অনলাইন ফর্ম ও ডেটা এন্ট্রি', 'পরীক্ষার মতো টাইপিং টেস্ট'],
    },
  },

  // 3. Programming, Web & Modern Tech
  {
    id: 'programming-languages',
    code: 'Coding Track',
    title: {
      en: 'Programming Languages: C, C++, Java, Python, HTML, DBMS',
      bn: 'প্রোগ্রামিং ল্যাঙ্গুয়েজ: C, C++, Java, Python, HTML ও DBMS',
    },
    category: 'programming',
    duration: { en: '6 – 12 Months', bn: '৬ – ১২ মাস' },
    mode: { en: 'Offline / Hybrid · Mentor-Led', bn: 'অফলাইন / হাইব্রিড · আইটি মেন্টর গাইডেড' },
    summary: {
      en: 'Strong algorithmic and software engineering fundamentals guided by senior IT mentors—ideal for school, BCA, B.Sc. CS, and B.Tech students.',
      bn: 'অভিজ্ঞ আইটি প্রফেশনালদের তত্ত্বাবধানে কোডিং ও অ্যালগরিদম শেখার কোর্স—স্কুল, BCA, B.Sc ও B.Tech ছাত্রছাত্রীদের জন্য।',
    },
    highlights: {
      en: ['C & C++ Problem Solving', 'Core Java & OOP Concepts', 'Python Scripting & Automation', 'SQL / DBMS & HTML Foundations'],
      bn: ['C ও C++ প্রবলেম সলভিং', 'Java ও অবজেক্ট ওরিয়েন্টেড কোডিং', 'Python স্ক্রিপ্টিং ও লজিক', 'SQL / DBMS ও HTML প্র্যাকটিক্যাল'],
    },
    featured: true,
    badgeText: { en: 'IT Mentor Led', bn: 'আইটি মেন্টর পরিচালিত' },
  },
  {
    id: 'web-development',
    code: 'Web Dev',
    title: {
      en: 'Website Designing & Web Development',
      bn: 'ওয়েবসাইট ডিজাইনিং ও ওয়েব ডেভেলপমেন্ট',
    },
    category: 'programming',
    duration: { en: '6 Months', bn: '৬ মাস' },
    mode: { en: 'Offline / Hybrid · Project Based', bn: 'অফলাইন / হাইব্রিড · প্রজেক্ট ভিত্তিক' },
    summary: {
      en: 'Build modern responsive websites from scratch using HTML5, CSS3, JavaScript, and dynamic backend fundamentals with live portfolio projects.',
      bn: 'HTML5, CSS3, JavaScript এবং আধুনিক ওয়েব প্রযুক্তি ব্যবহার করে সম্পূর্ণ প্রফেশনাল ওয়েবসাইট তৈরির হাতে-কলমে কোর্স।',
    },
    highlights: {
      en: ['HTML5, CSS3 & Responsive UI', 'Modern JavaScript Interactivity', 'Live Website Deployment', 'Freelancing & Job Guidance'],
      bn: ['HTML5, CSS3 ও রেসপন্সিভ ডিজাইন', 'JavaScript ইন্টারঅ্যাক্টিভিটি', 'লাইভ ওয়েবসাইট হোস্টিং', 'ফ্রিল্যান্সিং ও ক্যারিয়ার গাইডেন্স'],
    },
  },
  {
    id: 'ai-data-science',
    code: 'AI & Data',
    title: {
      en: 'AI and Data Science / Data Analytics with AI',
      bn: 'AI ও ডেটা সায়েন্স / ডেটা অ্যানালিটিক্স উইথ AI (প্রফেশনাল)',
    },
    category: 'programming',
    duration: { en: '6 – 12 Months', bn: '৬ – ১২ মাস' },
    mode: { en: 'Hybrid · Industry Mentorship', bn: 'হাইব্রিড · ইন্ডাস্ট্রি মেন্টরশিপ' },
    summary: {
      en: 'Professional-level curriculum mentored by a JP Morgan Chase Data Scientist & Cloud-Native Developer—Python, Data Analytics, Machine Learning & Modern AI workflows.',
      bn: 'JP Morgan Chase-এর ডেটা সায়েন্টিস্ট ও সিনিয়র আইটি ডেভেলপারদের সরাসরি গাইডেন্সে Python, ডেটা অ্যানালিটিক্স, মেশিন লার্নিং এবং আধুনিক AI।',
    },
    highlights: {
      en: ['Python for Data Analysis', 'Visualization & Statistical Modeling', 'Applied Machine Learning & AI Tools', 'Capstone Industry Project'],
      bn: ['ডেটা অ্যানালাইসিসের জন্য Python', 'ডেটা ভিজ্যুয়ালাইজেশন ও স্ট্যাটিসটিক্স', 'মেশিন লার্নিং ও আধুনিক AI টুলস', 'ইন্ডাস্ট্রি লেভেল ক্যাপস্টোন প্রজেক্ট'],
    },
    featured: true,
    badgeText: { en: 'Professional Level', bn: 'প্রফেশনাল লেভেল' },
  },
  {
    id: 'hardware-networking',
    code: 'Hardware',
    title: {
      en: 'Computer Hardware & Networking',
      bn: 'কম্পিউটার হার্ডওয়্যার ও নেটওয়ার্কিং',
    },
    category: 'programming',
    duration: { en: '6 Months', bn: '৬ মাস' },
    mode: { en: 'Offline · Hands-On Lab', bn: 'অফলাইন · হাতে-কলমে ল্যাব' },
    summary: {
      en: 'Practical technician training covering PC/laptop assembly, OS installation, troubleshooting, LAN setup, and router/network maintenance.',
      bn: 'পিসি ও ল্যাপটপ অ্যাসেম্বলি, অপারেটিং সিস্টেম ইনস্টলেশন, ট্রাবলশুটিং, ল্যান সেটআপ ও নেটওয়ার্ক রক্ষণাবেক্ষণ।',
    },
    highlights: {
      en: ['PC Assembly & Diagnostics', 'OS Installation & System Security', 'LAN / Wi-Fi Network Setup', 'Self-Employment & IT Support Ready'],
      bn: ['পিসি অ্যাসেম্বলি ও রিপেয়ারিং', 'OS ইনস্টলেশন ও সিকিউরিটি', 'ল্যান ও ওয়াই-ফাই নেটওয়ার্কিং', 'আইটি সাপোর্ট ও স্বনির্ভরতার সুযোগ'],
    },
  },

  // 4. School Level & Academic Tuition
  {
    id: 'school-computer-2-10',
    code: 'Class 2–10',
    title: {
      en: 'School Computer Courses (Class 2 to 10 — All Boards)',
      bn: 'স্কুল কম্পিউটার কোর্স (দ্বিতীয় থেকে দশম শ্রেণী — সকল বোর্ড)',
    },
    category: 'school',
    duration: { en: 'Annual / Monthly Batches', bn: 'বার্ষিক / মাসিক ব্যাচ' },
    mode: { en: 'Offline · ICSE / CBSE / WB Board', bn: 'অফলাইন · ICSE / CBSE / WB বোর্ড' },
    summary: {
      en: 'Board-aligned computer education with practical lab work AND Govt. approved certificates alongside school syllabus mastery.',
      bn: 'এবার থেকে শুধু স্কুল কম্পিউটার শেখা নয়—সিলেবাস অনুযায়ী প্র্যাকটিক্যাল শিক্ষার পাশাপাশি ভারত সরকার অনুমোদিত সার্টিফিকেটও পান।',
    },
    highlights: {
      en: ['ICSE, CBSE & WBBSE Syllabus', 'Java / Python / Scratch / Office', 'Practical Exam Preparation', 'Separate Age-Wise Batches'],
      bn: ['ICSE, CBSE ও WBBSE সিলেবাস', 'Java / Python / অফিস প্র্যাকটিক্যাল', 'স্কুল পরীক্ষার সম্পূর্ণ প্রস্তুতি', 'বয়স অনুযায়ী আলাদা ব্যাচ'],
    },
  },
  {
    id: 'class-11-12-cs',
    code: 'Class XI–XII',
    title: {
      en: 'Class XI & XII Computer Science & Computer Application',
      bn: 'একাদশ ও দ্বাদশ শ্রেণী — কম্পিউটার সায়েন্স ও অ্যাপ্লিকেশন',
    },
    category: 'school',
    duration: { en: 'Academic Session', bn: 'পূর্ণাঙ্গ শিক্ষাবর্ষ' },
    mode: { en: 'Offline · All Boards (HS / ISC / CBSE)', bn: 'অফলাইন · সকল বোর্ড (HS / ISC / CBSE)' },
    summary: {
      en: 'High-scoring board guidance led by a 10-year experienced school teacher & author of DIGITECH & SCHOOL COMPUTER—covering theory, coding labs, and mock tests.',
      bn: 'অভিজ্ঞ স্কুল শিক্ষক ও পাঠ্যবই লেখকের তত্ত্বাবধানে উচ্চমাধ্যমিক, ISC ও CBSE কম্পিউটার সায়েন্স ও অ্যাপ্লিকেশনের সেরা প্রস্তুতি।',
    },
    highlights: {
      en: ['Python, Java, C++ & SQL Practical', 'Digital Logic & Networking Mastery', 'Chapter-wise Notes & Mock Tests', '100% Practical Lab Support'],
      bn: ['Python, Java, C++ ও SQL ল্যাব', 'ডিজিটাল লজিক ও নেটওয়ার্কিং', 'অধ্যায়ভিত্তিক নোটস ও মক টেস্ট', '১০০% প্র্যাকটিক্যাল ল্যাব সুবিধা'],
    },
  },
  {
    id: 'academic-tuition-2-12',
    code: 'Tuition',
    title: {
      en: 'Academic Tuition (Class 2 to 12 — All Boards)',
      bn: 'একাডেমিক টিউশন (দ্বিতীয় থেকে দ্বাদশ শ্রেণী — সকল বোর্ড)',
    },
    category: 'school',
    duration: { en: 'Monthly / Year-Round', bn: 'মাসিক / সারা বছর' },
    mode: { en: 'Offline · ICSE / CBSE / WB Board', bn: 'অফলাইন · ICSE / CBSE / WB বোর্ড' },
    summary: {
      en: 'Disciplined, concept-first academic coaching guided by Ramakrishna Mission alumni and dedicated teachers with regular parent progress updates.',
      bn: 'রামকৃষ্ণ মিশনের প্রাক্তন ছাত্র ও অভিজ্ঞ শিক্ষকমণ্ডলীর পরিচালনায় নিয়মিত পরীক্ষা ও যত্নসহকারে একাডেমিক টিউশন।',
    },
    highlights: {
      en: ['Small Personal Attention Batches', 'Weekly Assessments & Doubt Clearing', 'ICSE, CBSE & West Bengal Board', 'Value-Based Disciplined Environment'],
      bn: ['ছোট ব্যাচে ব্যক্তিগত যত্ন', 'সাপ্তাহিক পরীক্ষা ও ডাউট ক্লিয়ারিং', 'ICSE, CBSE ও পশ্চিমবঙ্গ বোর্ড', 'শৃঙ্খলাবদ্ধ শিক্ষার পরিবেশ'],
    },
  },

  // 5. Vocational & Teacher Training
  {
    id: 'computer-teacher-training',
    code: 'CTTC',
    title: {
      en: 'Computer Teacher Training Course',
      bn: 'কম্পিউটার টিচার ট্রেনিং কোর্স',
    },
    category: 'vocational',
    duration: { en: '12 Months', bn: '১২ মাস' },
    mode: { en: 'Offline / Hybrid · Certification', bn: 'অফলাইন / হাইব্রিড · সার্টিফিকেশন' },
    summary: {
      en: 'Prepare for school and institute computer teaching careers with complete technical syllabus mastery, lesson planning, and lab pedagogy.',
      bn: 'স্কুল ও প্রশিক্ষণ কেন্দ্রে কম্পিউটার শিক্ষক হিসেবে ক্যারিয়ার গড়ার জন্য আধুনিক টেকনিক্যাল ও টিচিং ট্রেনিং কোর্স।',
    },
    highlights: {
      en: ['Complete Technical Curriculum', 'Classroom & Lab Teaching Methods', 'Lesson Plan & Assessment Skills', 'AIYCSM Recognized Certificate'],
      bn: ['সম্পূর্ণ কম্পিউটার কারিকুলাম', 'ক্লাসরুম ও ল্যাব পরিচালনার কৌশল', 'লেসন প্ল্যান ও মূল্যায়ন পদ্ধতি', 'AIYCSM স্বীকৃত সার্টিফিকেট'],
    },
  },
  {
    id: 'electrician-course',
    code: 'Vocational',
    title: {
      en: 'Electrician Course (Vocational Training)',
      bn: 'ইলেকট্রিশিয়ান কোর্স (ভোকেশনাল প্রশিক্ষণ)',
    },
    category: 'vocational',
    duration: { en: '6 – 12 Months', bn: '৬ – ১২ মাস' },
    mode: { en: 'Offline · Practical Workshop', bn: 'অফলাইন · প্র্যাকটিক্যাল ওয়ার্কশপ' },
    summary: {
      en: 'Skill-based electrical installation, domestic & commercial wiring, safety protocols, and maintenance training for technical jobs and self-employment.',
      bn: 'গৃহস্থালি ও বাণিজ্যিক ওয়্যারিং, ইলেকট্রিক্যাল সেফটি, মোটর ও অ্যাপ্লায়েন্স মেরামতের হাতে-কলমে ভোকেশনাল প্রশিক্ষণ।',
    },
    highlights: {
      en: ['Domestic & Commercial Wiring', 'Electrical Safety & Fault Finding', 'Appliance & Panel Maintenance', 'Vocational Certification'],
      bn: ['ডোমেস্টিক ও কমার্শিয়াল ওয়্যারিং', 'সেফটি প্রোটোকল ও ফল্ট ফাইন্ডিং', 'ইলেকট্রিক্যাল প্যানেল রক্ষণাবেক্ষণ', 'ভোকেশনাল সার্টিফিকেট'],
    },
  },
];

export const MENTORS: MentorItem[] = [
  {
    id: 'subhankar-ghosh',
    name: { en: 'Subhankar Ghosh', bn: 'শুভঙ্কর ঘোষ' },
    role: {
      en: 'Lead Faculty & Academic Author',
      bn: 'প্রধান শিক্ষকমণ্ডলী ও পাঠ্যপুস্তক লেখক',
    },
    organization: {
      en: 'Assistant Teacher, Sree Ramkrishna SishuTirtha High School',
      bn: 'সহকারী শিক্ষক, শ্রী রামকৃষ্ণ শিশুতীর্থ উচ্চ বিদ্যালয়',
    },
    experience: {
      en: '10 Yrs Experienced Teacher',
      bn: '১০ বছরের অভিজ্ঞ শিক্ষক',
    },
    education: 'B.Sc., M.Sc., Spl. B.Ed.',
    notable: {
      en: 'Author – DIGITECH & SCHOOL COMPUTER',
      bn: 'লেখক – DIGITECH ও SCHOOL COMPUTER',
    },
    distinction: {
      en: '1st Class All Through',
      bn: 'সর্বস্তরে প্রথম শ্রেণী (1st Class All Through)',
    },
    photo: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_11.26.19_AM_c6190d88.jpeg',
    initials: 'SG',
  },
  {
    id: 'mridul-gain',
    name: { en: 'Mridul Gain', bn: 'মৃদুল গাইন' },
    role: {
      en: 'Cloud-Native App Developer',
      bn: 'ক্লাউড-নেটিভ অ্যাপ ডেভেলপার',
    },
    organization: {
      en: 'SMTS @ Platform9',
      bn: 'SMTS @ Platform9',
    },
    experience: {
      en: '8 Yrs Experienced IT Professional',
      bn: '৮ বছরের অভিজ্ঞ আইটি প্রফেশনাল',
    },
    education: 'B.Sc., MCA (HCU)',
    notable: {
      en: 'Programming, Web & Cloud Architecture Mentor',
      bn: 'প্রোগ্রামিং, ওয়েব ও ক্লাউড আর্কিটেকচার মেন্টর',
    },
    distinction: {
      en: '1st Class All Through',
      bn: 'সর্বস্তরে প্রথম শ্রেণী (1st Class All Through)',
    },
    photo: '/assets/extracted/mentor_mridul.jpg',
    initials: 'MG',
  },
  {
    id: 'abhinandan-roy',
    name: { en: 'Abhinandan Roy', bn: 'অভিনন্দন রায়' },
    role: {
      en: 'Credit Risk Data Scientist',
      bn: 'ক্রেডিট রিস্ক ডেটা সায়েন্টিস্ট',
    },
    organization: {
      en: 'JP Morgan Chase',
      bn: 'JP Morgan Chase',
    },
    experience: {
      en: '8 Yrs Experienced IT Professional',
      bn: '৮ বছরের অভিজ্ঞ আইটি প্রফেশনাল',
    },
    education: 'B.Sc., MCA (JU)',
    notable: {
      en: 'AI, Data Science & Analytics Mentor',
      bn: 'AI, ডেটা সায়েন্স ও অ্যানালিটিক্স মেন্টর',
    },
    distinction: {
      en: '1st Class All Through',
      bn: 'সর্বস্তরে প্রথম শ্রেণী (1st Class All Through)',
    },
    photo: '/assets/extracted/mentor_abhinandan.jpg',
    initials: 'AR',
  },
];

export const CENTERS: CenterItem[] = [
  {
    id: 'maslandapur',
    name: { en: 'Maslandapur (Main Center)', bn: 'মছলন্দপুর (প্রধান কেন্দ্র)' },
    tag: { en: 'Main Center', bn: 'প্রধান কেন্দ্র' },
    address: {
      en: 'Ram Sita Pally, Tetulia Road, Maslandapur, West Bengal',
      bn: 'রাম সীতা পল্লী, তেঁতুলিয়া রোড, মছলন্দপুর, পশ্চিমবঙ্গ',
    },
    district: { en: 'North 24 Parganas', bn: 'উত্তর ২৪ পরগনা' },
    phone: '7003440263 / 8642895112',
    timings: { en: 'Mon – Sun · 8:00 AM – 8:00 PM', bn: 'সোম – রবি · সকাল ৮:০০ – রাত ৮:০০' },
    mapsQuery: 'Ram Sita Pally, Tetulia Road, Maslandapur, West Bengal',
    isMain: true,
  },
  {
    id: 'dankuni',
    name: { en: 'Dankuni', bn: 'ডানকুনি' },
    tag: { en: 'Branch Center', bn: 'শাখা কেন্দ্র' },
    address: {
      en: 'Rabindra Nagar, Dankuni, West Bengal',
      bn: 'রবীন্দ্র নগর, ডানকুনি, পশ্চিমবঙ্গ',
    },
    district: { en: 'Hooghly', bn: 'হুগলি' },
    phone: '7003440263 / 8642895112',
    timings: { en: 'Mon – Sun · Flexible Batches', bn: 'সোম – রবি · সুবিধাজনক ব্যাচ' },
    mapsQuery: 'Rabindra Nagar, Dankuni, West Bengal',
  },
  {
    id: 'dumdum-cantt',
    name: { en: 'Dumdum Cantt', bn: 'দমদম ক্যান্টনমেন্ট' },
    tag: { en: 'Branch Center', bn: 'শাখা কেন্দ্র' },
    address: {
      en: 'Subhash Nagar, Dumdum Cantt, Kolkata, West Bengal',
      bn: 'সুভাষ নগর, দমদম ক্যান্টনমেন্ট, কলকাতা, পশ্চিমবঙ্গ',
    },
    district: { en: 'Kolkata · North 24 Parganas', bn: 'কলকাতা · উত্তর ২৪ পরগনা' },
    phone: '7003440263 / 8642895112',
    timings: { en: 'Mon – Sun · Flexible Batches', bn: 'সোম – রবি · সুবিধাজনক ব্যাচ' },
    mapsQuery: 'Subhash Nagar, Dumdum Cantt, Kolkata, West Bengal',
  },
  {
    id: 'belgharia',
    name: { en: 'Belgharia', bn: 'বেলঘরিয়া' },
    tag: { en: 'Branch Center', bn: 'শাখা কেন্দ্র' },
    address: {
      en: 'Near Railway Station, Belgharia, Kolkata, West Bengal',
      bn: 'রেলওয়ে স্টেশনের কাছে, বেলঘরিয়া, কলকাতা, পশ্চিমবঙ্গ',
    },
    district: { en: 'Kolkata · North 24 Parganas', bn: 'কলকাতা · উত্তর ২৪ পরগনা' },
    phone: '7003440263 / 8642895112',
    timings: { en: 'Mon – Sun · Flexible Batches', bn: 'সোম – রবি · সুবিধাজনক ব্যাচ' },
    mapsQuery: 'Belgharia Railway Station, Belgharia, West Bengal',
  },
];

export const QUALIFICATIONS = [
  { value: 'Class 2 - 8', en: 'School Student (Class 2 – 8)', bn: 'স্কুল ছাত্রছাত্রী (দ্বিতীয় – অষ্টম শ্রেণী)' },
  { value: 'Class 9 - 10 / Madhyamik', en: 'Class 9 – 10 / Madhyamik Candidate', bn: 'নবম – দশম / মাধ্যমিক পরীক্ষার্থী' },
  { value: 'Class 11 - 12 / HS', en: 'Class 11 – 12 (HS / ISC / CBSE)', bn: 'একাদশ – দ্বাদশ (উচ্চমাধ্যমিক / ISC / CBSE)' },
  { value: 'College / Graduate', en: 'College Student / Graduate', bn: 'কলেজ ছাত্রছাত্রী / স্নাতক' },
  { value: 'Job Seeker', en: 'Govt. / Private Job Seeker', bn: 'সরকারি / বেসরকারি চাকরিপ্রার্থী' },
  { value: 'Working / Homemaker', en: 'Working Professional / Homemaker', bn: 'কর্মজীবী / গৃহিণী' },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${INSTITUTE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

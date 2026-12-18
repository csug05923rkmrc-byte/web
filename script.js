/* ==========================================================================
   Vivekananda Shikshamandir — Standard Vanilla JavaScript
   Works directly in all modern browsers via file:// or any web server.
   ========================================================================== */
(function () {
  'use strict';

  var INSTITUTE = {
    nameEn: 'Vivekananda Shikshamandir',
    nameUpperEn: 'VIVEKANANDA SHIKSHAMANDIR',
    nameBn: 'বিবেকানন্দ শিক্ষামন্দির',
    primaryPhone: '7003440263',
    secondaryPhone: '8642895112',
    whatsappNumber: '917003440263',
  };

  /* ------------------------------------------------------------------------
     Google Form Auto-Submission Configuration
     To auto-submit student enquiries to your Google Form when
     "Generate WhatsApp Enquiry & Submit" is clicked:
       1. Open your Google Form -> Get pre-filled link -> copy the formResponse
          action URL (replace '/viewform' with '/formResponse').
       2. Paste each input field's 'entry.XXXXXXXXX' ID below.
     ------------------------------------------------------------------------ */
  var GOOGLE_FORM_CONFIG = {
    formResponseUrl: '',
    fields: {
      studentName: '',
      phone: '',
      center: '',
      qualification: '',
      course: '',
    },
  };

  /* ------------------------------------------------------------------------
     Post-Madhyamik Mock Test & Admission Form Backend Config
     NOTE on Passport Size Photo:
       - Google Forms /formResponse CANNOT accept binary file uploads directly
         without a logged-in Google account on docs.google.com.
       - To save BOTH the text fields AND the Passport Photo directly to
         Google Sheets + Google Drive, deploy a Google Apps Script Web App
         and paste its URL into `appsScriptWebAppUrl`.
       - Alternatively, paste a Google Form `/formResponse` URL + `entry.*`
         IDs below to log the 5 text fields automatically (while the photo
         is previewed and attached via WhatsApp).
     ------------------------------------------------------------------------ */
  var MADHYAMIK_FORM_CONFIG = {
    appsScriptWebAppUrl: '',
    googleFormResponseUrl: '',
    fields: {
      studentName: '',
      guardianName: '',
      madhyamikYear: '',
      annualIncome: '',
      whatsapp: '',
    },
  };

  var I18N = {
    en: {
      brandName: 'VIVEKANANDA SHIKSHAMANDIR',
      brandSub: 'Computer Training Centre · AIYCSM Affiliated',
      navHome: 'Home',
      navAbout: 'About Us',
      navCourses: 'Courses',
      navMentors: 'Mentors',
      navCenters: 'Centers',
      navContact: 'Contact',
      applyNow: 'Apply Now',
      mobileCall: 'Call 7003440263',
      mobileApply: 'Apply Now (Admission Fee ₹100)',
      ribbonStatus: 'Admission Going On (ভর্তি চলছে!) · Tally with GST Starting From January (জানুয়ারি থেকে শুরু)',
      ribbonFee: 'Admission Fee Only ₹100 (ভর্তি ফি মাত্র ১০০ টাকা)',
      ribbonCta: 'Register Online →',
      heroKicker: 'Affiliated by All India Yuva Computer Saksharata Mission (AIYCSM) · West Bengal',
      heroHeadlineMain: 'Build Your Career with Computer Education',
      heroSubtext:
        'Welcome to Vivekananda Shikshamandir (বিবেকানন্দ শিক্ষামন্দির) — operated by Ramakrishna Mission alumni, experienced school teachers, and senior IT professionals. Gain 100% practical computer skills with Govt. Approved Certificates valid across India for Government & Private jobs.',
      heroCtaCourses: 'Explore Courses',
      heroCtaWa: 'WhatsApp Enquiry',
      heroCtaApply: 'Online Admission',
      heroJanTag: 'NEW BATCH · STARTING FROM JANUARY',
      heroJanText:
        'Tally Prime with GST (বাংলা ভাষায় · 6 Months Job-Oriented Course) — New batch starting from January! Limited 50 seats.',
      heroJanBtn: 'Book January Seat →',
      heroProof1: '4 Centers in West Bengal (Main: Maslandapur)',
      heroProof2: 'Class 2 to Job-Oriented Diplomas',
      heroProof3: 'Helpline: 7003440263 / 8642895112',
      heroLabKicker: 'Hands-On Practical Lab',
      heroLabBranches: 'Maslandapur (Main Center) · Dankuni · Dumdum Cantt · Belgharia',
      statFee: 'Admission Fee',
      statCourses: 'Career Courses',
      statPractical: 'Practical Lab',
      trust1Title: 'Govt. Approved Certificate',
      trust1Sub: 'Affiliated by AIYCSM · All India Valid',
      trust2Title: '100% Practical Training',
      trust2Sub: 'Individual PCs & Separate Batches',
      trust3Title: 'Affordable Fees & Scholarship',
      trust3Sub: 'Admission Fee Only ₹100',
      trust4Title: 'Hard Copy Certificate Delivery',
      trust4Sub: 'Sent directly to your home by Post',
      aboutKicker: 'Why Choose Vivekananda Shikshamandir',
      aboutTitle: 'Academic Discipline Meets Job-Ready Practical Computer Training',
      aboutSub:
        'From Class 2 school students to Post-Madhyamik learners, college graduates, homemakers, and job seekers — every batch is designed for real skill mastery and nationwide certificate recognition.',
      madhyamikKicker: 'Post-Madhyamik Special Batch · 3 & 6 Months',
      madhyamikTitle: 'Turn Post-Exam Holidays into a Certified Computer Advantage',
      madhyamikDesc:
        'Build essential MS Office, Internet, Typing & foundational IT skills with an AIYCSM Govt. Approved Certificate that supports Class XI–XII studies and future exams.',
      madhyamikBtn: 'Register for Mock Test & Seat',
      certKicker: 'AIYCSM Affiliation · Certificate Home Delivery',
      certTitle: 'Need a Valid Computer Certificate for Govt. or Private Jobs?',
      certDesc:
        'Already know computers or enrolling fresh? Complete your structured assessment at Vivekananda Shikshamandir and receive your Govt. approved hard-copy certificate delivered safely to your home address by Post.',
      certBtn: 'Certificate Verification Details',
      certValid: 'Valid Across India',
      coursesKicker: 'Interactive Course Catalog · AIYCSM Certified',
      coursesTitle: 'Courses Designed for School Excellence, Govt. Exams & IT Careers',
      searchPlaceholder: 'Search ADCA, Tally, Python, Class 12...',
      emptyCoursesTitle: 'No matching courses found.',
      emptyCoursesDesc: 'Try clearing your search or selecting All Courses.',
      emptyCoursesBtn: 'Show All Courses',
      mentorsKicker: 'Our Mentors & Lead Faculty',
      mentorsTitle: 'Learn Directly from Experienced Teachers & Industry IT Professionals',
      mentorsSub:
        'Vivekananda Shikshamandir is guided by dedicated educators and senior technologists who combine strong academic fundamentals with real-world corporate expertise.',
      centersKicker: 'Our Centers · Main Center: Maslandapur',
      centersTitle: 'Visit Your Nearest Vivekananda Shikshamandir Center',
      centersSub:
        'Headquartered at Maslandapur (Main Center) with 3 branches across Dankuni, Dumdum Cantt, and Belgharia. All centers offer standardized AIYCSM curriculum, dedicated practical lab hours, and direct mentor support.',
      contactKicker: 'Admission Going On · Limited Seats',
      contactHeading: 'Start Your Journey at Vivekananda Shikshamandir',
      contactLead:
        'Fill in the quick enquiry form to generate a ready-to-send WhatsApp application, or call our admission desk directly for batch timings and scholarship eligibility.',
      contactCheck1: 'Admission Fee Only ₹100 (ভর্তি ফি মাত্র ১০০ টাকা)',
      contactCheck2: 'All India Yuva Computer Saksharata Mission (AIYCSM) Certificate',
      contactCheck3: 'Hard Copy Certificate Home Delivery Available by Post',
      contactCheck4: 'Tally with GST (বাংলা ভাষায়) New Batch Starting From January',
      helplineLabel: 'Call & WhatsApp Helpline',
      mainCenterLabel: 'Main Center (Maslandapur)',
      mainCenterAddr: 'Ram Sita Pally, Tetulia Road, Maslandapur, West Bengal',
      mainCenterMapLink: 'View Exact Location on Google Maps',
      contactWaDirect: 'Chat Directly on WhatsApp',
      formTitle: 'Online Registration / Quick Enquiry',
      formSub: 'Select your preferred branch and course to get instant batch & fee guidance.',
      officialDesk: 'Official Desk',
      footerMotto: 'Learn Today... Build a Better Tomorrow...',
      footerAbout:
        'Computer Training Centre & Academic Coaching operated by Ramakrishna Mission alumni, experienced school teachers, and IT professionals. Affiliated by All India Yuva Computer Saksharata Mission (AIYCSM).',
      footerCallNote: 'Call & WhatsApp available on 7003440263 / 8642895112',
      footerQuickLinks: 'Quick Links',
      flCourses: 'Explore All Courses',
      flMentors: 'Our Mentors & Faculty',
      flCenters: 'Our 4 Center Locations',
      flCert: 'Certificate Verification Info',
      flPolicy: 'Admission Policy (₹100 Fee)',
      flRegister: 'Online Registration Form',
      footerBranchesTitle: 'Branch Locations',
      footerAffil: 'Affiliated by All India Yuva Computer Saksharata Mission (AIYCSM)',
      floatWa: 'WhatsApp Us',
      mobBarCall: 'Call Now',
      mobBarWa: 'WhatsApp Chat',
      viewOffersBtn: 'View Latest Notices / Offers',
      promoKicker: 'VIVEKANANDA SHIKSHAMANDIR · LATEST NOTICES & OFFERS',
      promoEnquireWa: 'Enquire Now (WhatsApp)',
      promoCallBtn: 'Call: 7003440263',
      janUrgentBadge: 'STARTING FROM JANUARY · আগামী জানুয়ারি থেকে শুরু',
      janDurationBadge: '6 Months Course · বাংলা ভাষায় · 100% Job-Oriented',
      janBatchTitle: 'Tally Prime with GST (বাংলা ভাষায়) — New Batch Starting From January',
      janBatchDesc:
        'New batch starting from January! Master practical accounting from scratch in simple Bengali & English: Company Creation, Ledger, Voucher Entries, Inventory & Stock Management, GST Billing, P&L, Balance Sheet & Interview Q&A with Govt. Approved Certificate.',
      janPoint1: 'New Batch Starting From January (Limited 50 Seats)',
      janPoint2: 'Govt. Approved Certificate & Career / Job Support',
      janPoint3: 'Practical Examples, GST Billing & Interview Q&A',
      janBookBtn: 'Book January Tally Batch',
      janWaBtn: 'WhatsApp for Jan Batch',
      madhFormKicker: 'Post-Madhyamik Mock Test & Scholarship Admission · Maslandapur',
      madhFormHeading: 'Register for Post-Madhyamik Computer Mock Test & Admission',
      madhFormSub:
        'Use the days after your Madhyamik exam productively with practical computer training. Appear for the Sunday Mock Test (Syllabus: Math & G.I.) to win up to 100% Free Course Scholarship.',
      madhExamTag: 'MOCK TEST · SUNDAY AFTER MADHYAMIK EXAM',
      madhSyllabusTag: 'Syllabus: Math & G.I.',
      madhRank1: '1st Student',
      madhPrize1: '100% Free Course',
      madhRank2: '2nd Student',
      madhPrize2: '50% Fee Discount',
      madhRank3: '3rd Student',
      madhPrize3: '25% Fee Discount',
      madhRank4: 'All Participants',
      madhPrize4: '10% Fee Discount',
      madhVenueNote:
        'Maslandapur, Ram Sita Pally - 743289 · Taught by Ramakrishna Mission Alumni (100% Practical) · Govt. Approved AIYCSM Certificate',
      madhPanelTitle: 'Post-Madhyamik Mock Test & Admission Form',
      madhPanelSub: 'Fill in all required details and upload a passport-size photo to register.',
      madhLimitedSeats: 'Limited Seats',
    },
    bn: {
      brandName: 'বিবেকানন্দ শিক্ষামন্দির',
      brandSub: 'কম্পিউটার প্রশিক্ষণ কেন্দ্র · AIYCSM অনুমোদিত',
      navHome: 'হোম',
      navAbout: 'আমাদের সম্পর্কে',
      navCourses: 'কোর্সসমূহ',
      navMentors: 'শিক্ষকমণ্ডলী',
      navCenters: 'শাখাসমূহ',
      navContact: 'যোগাযোগ',
      applyNow: 'এখনই ভর্তি হোন',
      mobileCall: 'কল করুন: 7003440263',
      mobileApply: 'এখনই ভর্তি হোন (ভর্তি ফি মাত্র ১০০ টাকা)',
      ribbonStatus: 'ভর্তি চলছে! আগামী জানুয়ারি থেকে Tally with GST নতুন ব্যাচ শুরু',
      ribbonFee: 'ভর্তি ফি মাত্র ১০০ টাকা • সীমিত আসন',
      ribbonCta: 'অনলাইনে রেজিস্ট্রেশন করুন →',
      heroKicker: 'অল ইন্ডিয়া যুবা কম্পিউটার সাক্ষরতা মিশন (AIYCSM) অনুমোদিত · পশ্চিমবঙ্গ',
      heroHeadlineMain: 'কম্পিউটার শিক্ষায় গড়ুন আপনার উজ্জ্বল ক্যারিয়ার',
      heroSubtext:
        'বিবেকানন্দ শিক্ষামন্দির — রামকৃষ্ণ মিশনের প্রাক্তন ছাত্র, অভিজ্ঞ স্কুল শিক্ষক ও সিনিয়র আইটি প্রফেশনালদের দ্বারা পরিচালিত কম্পিউটার প্রশিক্ষণ কেন্দ্র। ১০০% প্র্যাকটিক্যাল ক্লাস এবং ভারত সরকার অনুমোদিত সার্টিফিকেট যা সারা ভারতে সরকারি ও বেসরকারি চাকরির পরীক্ষায় বৈধ।',
      heroCtaCourses: 'সকল কোর্স দেখুন',
      heroCtaWa: 'হোয়াটসঅ্যাপে যোগাযোগ',
      heroCtaApply: 'অনলাইন ভর্তি ফর্ম',
      heroJanTag: 'নতুন ব্যাচ · আগামী জানুয়ারি থেকে শুরু',
      heroJanText:
        'Tally Prime with GST (বাংলা ভাষায় · ৬ মাসের জব-অরিয়েন্টেড কোর্স) আগামী জানুয়ারি থেকে শুরু হচ্ছে! সীমিত ৫০টি আসন।',
      heroJanBtn: 'জানুয়ারি ব্যাচে আসন বুক করুন →',
      heroProof1: 'পশ্চিমবঙ্গের ৪টি কেন্দ্র (প্রধান কেন্দ্র: মছলন্দপুর)',
      heroProof2: 'দ্বিতীয় শ্রেণী থেকে চাকরি-মুখী ডিপ্লোমা',
      heroProof3: 'হেল্পলাইন: 7003440263 / 8642895112',
      heroLabKicker: 'আধুনিক প্র্যাকটিক্যাল কম্পিউটার ল্যাব',
      heroLabBranches: 'মছলন্দপুর (প্রধান কেন্দ্র) · ডানকুনি · দমদম ক্যান্ট · বেলঘরিয়া',
      statFee: 'মাত্র ভর্তি ফি',
      statCourses: 'চাকরিমুখী কোর্স',
      statPractical: 'প্র্যাকটিক্যাল ক্লাস',
      trust1Title: 'ভারত সরকার স্বীকৃত সার্টিফিকেট',
      trust1Sub: 'AIYCSM অনুমোদিত · সারা ভারতে বৈধ',
      trust2Title: '১০০% প্র্যাকটিক্যাল ক্লাস',
      trust2Sub: 'প্রতিটি ছাত্রের জন্য আধুনিক ল্যাব ও আলাদা ব্যাচ',
      trust3Title: 'স্বল্প ফি ও স্কলারশিপ সুবিধা',
      trust3Sub: 'ভর্তি ফি মাত্র ১০০ টাকা · মেধাবী বৃত্তি',
      trust4Title: 'ডাকযোগে সার্টিফিকেট হোম ডেলিভারি',
      trust4Sub: 'পোস্টের মাধ্যমে সরাসরি আপনার বাড়ির ঠিকানায়',
      aboutKicker: 'কেন বিবেকানন্দ শিক্ষামন্দির-এ শিখবেন?',
      aboutTitle: 'রামকৃষ্ণ মিশনের আদর্শে আধুনিক ও চাকরি-মুখী কম্পিউটার শিক্ষা',
      aboutSub:
        'দ্বিতীয় শ্রেণীর স্কুল ছাত্রছাত্রী থেকে শুরু করে মাধ্যমিক পরীক্ষার্থী, কলেজ পড়ুয়া, গৃহিণী এবং চাকরিপ্রার্থী—সবার জন্য উপযোগী ব্যাচ ও ভারত সরকার স্বীকৃত সার্টিফিকেট।',
      madhyamikKicker: 'মাধ্যমিক পরীক্ষার্থীদের জন্য বিশেষ সুযোগ · ৩ ও ৬ মাস',
      madhyamikTitle: 'মাধ্যমিক পরীক্ষার পর ছুটির সময়ে শিখে নিন বেসিক থেকে অ্যাডভান্সড কম্পিউটার',
      madhyamikDesc:
        'এই কোর্সটি পরবর্তীকালে একাদশ-দ্বাদশ শ্রেণীর পড়াশোনা এবং যেকোনো চাকরির পরীক্ষায় আপনাকে অনেক এগিয়ে রাখবে।',
      madhyamikBtn: 'মক টেস্ট ও ভর্তির আবেদন করুন',
      certKicker: 'AIYCSM অনুমোদন · ডাকযোগে সার্টিফিকেট',
      certTitle: 'চাকরি, অফিস, রেলওয়ে বা স্কুলের জন্য কম্পিউটার সার্টিফিকেট খুঁজছেন?',
      certDesc:
        'কম্পিউটার জানেন কিন্তু সার্টিফিকেট নেই, অথবা নতুন করে শিখতে চান? আমাদের সেন্টারে ভর্তি হয়ে পরীক্ষা শেষে ডাকযোগে/পোস্টের মাধ্যমে আপনার বাড়ির ঠিকানায় ভারত সরকার অনুমোদিত সার্টিফিকেট পান।',
      certBtn: 'সার্টিফিকেট ভেরিফিকেশন তথ্য',
      certValid: 'সারা ভারতে গ্রহণযোগ্য',
      coursesKicker: 'আমাদের জনপ্রিয় কম্পিউটার ও একাডেমিক কোর্সসমূহ',
      coursesTitle: 'স্কুল পরীক্ষা, সরকারি চাকরি ও আধুনিক আইটি ক্যারিয়ারের সম্পূর্ণ কোর্স তালিকা',
      searchPlaceholder: 'খুঁজুন: ADCA, Tally, Python, Class 12...',
      emptyCoursesTitle: 'আপনার খোঁজা নামে কোনো কোর্স পাওয়া যায়নি।',
      emptyCoursesDesc: 'অনুগ্রহ করে সার্চ মুছে ফেলুন অথবা সকল কোর্স দেখুন।',
      emptyCoursesBtn: 'সকল কোর্স দেখুন',
      mentorsKicker: 'আমাদের অভিজ্ঞ মেন্টর ও শিক্ষকমণ্ডলী',
      mentorsTitle: 'অভিজ্ঞ স্কুল শিক্ষক এবং শীর্ষ আইটি প্রফেশনালদের সরাসরি তত্ত্বাবধানে শিখুন',
      mentorsSub:
        'বিবেকানন্দ শিক্ষামন্দির-এ প্রতিটি ছাত্রছাত্রী পায় স্কুল শিক্ষা এবং আন্তর্জাতিক কর্পোরেট আইটি জগতের অভিজ্ঞ মেন্টরদের সঠিক দিকনির্দেশনা।',
      centersKicker: 'আমাদের কেন্দ্রসমূহ · প্রধান কেন্দ্র: মছলন্দপুর',
      centersTitle: 'আপনার নিকটতম বিবেকানন্দ শিক্ষামন্দির কেন্দ্রে আজই যোগাযোগ করুন',
      centersSub:
        'মছলন্দপুর প্রধান কেন্দ্র সহ ডানকুনি, দমদম ক্যান্টনমেন্ট ও বেলঘরিয়া—প্রতিটি শাখায় একই মানের AIYCSM সিলেবাস, প্র্যাকটিক্যাল কম্পিউটার ল্যাব এবং অভিজ্ঞ শিক্ষকদের গাইডেন্স পাওয়া যায়।',
      contactKicker: 'ভর্তি চলছে · সীমিত আসন',
      contactHeading: 'বিবেকানন্দ শিক্ষামন্দির-এ আজই ভর্তি হোন',
      contactLead:
        'পাশের ফর্মটি পূরণ করে সরাসরি হোয়াটসঅ্যাপে আপনার ভর্তির তথ্য পাঠান, অথবা ব্যাচের সময় ও স্কলারশিপের জন্য আমাদের হেল্পলাইনে ফোন করুন।',
      contactCheck1: 'ভর্তি ফি মাত্র ১০০ টাকা ও স্বল্প মাসিক ফি',
      contactCheck2: 'ভারত সরকার অনুমোদিত AIYCSM সার্টিফিকেট',
      contactCheck3: 'ডাকযোগে/পোস্টে সার্টিফিকেট হোম ডেলিভারি সুবিধা',
      contactCheck4: 'আগামী জানুয়ারি থেকে Tally with GST (বাংলা ভাষায়) নতুন ব্যাচ শুরু',
      helplineLabel: 'কল ও হোয়াটসঅ্যাপ হেল্পলাইন',
      mainCenterLabel: 'প্রধান কেন্দ্র (মছলন্দপুর)',
      mainCenterAddr: 'রাম সীতা পল্লী, তেঁতুলিয়া রোড, মছলন্দপুর, পশ্চিমবঙ্গ',
      mainCenterMapLink: 'গুগল ম্যাপে সঠিক অবস্থান দেখুন',
      contactWaDirect: 'সরাসরি হোয়াটসঅ্যাপে কথা বলুন',
      formTitle: 'অনলাইন রেজিস্ট্রেশন / ভর্তির ফর্ম',
      formSub: 'আপনার পছন্দের শাখা ও কোর্স বেছে নিন এবং তাৎক্ষণিক ভর্তির তথ্য জানুন।',
      officialDesk: 'অফিশিয়াল ডেস্ক',
      footerMotto: 'আজ শিখুন... আগামীকালের উজ্জ্বল ভবিষ্যৎ গড়ুন...',
      footerAbout:
        'রামকৃষ্ণ মিশনের ছাত্র-শিক্ষক ও অভিজ্ঞ আইটি প্রফেশনালদের দ্বারা পরিচালিত কম্পিউটার প্রশিক্ষণ ও একাডেমিক কেন্দ্র। অল ইন্ডিয়া যুবা কম্পিউটার সাক্ষরতা মিশন (AIYCSM) অনুমোদিত।',
      footerCallNote: 'কল ও হোয়াটসঅ্যাপ: 7003440263 / 8642895112',
      footerQuickLinks: 'গুরুত্বপূর্ণ লিংক',
      flCourses: 'সকল কোর্সসমূহ',
      flMentors: 'আমাদের শিক্ষকমণ্ডলী',
      flCenters: 'আমাদের ৪টি কেন্দ্র',
      flCert: 'সার্টিফিকেট ভেরিফিকেশন তথ্য',
      flPolicy: 'ভর্তি নিয়মাবলী (১০০ টাকা ফি)',
      flRegister: 'অনলাইন রেজিস্ট্রেশন ফর্ম',
      footerBranchesTitle: 'শাখাসমূহের ঠিকানা',
      footerAffil: 'অল ইন্ডিয়া যুবা কম্পিউটার সাক্ষরতা মিশন (AIYCSM) অনুমোদিত',
      floatWa: 'হোয়াটসঅ্যাপ',
      mobBarCall: 'কল করুন',
      mobBarWa: 'হোয়াটসঅ্যাপ',
      viewOffersBtn: 'সর্বশেষ নোটিশ ও অফার দেখুন',
      promoKicker: 'বিবেকানন্দ শিক্ষামন্দির · সর্বশেষ নোটিশ ও অফার',
      promoEnquireWa: 'ভর্তির তথ্য (হোয়াটসঅ্যাপ)',
      promoCallBtn: 'কল করুন: 7003440263',
      janUrgentBadge: 'আগামী জানুয়ারি থেকে শুরু · সীমিত ৫০টি আসন',
      janDurationBadge: '৬ মাসের কোর্স · বাংলা ভাষায় · ১০০% জব অরিয়েন্টেড',
      janBatchTitle: 'Tally Prime with GST (বাংলা ভাষায়) — আগামী জানুয়ারি থেকে নতুন ব্যাচ শুরু',
      janBatchDesc:
        'আগামী জানুয়ারি থেকে নতুন ব্যাচ শুরু! একদম গোড়া থেকে প্রফেশনাল অ্যাকাউন্টিং শিখুন সহজ বাংলা ভাষায়: পরিচিতি ও ইনস্টলেশন, কোম্পানি ও লেজার ক্রিয়েশন, ভাউচার এন্ট্রি, ইনভেন্টরি ও স্টক, GST বিলিং, P&L, ব্যালেন্স শিট এবং ইন্টারভিউ Q&A সহ ভারত সরকার স্বীকৃত সার্টিফিকেট।',
      janPoint1: 'ক্লাস শুরু: আগামী জানুয়ারি থেকে (সীমিত ৫০টি আসন)',
      janPoint2: 'কোর্স শেষে ভারত সরকার স্বীকৃত সার্টিফিকেট ও কাজের সুযোগ',
      janPoint3: 'প্র্যাকটিক্যাল উদাহরণ, GST বিলিং ও ইন্টারভিউ প্রস্তুতি',
      janBookBtn: 'জানুয়ারি ব্যাচে ভর্তি হোন',
      janWaBtn: 'জানুয়ারি ব্যাচের হোয়াটসঅ্যাপ',
      madhFormKicker: 'মাধ্যমিক পরীক্ষা শেষে মক টেস্ট ও স্কলারশিপ ভর্তি · মছলন্দপুর',
      madhFormHeading: 'মাধ্যমিক মক টেস্ট ও কম্পিউটার ভর্তি আবেদন ফর্ম',
      madhFormSub:
        'মাধ্যমিক পরীক্ষা শেষে ফলাফল বেরোনোর আগের দিনগুলো উপযুক্তভাবে ব্যবহার করুন কম্পিউটার শিক্ষার সাথে। পরীক্ষা শেষের পরের রবিবার মক টেস্টে (সিলেবাস: ম্যাথ এবং জি.আই.) অংশগ্রহণ করে জিতে নিন ১০০% পর্যন্ত ফ্রি কোর্স।',
      madhExamTag: 'মক টেস্ট · মাধ্যমিক পরীক্ষা শেষের পরের রবিবার',
      madhSyllabusTag: 'সিলেবাস: ম্যাথ এবং জি.আই.',
      madhRank1: '১ম শিক্ষার্থী',
      madhPrize1: 'সম্পূর্ণ ফ্রিতে কোর্স',
      madhRank2: '২য় শিক্ষার্থী',
      madhPrize2: '৫০% ছাড়',
      madhRank3: '৩য় শিক্ষার্থী',
      madhPrize3: '২৫% ছাড়',
      madhRank4: 'অংশগ্রহণকারী সকলের জন্য',
      madhPrize4: '১০% ছাড়',
      madhVenueNote:
        'মছলন্দপুর, রামসীতা পল্লী - ৭৪৩২৮৯ · রামকৃষ্ণ মিশনের প্রাক্তন ছাত্র ও শিক্ষক দ্বারা পরিচালিত (১০০% প্র্যাকটিক্যাল) · ভারত সরকার স্বীকৃত AIYCSM সার্টিফিকেট',
      madhPanelTitle: 'মাধ্যমিক মক টেস্ট ও কম্পিউটার ভর্তি ফর্ম',
      madhPanelSub: 'নিচের সমস্ত তথ্য এবং পাসপোর্ট সাইজ ছবি আপলোড করে নাম নথিভুক্ত করুন।',
      madhLimitedSeats: 'সীমিত আসন',
    },
  };

  var CATEGORY_TABS = [
    { id: 'all', label: { en: 'All Courses', bn: 'সকল কোর্স' } },
    { id: 'diploma', label: { en: 'Diploma & Degree', bn: 'ডিপ্লোমা ও সার্টিফিকেট' } },
    { id: 'accounting', label: { en: 'Accounting & Office', bn: 'অ্যাকাউন্টিং ও অফিস' } },
    { id: 'programming', label: { en: 'Programming & AI', bn: 'প্রোগ্রামিং ও AI' } },
    { id: 'school', label: { en: 'School & Tuition', bn: 'স্কুল ও টিউশন' } },
    { id: 'vocational', label: { en: 'Vocational', bn: 'ভোকেশনাল ও প্রশিক্ষণ' } },
  ];

  var HIGHLIGHTS = [
    {
      number: '01',
      icon: 'award',
      title: { en: 'Expert Guidance', bn: 'অভিজ্ঞ শিক্ষকদের তত্ত্বাবধান' },
      description: {
        en: 'Operated by Ramakrishna Mission alumni, experienced school teachers, and senior IT professionals with years of classroom and industry mentorship.',
        bn: 'রামকৃষ্ণ মিশনের প্রাক্তন ছাত্র, অভিজ্ঞ স্কুল শিক্ষক এবং সিনিয়র আইটি প্রফেশনালদের সরাসরি পরিচালনায় প্রতিটি ক্লাস।',
      },
    },
    {
      number: '02',
      icon: 'shield',
      title: { en: 'Govt. Approved Certification', bn: 'ভারত সরকার স্বীকৃত সার্টিফিকেট' },
      description: {
        en: 'Affiliated by AIYCSM. Certificates are valid across India for Railway, Office, School, and all State/Central Govt. & Private job examinations.',
        bn: 'AIYCSM অনুমোদিত সার্টিফিকেট রেলওয়ে, অফিস, স্কুল এবং সমস্ত রাজ্য ও কেন্দ্রীয় সরকারি ও বেসরকারি চাকরির পরীক্ষায় বৈধ।',
      },
    },
    {
      number: '03',
      icon: 'laptop',
      title: { en: '100% Practical & Flexible Timing', bn: '১০০% প্র্যাকটিক্যাল ও সুবিধাজনক সময়' },
      description: {
        en: 'Dedicated lab systems, separate batches, online support, and flexible schedules designed for students, job seekers, homemakers, and working professionals.',
        bn: 'আলাদা ব্যাচ, হাতে-কলমে কম্পিউটার ল্যাব, অনলাইন সাপোর্ট এবং ছাত্রছাত্রী, চাকরিপ্রার্থী, গৃহিণী ও কর্মজীবীদের জন্য উপযোগী সময়।',
      },
    },
    {
      number: '04',
      icon: 'graduation',
      title: { en: 'Post-Madhyamik Special Batch', bn: 'মাধ্যমিক পরীক্ষার্থীদের বিশেষ ব্যাচ' },
      description: {
        en: 'Focused 3-month and 6-month basic-to-advanced computer courses during post-exam holidays to build a strong foundation for Class XI–XII and future careers.',
        bn: 'মাধ্যমিক পরীক্ষার পর ছুটির ৩ মাস ও ৬ মাসের বিশেষ বেসিক থেকে অ্যাডভান্সড কম্পিউটার কোর্স—ভবিষ্যৎ পড়াশোনার মজবুত ভিত্তি।',
      },
    },
    {
      number: '05',
      icon: 'mail',
      title: { en: 'Home Delivery of Certificates', bn: 'ডাকযোগে সার্টিফিকেট হোম ডেলিভারি' },
      description: {
        en: 'Hard-copy verified certificates are securely dispatched directly to your home address via Indian Post or courier after successful examination.',
        bn: 'পরীক্ষা শেষে ভারত সরকার অনুমোদিত হার্ড-কপি সার্টিফিকেট ডাকযোগে বা কুরিয়ারের মাধ্যমে সরাসরি আপনার বাড়ির ঠিকানায় পাঠানো হয়।',
      },
    },
    {
      number: '06',
      icon: 'wallet',
      title: { en: 'Scholarships & Low Fees', bn: 'স্বল্প ফি ও স্কলারশিপ সুবিধা' },
      description: {
        en: 'Start with just ₹100 admission fee and affordable monthly installments, with dedicated scholarship facilities for meritorious and deserving students.',
        bn: 'ভর্তি ফি মাত্র ১০০ টাকা এবং অত্যন্ত স্বল্প মাসিক ফিতে কম্পিউটার শেখার সুযোগ, সাথে মেধাবী ছাত্রছাত্রীদের জন্য স্কলারশিপ।',
      },
    },
  ];

  var COURSES = [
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
    {
      id: 'tally-prime-gst',
      code: 'Tally Prime',
      title: {
        en: 'Tally Prime with GST (100% Job-Oriented)',
        bn: 'ট্যালি প্রাইম ও GST — বাংলা ভাষায় (১০০% জব অরিয়েন্টেড)',
      },
      category: 'accounting',
      duration: { en: '6 Months · From January', bn: '৬ মাস · জানুয়ারি থেকে শুরু' },
      mode: {
        en: 'Starting From January · Taught in Bengali & English · 100% Practical',
        bn: 'আগামী জানুয়ারি থেকে শুরু · বাংলা ভাষায় · ১০০% গ্যারান্টি',
      },
      summary: {
        en: 'New batch starting from January! Professional accounting mastery taught in Bengali & English: Company Creation, Ledger, Voucher, Inventory, GST Billing, P&L, Balance Sheet & Interview Q&A.',
        bn: 'আগামী জানুয়ারি থেকে নতুন ব্যাচ শুরু! সম্পূর্ণ প্রফেশনাল অ্যাকাউন্টিং: পরিচিতি ও ইনস্টলেশন, কোম্পানি ক্রিয়েশন, লেজার, ভাউচার, ইনভেন্টরি, GST বিলিং, P&L, ব্যালেন্স শিট এবং ইন্টারভিউ Q&A।',
      },
      highlights: {
        en: ['New Batch Starting From January', 'Company, Ledger & Voucher Entries', 'GST Billing, Inventory, P&L & Balance Sheet', 'Govt. Certificate & Interview Q&A'],
        bn: ['আগামী জানুয়ারি থেকে ক্লাস শুরু', 'কোম্পানি, লেজার ও ভাউচার এন্ট্রি', 'GST বিলিং, P&L ও ব্যালেন্স শিট', 'সরকারি সার্টিফিকেট ও কাজের সুযোগ'],
      },
      featured: true,
      badgeText: { en: 'Starts From January', bn: 'জানুয়ারি থেকে শুরু' },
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

  var MENTORS = [
    {
      name: { en: 'Subhankar Ghosh', bn: 'শুভঙ্কর ঘোষ' },
      role: { en: 'Lead Faculty & Academic Author', bn: 'প্রধান শিক্ষকমণ্ডলী ও পাঠ্যপুস্তক লেখক' },
      organization: {
        en: 'Assistant Teacher, Sree Ramkrishna SishuTirtha High School',
        bn: 'সহকারী শিক্ষক, শ্রী রামকৃষ্ণ শিশুতীর্থ উচ্চ বিদ্যালয়',
      },
      experience: { en: '10 Yrs Experienced Teacher', bn: '১০ বছরের অভিজ্ঞ শিক্ষক' },
      education: 'B.Sc., M.Sc., Spl. B.Ed.',
      notable: {
        en: 'Author – DIGITECH & SCHOOL COMPUTER',
        bn: 'লেখক – DIGITECH ও SCHOOL COMPUTER',
      },
      distinction: { en: '1st Class All Through', bn: 'সর্বস্তরে প্রথম শ্রেণী (1st Class All Through)' },
      photo: './assets/aistudio/WhatsApp_Image_2026-11-27_at_11.26.19_AM_c6190d88.jpeg',
      photoStyle: 'object-position: center 22%; transform: scale(1.02);',
      initials: 'SG',
    },
    {
      name: { en: 'Mridul Gain', bn: 'মৃদুল গাইন' },
      role: { en: 'Cloud-Native App Developer', bn: 'ক্লাউড-নেটিভ অ্যাপ ডেভেলপার' },
      organization: { en: 'SMTS @ Platform9', bn: 'SMTS @ Platform9' },
      experience: { en: '8 Yrs Experienced IT Professional', bn: '৮ বছরের অভিজ্ঞ আইটি প্রফেশনাল' },
      education: 'B.Sc., MCA (HCU)',
      notable: {
        en: 'Programming, Web & Cloud Architecture Mentor',
        bn: 'প্রোগ্রামিং, ওয়েব ও ক্লাউড আর্কিটেকচার মেন্টর',
      },
      distinction: { en: '1st Class All Through', bn: 'সর্বস্তরে প্রথম শ্রেণী (1st Class All Through)' },
      photo: './assets/extracted/mentor_mridul.jpg',
      initials: 'MG',
    },
    {
      name: { en: 'Abhinandan Roy', bn: 'অভিনন্দন রায়' },
      role: { en: 'Credit Risk Data Scientist', bn: 'ক্রেডিট রিস্ক ডেটা সায়েন্টিস্ট' },
      organization: { en: 'JP Morgan Chase', bn: 'JP Morgan Chase' },
      experience: { en: '8 Yrs Experienced IT Professional', bn: '৮ বছরের অভিজ্ঞ আইটি প্রফেশনাল' },
      education: 'B.Sc., MCA (JU)',
      notable: {
        en: 'AI, Data Science & Analytics Mentor',
        bn: 'AI, ডেটা সায়েন্স ও অ্যানালিটিক্স মেন্টর',
      },
      distinction: { en: '1st Class All Through', bn: 'সর্বস্তরে প্রথম শ্রেণী (1st Class All Through)' },
      photo: './assets/extracted/mentor_abhinandan.jpg',
      initials: 'AR',
    },
  ];

  var CENTERS = [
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
      locationLabel: {
        en: 'Maslandapur Main Center · Google Maps',
        bn: 'মছলন্দপুর প্রধান কেন্দ্র · গুগল ম্যাপস',
      },
      mapsQuery: '22.856083,88.751389',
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

  var QUALIFICATIONS = [
    { value: 'Class 2 - 8', en: 'School Student (Class 2 – 8)', bn: 'স্কুল ছাত্রছাত্রী (দ্বিতীয় – অষ্টম শ্রেণী)' },
    { value: 'Class 9 - 10 / Madhyamik', en: 'Class 9 – 10 / Madhyamik Candidate', bn: 'নবম – দশম / মাধ্যমিক পরীক্ষার্থী' },
    { value: 'Class 11 - 12 / HS', en: 'Class 11 – 12 (HS / ISC / CBSE)', bn: 'একাদশ – দ্বাদশ (উচ্চমাধ্যমিক / ISC / CBSE)' },
    { value: 'College / Graduate', en: 'College Student / Graduate', bn: 'কলেজ ছাত্রছাত্রী / স্নাতক' },
    { value: 'Job Seeker', en: 'Govt. / Private Job Seeker', bn: 'সরকারি / বেসরকারি চাকরিপ্রার্থী' },
    { value: 'Working / Homemaker', en: 'Working Professional / Homemaker', bn: 'কর্মজীবী / গৃহিণী' },
  ];

  // Application State
  var state = {
    lang: 'en',
    activeCategory: 'all',
    searchQuery: '',
    modalMode: null,
    presetCourse: COURSES[0].title.en,
    presetCenter: CENTERS[0].name.en,
  };

  // Safe HTML Escaping
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function buildWhatsAppUrl(message) {
    return 'https://wa.me/' + INSTITUTE.whatsappNumber + '?text=' + encodeURIComponent(message);
  }

  // Inline SVG Icon Library
  function getSvgIcon(name, className) {
    var cls = className || 'icon-md';
    var icons = {
      award:
        '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
      shield:
        '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
      laptop:
        '<path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16"/>',
      graduation:
        '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
      mail:
        '<path d="M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/><path d="m16 19 2 2 4-4"/>',
      wallet:
        '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
      clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
      check: '<path d="M20 6 9 17l-5-5"/>',
      checkCircle: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
      arrowUpRight: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
      arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
      whatsapp: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
      briefcase:
        '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
      bookCheck:
        '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/><path d="m9 9.5 2 2 4-4"/>',
      mapPin:
        '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
      navigation: '<polygon points="3 11 22 2 13 21 11 13 3 11"/>',
      phone:
        '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
      alert: '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
      copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
      rotate: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
      fileText:
        '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    };
    return (
      '<svg class="' +
      cls +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (icons[name] || '') +
      '</svg>'
    );
  }

  // Update Static Text Elements from I18N Dictionary
  function applyStaticTranslations() {
    var dict = I18N[state.lang];
    document.documentElement.lang = state.lang === 'bn' ? 'bn' : 'en';
    document.body.classList.toggle('lang-bn', state.lang === 'bn');

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        nodes[i].textContent = dict[key];
      }
    }

    // Update desktop language toggle active states
    var langBtns = document.querySelectorAll('[data-set-lang]');
    for (var j = 0; j < langBtns.length; j++) {
      var target = langBtns[j].getAttribute('data-set-lang');
      langBtns[j].classList.toggle('is-active', target === state.lang);
    }

    // Update mobile toggle label
    var mobileLangToggle = document.getElementById('mobileLangToggle');
    if (mobileLangToggle) {
      mobileLangToggle.textContent = state.lang === 'en' ? 'বাংলা' : 'EN';
    }

    // Update Search Placeholder
    var searchInput = document.getElementById('courseSearchInput');
    if (searchInput) {
      searchInput.placeholder = dict.searchPlaceholder;
    }

    // Update WhatsApp links for current language
    var heroWaMsg =
      state.lang === 'en'
        ? 'Hello ' +
          INSTITUTE.nameEn +
          ', I would like to enquire about computer courses and admission (₹100 admission fee). Please share batch details.'
        : 'নমস্কার ' +
          INSTITUTE.nameBn +
          ', আমি কম্পিউটার কোর্স ও ভর্তি (ভর্তি ফি ১০০ টাকা) সম্পর্কে বিস্তারিত জানতে চাই।';

    var generalWaMsg =
      state.lang === 'en'
        ? 'Hello ' + INSTITUTE.nameEn + ', I would like to enquire about courses and admission.'
        : 'নমস্কার ' + INSTITUTE.nameBn + ', আমি কোর্স ও ভর্তি সম্পর্কে জানতে চাই।';

    var heroWaBtn = document.getElementById('heroWaBtn');
    if (heroWaBtn) heroWaBtn.href = buildWhatsAppUrl(heroWaMsg);

    var contactWaBtn = document.getElementById('contactWaBtn');
    if (contactWaBtn) contactWaBtn.href = buildWhatsAppUrl(generalWaMsg);

    var floatingWaBtn = document.getElementById('floatingWaBtn');
    if (floatingWaBtn) floatingWaBtn.href = buildWhatsAppUrl(generalWaMsg);

    var mobileBarWaBtn = document.getElementById('mobileBarWaBtn');
    if (mobileBarWaBtn) mobileBarWaBtn.href = buildWhatsAppUrl(generalWaMsg);

    var janWaBtn = document.getElementById('janWaBtn');
    if (janWaBtn) {
      var janWaMsg =
        state.lang === 'en'
          ? 'Hello ' +
            INSTITUTE.nameEn +
            ', I want to book a seat for the Tally with GST (6 Months) batch starting from January.'
          : 'নমস্কার ' +
            INSTITUTE.nameBn +
            ', আগামী জানুয়ারি থেকে শুরু হতে চলা Tally with GST (৬ মাস · বাংলা ভাষায়) ব্যাচে ভর্তি হতে চাই। বিস্তারিত জানান।';
      janWaBtn.href = buildWhatsAppUrl(janWaMsg);
    }

    // Footer copyright
    var year = new Date().getFullYear();
    var copyEl = document.getElementById('footerCopyright');
    if (copyEl) {
      copyEl.textContent =
        '© ' +
        year +
        ' ' +
        INSTITUTE.nameEn +
        ' (' +
        INSTITUTE.nameBn +
        '). ' +
        (state.lang === 'en' ? 'All rights reserved.' : 'সর্বস্বত্ব সংরক্ষিত।');
    }
  }

  // Render Highlights (6-Card Grid)
  function renderHighlights() {
    var container = document.getElementById('highlightsGrid');
    if (!container) return;

    var html = '';
    for (var i = 0; i < HIGHLIGHTS.length; i++) {
      var item = HIGHLIGHTS[i];
      html +=
        '<article class="highlight-card">' +
        '  <div class="highlight-card-top">' +
        '    <div class="highlight-icon-box">' +
        getSvgIcon(item.icon, 'icon-md') +
        '</div>' +
        '    <span class="highlight-num tabular-nums">' +
        escapeHtml(item.number) +
        '</span>' +
        '  </div>' +
        '  <h3 class="highlight-title">' +
        escapeHtml(item.title[state.lang]) +
        '</h3>' +
        '  <p class="highlight-desc">' +
        escapeHtml(item.description[state.lang]) +
        '</p>' +
        '</article>';
    }
    container.innerHTML = html;
  }

  // Render Category Tabs
  function renderCategoryTabs() {
    var container = document.getElementById('courseCategoryTabs');
    if (!container) return;

    var counts = { all: COURSES.length, diploma: 0, accounting: 0, programming: 0, school: 0, vocational: 0 };
    for (var i = 0; i < COURSES.length; i++) {
      counts[COURSES[i].category] += 1;
    }

    var html = '';
    for (var j = 0; j < CATEGORY_TABS.length; j++) {
      var tab = CATEGORY_TABS[j];
      var isActive = state.activeCategory === tab.id;
      html +=
        '<button type="button" role="tab" aria-selected="' +
        (isActive ? 'true' : 'false') +
        '" class="filter-tab' +
        (isActive ? ' is-active' : '') +
        '" data-category="' +
        tab.id +
        '">' +
        '<span>' +
        escapeHtml(tab.label[state.lang]) +
        '</span>' +
        '<span class="tab-count tabular-nums">' +
        counts[tab.id] +
        '</span>' +
        '</button>';
    }
    container.innerHTML = html;
  }

  // Render Course Catalog Grid
  function renderCourses() {
    var grid = document.getElementById('coursesGrid');
    var emptyEl = document.getElementById('coursesEmptyState');
    if (!grid || !emptyEl) return;

    var q = state.searchQuery.trim().toLowerCase();
    var filtered = [];

    for (var i = 0; i < COURSES.length; i++) {
      var c = COURSES[i];
      if (state.activeCategory !== 'all' && c.category !== state.activeCategory) continue;
      if (q) {
        var hay = (
          c.code +
          ' ' +
          c.title.en +
          ' ' +
          c.title.bn +
          ' ' +
          c.summary.en +
          ' ' +
          c.summary.bn +
          ' ' +
          c.highlights.en.join(' ') +
          ' ' +
          c.highlights.bn.join(' ')
        ).toLowerCase();
        if (hay.indexOf(q) === -1) continue;
      }
      filtered.push(c);
    }

    if (filtered.length === 0) {
      grid.innerHTML = '';
      grid.classList.add('hidden');
      emptyEl.classList.remove('hidden');
      return;
    }

    emptyEl.classList.add('hidden');
    grid.classList.remove('hidden');

    var enquireLabel = state.lang === 'en' ? 'Enquire Now' : 'ভর্তির তথ্য জানুন';
    var html = '';

    for (var k = 0; k < filtered.length; k++) {
      var course = filtered[k];
      var waMsg =
        state.lang === 'en'
          ? 'Hello ' +
            INSTITUTE.nameEn +
            ', I am interested in "' +
            course.title.en +
            '" (' +
            course.duration.en +
            '). Please share course fees, batch timings, and admission process.'
          : 'নমস্কার ' +
            INSTITUTE.nameBn +
            ', আমি "' +
            course.title.bn +
            '" (' +
            course.duration.bn +
            ') কোর্সটি সম্পর্কে জানতে চাই। অনুগ্রহ করে ফি ও ব্যাচের সময় জানান।';

      var pointsHtml = '';
      var pts = course.highlights[state.lang];
      for (var p = 0; p < pts.length; p++) {
        pointsHtml +=
          '<li class="course-point">' +
          getSvgIcon('check', 'icon-sm course-point-icon') +
          '<span>' +
          escapeHtml(pts[p]) +
          '</span>' +
          '</li>';
      }

      html +=
        '<article class="course-card' +
        (course.featured ? ' is-featured' : '') +
        '">' +
        '  <div>' +
        '    <div class="course-meta-row">' +
        '      <div class="course-meta-left">' +
        '        <span>' +
        escapeHtml(course.code) +
        '</span>' +
        '        <span class="meta-dot" aria-hidden="true">·</span>' +
        '        <span class="course-duration tabular-nums">' +
        getSvgIcon('clock', 'icon-sm text-amber') +
        escapeHtml(course.duration[state.lang]) +
        '</span>' +
        '      </div>' +
        (course.badgeText
          ? '<span class="course-tag-crimson">' + escapeHtml(course.badgeText[state.lang]) + '</span>'
          : '') +
        '    </div>' +
        '    <h3 class="course-title">' +
        escapeHtml(course.title[state.lang]) +
        '</h3>' +
        '    <p class="course-mode">' +
        escapeHtml(course.mode[state.lang]) +
        '</p>' +
        '    <p class="course-summary">' +
        escapeHtml(course.summary[state.lang]) +
        '</p>' +
        '    <ul class="course-points">' +
        pointsHtml +
        '</ul>' +
        '  </div>' +
        '  <div class="course-actions">' +
        '    <button type="button" class="btn btn-navy course-enquire-btn" data-open-modal="apply" data-preset-course="' +
        escapeHtml(course.title.en) +
        '">' +
        '      <span>' +
        escapeHtml(enquireLabel) +
        '</span>' +
        getSvgIcon('arrowUpRight', 'icon-sm text-amber') +
        '    </button>' +
        '    <a href="' +
        escapeHtml(buildWhatsAppUrl(waMsg)) +
        '" target="_blank" rel="noopener noreferrer" class="course-wa-icon-btn" aria-label="WhatsApp enquiry for ' +
        escapeHtml(course.title.en) +
        '" title="WhatsApp enquiry">' +
        getSvgIcon('whatsapp', 'icon-sm') +
        '    </a>' +
        '  </div>' +
        '</article>';
    }

    grid.innerHTML = html;
  }

  // Render Mentors Section
  function renderMentors() {
    var grid = document.getElementById('mentorsGrid');
    if (!grid) return;

    var html = '';
    for (var i = 0; i < MENTORS.length; i++) {
      var m = MENTORS[i];
      var mentorNum = state.lang === 'en' ? 'Mentor 0' + (i + 1) : 'মেন্টর ০' + (i + 1);
      html +=
        '<article class="mentor-card">' +
        '  <div>' +
        '    <div class="mentor-top-meta">' +
        '      <span>' +
        escapeHtml(mentorNum) +
        '</span>' +
        '      <span class="mentor-top-distinction">' +
        escapeHtml(m.distinction[state.lang]) +
        '</span>' +
        '    </div>' +
        '    <div class="mentor-avatar">' +
        '      <img src="' +
        escapeHtml(m.photo) +
        '" alt="' +
        escapeHtml(m.name.en) +
        ' — Mentor at ' +
        escapeHtml(INSTITUTE.nameEn) +
        '"' +
        (m.photoStyle ? ' style="' + escapeHtml(m.photoStyle) + '"' : '') +
        ' referrerpolicy="no-referrer" data-fallback-initials="' +
        escapeHtml(m.initials) +
        '" />' +
        '    </div>' +
        '    <div class="mentor-identity">' +
        '      <h3 class="mentor-name">' +
        escapeHtml(m.name[state.lang]) +
        '</h3>' +
        '      <p class="mentor-role">' +
        escapeHtml(m.role[state.lang]) +
        '</p>' +
        '      <p class="mentor-org">' +
        escapeHtml(m.organization[state.lang]) +
        '</p>' +
        '    </div>' +
        '    <dl class="mentor-credentials">' +
        '      <div class="mentor-cred-row">' +
        getSvgIcon('briefcase', 'icon-sm') +
        '<dd>' +
        escapeHtml(m.experience[state.lang]) +
        '</dd></div>' +
        '      <div class="mentor-cred-row">' +
        getSvgIcon('graduation', 'icon-sm') +
        '<dd>' +
        escapeHtml(m.education) +
        '</dd></div>' +
        '      <div class="mentor-cred-row">' +
        getSvgIcon('bookCheck', 'icon-sm text-crimson') +
        '<dd class="mentor-cred-strong">' +
        escapeHtml(m.notable[state.lang]) +
        '</dd></div>' +
        '    </dl>' +
        '  </div>' +
        '  <div class="mentor-footer">' +
        getSvgIcon('award', 'icon-sm text-amber') +
        '<span>' +
        escapeHtml(m.distinction[state.lang]) +
        '</span>' +
        '  </div>' +
        '</article>';
    }

    grid.innerHTML = html;

    // Attach graceful initials fallback if any portrait fails to load
    var imgs = grid.querySelectorAll('img[data-fallback-initials]');
    for (var j = 0; j < imgs.length; j++) {
      imgs[j].addEventListener('error', function () {
        var initials = this.getAttribute('data-fallback-initials') || 'VS';
        var parent = this.parentNode;
        if (parent) {
          parent.innerHTML = '<span class="mentor-avatar-fallback">' + escapeHtml(initials) + '</span>';
        }
      });
    }
  }

  // Render Centers & Footer Branch List
  function renderCenters() {
    var grid = document.getElementById('centersGrid');
    var footerList = document.getElementById('footerBranchesList');

    var dirLabel = state.lang === 'en' ? 'Get Directions' : 'লোকেশন দেখুন';
    var applyLabel = state.lang === 'en' ? 'Apply at this Center' : 'এই শাখায় ভর্তি হোন';

    if (grid) {
      var html = '';
      for (var i = 0; i < CENTERS.length; i++) {
        var c = CENTERS[i];
        var mapsUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(c.mapsQuery);
        var dirBtnClass = c.isMain ? 'btn btn-ghost-light' : 'btn btn-outline-navy';
        var applyBtnClass = c.isMain ? 'btn btn-amber' : 'btn btn-navy';
        var phoneIconCls = c.isMain ? 'icon-sm text-amber' : 'icon-sm text-crimson';

        html +=
          '<article class="center-card' +
          (c.isMain ? ' is-main' : '') +
          '">' +
          '  <div>' +
          '    <div class="center-head">' +
          '      <div class="center-pin-box">' +
          getSvgIcon('mapPin', 'icon-md') +
          '</div>' +
          '      <div>' +
          '        <p class="center-kicker">' +
          escapeHtml(c.tag[state.lang]) +
          ' · ' +
          escapeHtml(c.district[state.lang]) +
          '</p>' +
          '        <h3 class="center-name">' +
          escapeHtml(c.name[state.lang]) +
          '</h3>' +
          '      </div>' +
          '    </div>' +
          '    <p class="center-address">' +
          escapeHtml(c.address[state.lang]) +
          '</p>' +
          '    <div class="center-meta">' +
          '      <a href="tel:+91' +
          INSTITUTE.primaryPhone +
          '" class="center-meta-item center-phone-link tabular-nums">' +
          getSvgIcon('phone', phoneIconCls) +
          '<span>' +
          escapeHtml(c.phone) +
          '</span></a>' +
          '      <span class="center-meta-item">' +
          getSvgIcon('clock', c.isMain ? 'icon-sm text-amber' : 'icon-sm') +
          '<span>' +
          escapeHtml(c.timings[state.lang]) +
          '</span></span>' +
          (c.locationLabel
            ? '<a href="' +
              escapeHtml(mapsUrl) +
              '" target="_blank" rel="noopener noreferrer" class="center-meta-item center-phone-link">' +
              getSvgIcon('mapPin', c.isMain ? 'icon-sm text-amber' : 'icon-sm') +
              '<span>' +
              escapeHtml(c.locationLabel[state.lang]) +
              '</span></a>'
            : '') +
          '    </div>' +
          '  </div>' +
          '  <div class="center-actions">' +
          '    <a href="' +
          escapeHtml(mapsUrl) +
          '" target="_blank" rel="noopener noreferrer" class="' +
          dirBtnClass +
          '">' +
          getSvgIcon('navigation', 'icon-sm') +
          '<span>' +
          escapeHtml(dirLabel) +
          '</span></a>' +
          '    <button type="button" class="' +
          applyBtnClass +
          '" data-open-modal="apply" data-preset-center="' +
          escapeHtml(c.name.en) +
          '">' +
          '<span>' +
          escapeHtml(applyLabel) +
          '</span>' +
          getSvgIcon('arrowRight', 'icon-sm') +
          '    </button>' +
          '  </div>' +
          '</article>';
      }
      grid.innerHTML = html;
    }

    if (footerList) {
      var fHtml = '';
      for (var k = 0; k < CENTERS.length; k++) {
        var branch = CENTERS[k];
        fHtml +=
          '<li class="footer-branch-item">' +
          getSvgIcon('mapPin', 'icon-sm text-amber') +
          '<span><strong>' +
          escapeHtml(branch.name[state.lang]) +
          ':</strong> ' +
          escapeHtml(branch.address[state.lang]) +
          '</span></li>';
      }
      footerList.innerHTML = fHtml;
    }
  }

  // Reusable Validated Admission Form Builder (Works both inline & inside modal)
  function mountAdmissionForm(mountEl, prefix, presetCourse, presetCenter) {
    if (!mountEl) return;
    var isBn = state.lang === 'bn';

    var centerOptions = '';
    for (var i = 0; i < CENTERS.length; i++) {
      var ct = CENTERS[i];
      var selectedC = ct.name.en === presetCenter ? ' selected' : '';
      var cLabel = isBn ? ct.name.bn : ct.name.en;
      centerOptions += '<option value="' + escapeHtml(ct.name.en) + '"' + selectedC + '>' + escapeHtml(cLabel) + '</option>';
    }

    var qualOptions = '';
    for (var q = 0; q < QUALIFICATIONS.length; q++) {
      var ql = QUALIFICATIONS[q];
      var selQ = q === 1 ? ' selected' : '';
      qualOptions += '<option value="' + escapeHtml(ql.value) + '"' + selQ + '>' + escapeHtml(isBn ? ql.bn : ql.en) + '</option>';
    }

    var courseOptions = '';
    for (var j = 0; j < COURSES.length; j++) {
      var cr = COURSES[j];
      var selectedCr = cr.title.en === presetCourse ? ' selected' : '';
      var crLabel = isBn
        ? cr.title.bn + ' (' + cr.duration.bn + ')'
        : cr.title.en + ' (' + cr.duration.en + ')';
      courseOptions += '<option value="' + escapeHtml(cr.title.en) + '"' + selectedCr + '>' + escapeHtml(crLabel) + '</option>';
    }

    mountEl.innerHTML =
      '<form class="admission-form" id="' +
      prefix +
      'Form" novalidate>' +
      '  <div class="form-row-2">' +
      '    <div>' +
      '      <label class="form-label" for="' +
      prefix +
      'Name">' +
      (isBn ? 'ছাত্র / ছাত্রীর সম্পূর্ণ নাম *' : 'Student Full Name *') +
      '</label>' +
      '      <input type="text" id="' +
      prefix +
      'Name" class="form-control" placeholder="' +
      (isBn ? 'উদাহরণ: অরিন্দম চ্যাটার্জী' : 'e.g. Arindam Chatterjee') +
      '" autocomplete="name" />' +
      '      <p class="form-error hidden" id="' +
      prefix +
      'NameErr"></p>' +
      '    </div>' +
      '    <div>' +
      '      <label class="form-label" for="' +
      prefix +
      'Phone">' +
      (isBn ? 'ফোন / হোয়াটসঅ্যাপ নম্বর *' : 'Phone / WhatsApp Number *') +
      '</label>' +
      '      <input type="tel" inputmode="numeric" maxlength="14" id="' +
      prefix +
      'Phone" class="form-control tabular-nums" placeholder="' +
      (isBn ? '১০ সংখ্যার মোবাইল নম্বর' : '10-digit mobile number') +
      '" autocomplete="tel" />' +
      '      <p class="form-error hidden" id="' +
      prefix +
      'PhoneErr"></p>' +
      '    </div>' +
      '  </div>' +
      '  <div class="form-row-2">' +
      '    <div>' +
      '      <label class="form-label" for="' +
      prefix +
      'Center">' +
      (isBn ? 'পছন্দের শাখা কেন্দ্র *' : 'Preferred Center *') +
      '</label>' +
      '      <select id="' +
      prefix +
      'Center" class="form-control">' +
      centerOptions +
      '</select>' +
      '    </div>' +
      '    <div>' +
      '      <label class="form-label" for="' +
      prefix +
      'Qual">' +
      (isBn ? 'শ্রেণী / শিক্ষাগত যোগ্যতা *' : 'Class / Qualification *') +
      '</label>' +
      '      <select id="' +
      prefix +
      'Qual" class="form-control">' +
      qualOptions +
      '</select>' +
      '    </div>' +
      '  </div>' +
      '  <div>' +
      '    <label class="form-label" for="' +
      prefix +
      'Course">' +
      (isBn ? 'কোর্স নির্বাচন করুন *' : 'Course Selection *') +
      '</label>' +
      '    <select id="' +
      prefix +
      'Course" class="form-control">' +
      courseOptions +
      '</select>' +
      '  </div>' +
      '  <div>' +
      '    <button type="submit" class="btn btn-crimson btn-lg btn-block">' +
      getSvgIcon('whatsapp', 'icon-sm') +
      '<span>' +
      (isBn ? 'ভর্তির আবেদন তৈরি করুন ও হোয়াটসঅ্যাপে পাঠান' : 'Generate WhatsApp Enquiry & Submit') +
      '</span>' +
      '    </button>' +
      '    <p class="form-footnote">' +
      (isBn
        ? 'ভর্তি ফি মাত্র ১০০ টাকা · সরাসরি হোয়াটসঅ্যাপ সহায়তা: ' + INSTITUTE.primaryPhone
        : 'Admission Fee Only ₹100 · Direct WhatsApp response on ' + INSTITUTE.primaryPhone) +
      '</p>' +
      '  </div>' +
      '</form>' +
      '<div id="' +
      prefix +
      'Summary" class="hidden"></div>';

    var formEl = document.getElementById(prefix + 'Form');
    var nameInput = document.getElementById(prefix + 'Name');
    var phoneInput = document.getElementById(prefix + 'Phone');
    var centerInput = document.getElementById(prefix + 'Center');
    var qualInput = document.getElementById(prefix + 'Qual');
    var courseInput = document.getElementById(prefix + 'Course');
    var nameErr = document.getElementById(prefix + 'NameErr');
    var phoneErr = document.getElementById(prefix + 'PhoneErr');
    var summaryBox = document.getElementById(prefix + 'Summary');

    function setError(inputEl, errEl, message) {
      if (message) {
        inputEl.classList.add('has-error');
        inputEl.setAttribute('aria-invalid', 'true');
        errEl.innerHTML = getSvgIcon('alert', 'icon-sm') + '<span>' + escapeHtml(message) + '</span>';
        errEl.classList.remove('hidden');
      } else {
        inputEl.classList.remove('has-error');
        inputEl.removeAttribute('aria-invalid');
        errEl.innerHTML = '';
        errEl.classList.add('hidden');
      }
    }

    nameInput.addEventListener('input', function () {
      setError(nameInput, nameErr, '');
    });

    phoneInput.addEventListener('input', function () {
      setError(phoneInput, phoneErr, '');
    });

    formEl.addEventListener('submit', function (e) {
      e.preventDefault();
      var valid = true;
      var studentName = nameInput.value.trim();
      var cleanPhone = phoneInput.value.replace(/\D/g, '');

      if (studentName.length < 2) {
        setError(
          nameInput,
          nameErr,
          isBn ? 'অনুগ্রহ করে ছাত্র/ছাত্রীর সম্পূর্ণ নাম লিখুন।' : 'Please enter the student full name.'
        );
        valid = false;
      } else {
        setError(nameInput, nameErr, '');
      }

      if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
        setError(
          phoneInput,
          phoneErr,
          isBn
            ? 'অনুগ্রহ করে সঠিক ১০ সংখ্যার মোবাইল / হোয়াটসঅ্যাপ নম্বর দিন।'
            : 'Enter a valid 10-digit Indian mobile / WhatsApp number.'
        );
        valid = false;
      } else {
        setError(phoneInput, phoneErr, '');
      }

      if (!valid) return;

      var payload = {
        studentName: studentName,
        phone: '+91 ' + cleanPhone,
        center: centerInput.value,
        course: courseInput.value,
        qualification: qualInput.value,
      };

      submitToGoogleForm(payload);

      var formattedMsg = [
        'New Admission Enquiry — ' + INSTITUTE.nameEn + ' (' + INSTITUTE.nameBn + ')',
        '----------------------------------------',
        'Student Name: ' + studentName,
        'Phone / WhatsApp: +91 ' + cleanPhone,
        'Preferred Center: ' + centerInput.value,
        'Selected Course: ' + courseInput.value,
        'Class / Qualification: ' + qualInput.value,
        '----------------------------------------',
        'Please share admission details (₹100 Admission Fee) & upcoming batch timings.',
      ].join('\n');

      var waUrl = buildWhatsAppUrl(formattedMsg);

      summaryBox.innerHTML =
        '<div class="summary-box">' +
        '  <div class="summary-head">' +
        '    <span style="color:#047857;margin-top:2px">' +
        getSvgIcon('checkCircle', 'icon-md') +
        '</span>' +
        '    <div>' +
        '      <h4 class="summary-title">' +
        (isBn ? 'আপনার ভর্তির আবেদন প্রস্তুত!' : 'Enquiry Summary Ready to Send!') +
        '</h4>' +
        '      <p class="summary-desc">' +
        (isBn
          ? 'নিচের বাটনে ক্লিক করে সরাসরি হোয়াটসঅ্যাপে (' +
            INSTITUTE.primaryPhone +
            ') ' +
            INSTITUTE.nameBn +
            '-এ আপনার তথ্য পাঠিয়ে দিন।'
          : 'Click below to send your pre-filled admission details directly to ' +
            INSTITUTE.nameEn +
            ' on WhatsApp (' +
            INSTITUTE.primaryPhone +
            ').') +
        '</p>' +
        '    </div>' +
        '  </div>' +
        '  <pre class="summary-preview">' +
        escapeHtml(formattedMsg) +
        '</pre>' +
        '  <div class="summary-actions">' +
        '    <a href="' +
        escapeHtml(waUrl) +
        '" target="_blank" rel="noopener noreferrer" class="btn btn-emerald summary-wa-btn">' +
        getSvgIcon('whatsapp', 'icon-sm') +
        '<span>' +
        (isBn
          ? 'হোয়াটসঅ্যাপে পাঠান (' + INSTITUTE.primaryPhone + ')'
          : 'Submit via WhatsApp (' + INSTITUTE.primaryPhone + ')') +
        '</span></a>' +
        '    <button type="button" id="' +
        prefix +
        'CopyBtn" class="btn btn-outline-navy">' +
        getSvgIcon('copy', 'icon-sm') +
        '<span>' +
        (isBn ? 'কপি করুন' : 'Copy Summary') +
        '</span></button>' +
        '    <button type="button" id="' +
        prefix +
        'EditBtn" class="btn btn-soft">' +
        getSvgIcon('rotate', 'icon-sm') +
        '<span>' +
        (isBn ? 'পরিবর্তন করুন' : 'Edit') +
        '</span></button>' +
        '  </div>' +
        '</div>';

      formEl.classList.add('hidden');
      summaryBox.classList.remove('hidden');

      var copyBtn = document.getElementById(prefix + 'CopyBtn');
      if (copyBtn) {
        copyBtn.addEventListener('click', function () {
          copyToClipboard(formattedMsg, function () {
            copyBtn.innerHTML =
              getSvgIcon('check', 'icon-sm') + '<span>' + (isBn ? 'কপি হয়েছে' : 'Copied') + '</span>';
            setTimeout(function () {
              copyBtn.innerHTML =
                getSvgIcon('copy', 'icon-sm') + '<span>' + (isBn ? 'কপি করুন' : 'Copy Summary') + '</span>';
            }, 2200);
          });
        });
      }

      var editBtn = document.getElementById(prefix + 'EditBtn');
      if (editBtn) {
        editBtn.addEventListener('click', function () {
          summaryBox.classList.add('hidden');
          formEl.classList.remove('hidden');
        });
      }
    });
  }

  // Client-side image resize & JPEG compression for Passport Photo
  function compressImageFile(file, maxDim, quality, callback) {
    var reader = new FileReader();
    reader.onload = function (ev) {
      var rawDataUrl = ev.target && ev.target.result ? String(ev.target.result) : '';
      var img = new Image();
      img.onload = function () {
        var w = img.width || 350;
        var h = img.height || 450;
        if (w > maxDim || h > maxDim) {
          if (w >= h) {
            h = Math.round((h * maxDim) / w);
            w = maxDim;
          } else {
            w = Math.round((w * maxDim) / h);
            h = maxDim;
          }
        }
        try {
          var canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          var ctx = canvas.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          var compressed = canvas.toDataURL('image/jpeg', quality);
          callback(null, compressed);
        } catch (_err) {
          callback(null, rawDataUrl);
        }
      };
      img.onerror = function () {
        callback(new Error('Invalid image file'));
      };
      img.src = rawDataUrl;
    };
    reader.onerror = function () {
      callback(new Error('Could not read file'));
    };
    reader.readAsDataURL(file);
  }

  // Submit Post-Madhyamik Form to Apps Script (Photo + Text) and/or Google Form /formResponse (Text only)
  function submitMadhyamikBackend(payload) {
    var sentAppsScript = false;
    if (
      MADHYAMIK_FORM_CONFIG &&
      MADHYAMIK_FORM_CONFIG.appsScriptWebAppUrl &&
      /^https:\/\/script\.google\.com\//.test(String(MADHYAMIK_FORM_CONFIG.appsScriptWebAppUrl).trim()) &&
      typeof fetch === 'function'
    ) {
      try {
        fetch(String(MADHYAMIK_FORM_CONFIG.appsScriptWebAppUrl).trim(), {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            formType: 'Post-Madhyamik Mock Test & Admission',
            studentName: payload.studentName,
            guardianName: payload.guardianName,
            madhyamikYear: payload.madhyamikYear,
            annualIncome: payload.annualIncome,
            whatsapp: payload.whatsapp,
            photoName: payload.photoName,
            photoMimeType: 'image/jpeg',
            photoBase64: payload.photoDataUrl ? payload.photoDataUrl.split(',')[1] || '' : '',
          }),
        }).catch(function () {});
        sentAppsScript = true;
      } catch (_err) {}
    }

    // Text-only fallback to Google Form /formResponse (Google Forms does not accept file uploads anonymously)
    if (
      MADHYAMIK_FORM_CONFIG &&
      MADHYAMIK_FORM_CONFIG.googleFormResponseUrl &&
      /^https:\/\/docs\.google\.com\/forms\//.test(String(MADHYAMIK_FORM_CONFIG.googleFormResponseUrl).trim())
    ) {
      var gfUrl = String(MADHYAMIK_FORM_CONFIG.googleFormResponseUrl)
        .trim()
        .replace(/\/viewform(\?.*)?$/i, '/formResponse');
      var iframeId = 'vsMadhyamikGFormFrame';
      var iframe = document.getElementById(iframeId);
      if (!iframe) {
        iframe = document.createElement('iframe');
        iframe.id = iframeId;
        iframe.name = iframeId;
        iframe.className = 'hidden';
        iframe.setAttribute('aria-hidden', 'true');
        iframe.tabIndex = -1;
        document.body.appendChild(iframe);
      }
      var hiddenForm = document.createElement('form');
      hiddenForm.method = 'POST';
      hiddenForm.action = gfUrl;
      hiddenForm.target = iframeId;
      hiddenForm.className = 'hidden';
      var flds = MADHYAMIK_FORM_CONFIG.fields || {};
      var pairs = [
        [flds.studentName, payload.studentName],
        [flds.guardianName, payload.guardianName],
        [flds.madhyamikYear, payload.madhyamikYear],
        [flds.annualIncome, payload.annualIncome],
        [flds.whatsapp, payload.whatsapp],
      ];
      var count = 0;
      for (var i = 0; i < pairs.length; i++) {
        var key = pairs[i][0] ? String(pairs[i][0]).trim() : '';
        if (!key) continue;
        count++;
        var inp = document.createElement('input');
        inp.type = 'hidden';
        inp.name = key;
        inp.value = pairs[i][1] || '';
        hiddenForm.appendChild(inp);
      }
      if (count > 0) {
        document.body.appendChild(hiddenForm);
        try {
          hiddenForm.submit();
        } catch (_e) {}
        setTimeout(function () {
          if (hiddenForm && hiddenForm.parentNode) hiddenForm.parentNode.removeChild(hiddenForm);
        }, 1500);
      }
    }
    return sentAppsScript;
  }

  // Dedicated Post-Madhyamik Mock Test & Scholarship Admission Form
  function mountMadhyamikForm(mountEl, prefix) {
    if (!mountEl) return;
    var isBn = state.lang === 'bn';
    var currentYear = new Date().getFullYear();
    var years = [currentYear + 1, currentYear, currentYear - 1, currentYear - 2, currentYear - 3];
    var yearOptions =
      '<option value="">' +
      (isBn ? '-- মাধ্যমিকের বছর নির্বাচন করুন --' : '-- Select Madhyamik Year --') +
      '</option>';
    for (var y = 0; y < years.length; y++) {
      yearOptions += '<option value="' + years[y] + '">' + years[y] + '</option>';
    }
    yearOptions +=
      '<option value="Before ' +
      (currentYear - 3) +
      '">' +
      (isBn ? (currentYear - 3) + '-এর আগে' : 'Before ' + (currentYear - 3)) +
      '</option>';

    mountEl.innerHTML =
      '<form class="admission-form" id="' +
      prefix +
      'Form" novalidate>' +
      '  <div class="form-row-2">' +
      '    <div>' +
      '      <label class="form-label" for="' +
      prefix +
      'StudentName">' +
      (isBn ? 'ছাত্র / ছাত্রীর সম্পূর্ণ নাম *' : 'Student Full Name *') +
      '</label>' +
      '      <input type="text" id="' +
      prefix +
      'StudentName" class="form-control" placeholder="' +
      (isBn ? 'উদাহরণ: সৌম্যজিৎ মণ্ডল' : 'e.g. Soumyajit Mondal') +
      '" autocomplete="name" />' +
      '      <p class="form-error hidden" id="' +
      prefix +
      'StudentNameErr"></p>' +
      '    </div>' +
      '    <div>' +
      '      <label class="form-label" for="' +
      prefix +
      'GuardianName">' +
      (isBn ? 'অভিভাবকের নাম *' : "Guardian's Name *") +
      '</label>' +
      '      <input type="text" id="' +
      prefix +
      'GuardianName" class="form-control" placeholder="' +
      (isBn ? 'পিতা / মাতা / অভিভাবকের নাম' : 'Father / Mother / Guardian Name') +
      '" />' +
      '      <p class="form-error hidden" id="' +
      prefix +
      'GuardianNameErr"></p>' +
      '    </div>' +
      '  </div>' +
      '  <div class="form-row-2">' +
      '    <div>' +
      '      <label class="form-label" for="' +
      prefix +
      'Year">' +
      (isBn ? 'মাধ্যমিক পরীক্ষার বছর *' : 'Madhyamik Exam Year *') +
      '</label>' +
      '      <select id="' +
      prefix +
      'Year" class="form-control">' +
      yearOptions +
      '</select>' +
      '      <p class="form-error hidden" id="' +
      prefix +
      'YearErr"></p>' +
      '    </div>' +
      '    <div>' +
      '      <label class="form-label" for="' +
      prefix +
      'Income">' +
      (isBn ? 'পরিবারের বার্ষিক আয় (₹) *' : 'Annual Family Income (₹) *') +
      '</label>' +
      '      <input type="text" inputmode="numeric" id="' +
      prefix +
      'Income" class="form-control tabular-nums" placeholder="' +
      (isBn ? 'উদাহরণ: ₹60,000' : 'e.g. ₹60,000') +
      '" />' +
      '      <p class="form-error hidden" id="' +
      prefix +
      'IncomeErr"></p>' +
      '    </div>' +
      '  </div>' +
      '  <div>' +
      '    <label class="form-label" for="' +
      prefix +
      'Whatsapp">' +
      (isBn ? 'হোয়াটসঅ্যাপ নম্বর *' : 'WhatsApp Number *') +
      '</label>' +
      '    <input type="tel" inputmode="numeric" maxlength="14" id="' +
      prefix +
      'Whatsapp" class="form-control tabular-nums" placeholder="' +
      (isBn ? '১০ সংখ্যার হোয়াটসঅ্যাপ নম্বর' : '10-digit WhatsApp mobile number') +
      '" autocomplete="tel" />' +
      '    <p class="form-error hidden" id="' +
      prefix +
      'WhatsappErr"></p>' +
      '  </div>' +
      '  <div>' +
      '    <label class="form-label" for="' +
      prefix +
      'Photo">' +
      (isBn ? 'পাসপোর্ট সাইজ ছবি *' : 'Passport Size Photo *') +
      '</label>' +
      '    <div class="photo-upload-box" id="' +
      prefix +
      'PhotoBox">' +
      '      <div class="photo-preview-frame" id="' +
      prefix +
      'PhotoPreview">' +
      '        <span>' +
      (isBn ? 'ছবির প্রিভিউ' : 'Photo Preview') +
      '</span>' +
      '      </div>' +
      '      <div class="photo-upload-controls">' +
      '        <input type="file" id="' +
      prefix +
      'Photo" class="photo-file-input" accept="image/jpeg,image/png,image/webp" />' +
      '        <div class="photo-file-meta">' +
      '          <span id="' +
      prefix +
      'PhotoMeta">' +
      (isBn ? 'JPG / PNG পাসপোর্ট সাইজ ছবি আপলোড করুন' : 'Select JPG or PNG passport photo (max 5 MB)') +
      '</span>' +
      '          <button type="button" id="' +
      prefix +
      'PhotoClear" class="photo-remove-btn hidden">' +
      (isBn ? 'ছবি মুছুন' : 'Remove') +
      '</button>' +
      '        </div>' +
      '      </div>' +
      '    </div>' +
      '    <p class="photo-info-note">' +
      (isBn
        ? 'নোট: সরাসরি Google Form-এ ফাইল আপলোড করার জন্য গুগল অ্যাকাউন্টে লগইন প্রয়োজন হয়, তাই সাবমিট করার পর প্রিভিউ সহ হোয়াটসঅ্যাপ চ্যাটে ছবিটি সহজেই পাঠাতে পারবেন (অথবা Apps Script যুক্ত থাকলে স্বয়ংক্রিয়ভাবে Drive-এ সেভ হবে)।'
        : 'Note: Google Forms does not support anonymous file uploads directly via /formResponse, so your photo is previewed here for WhatsApp submission (or saved automatically to Google Drive if Apps Script is connected).') +
      '</p>' +
      '    <p class="form-error hidden" id="' +
      prefix +
      'PhotoErr"></p>' +
      '  </div>' +
      '  <div>' +
      '    <button type="submit" class="btn btn-crimson btn-lg btn-block">' +
      getSvgIcon('whatsapp', 'icon-sm') +
      '<span>' +
      (isBn ? 'মক টেস্ট ও ভর্তির আবেদন জমা দিন' : 'Submit Mock Test & Admission Form') +
      '</span>' +
      '    </button>' +
      '    <p class="form-footnote">' +
      (isBn
        ? 'মক টেস্টের সিলেবাস: ম্যাথ এবং জি.আই. · হোয়াটসঅ্যাপ সহায়তা: ' + INSTITUTE.primaryPhone
        : 'Mock Test Syllabus: Math & G.I. · Official WhatsApp: ' + INSTITUTE.primaryPhone) +
      '</p>' +
      '  </div>' +
      '</form>' +
      '<div id="' +
      prefix +
      'Summary" class="hidden"></div>';

    var formEl = document.getElementById(prefix + 'Form');
    var nameInput = document.getElementById(prefix + 'StudentName');
    var guardianInput = document.getElementById(prefix + 'GuardianName');
    var yearInput = document.getElementById(prefix + 'Year');
    var incomeInput = document.getElementById(prefix + 'Income');
    var waInput = document.getElementById(prefix + 'Whatsapp');
    var photoInput = document.getElementById(prefix + 'Photo');
    var photoBox = document.getElementById(prefix + 'PhotoBox');
    var photoPreview = document.getElementById(prefix + 'PhotoPreview');
    var photoMeta = document.getElementById(prefix + 'PhotoMeta');
    var photoClear = document.getElementById(prefix + 'PhotoClear');
    var summaryBox = document.getElementById(prefix + 'Summary');

    var nameErr = document.getElementById(prefix + 'StudentNameErr');
    var guardianErr = document.getElementById(prefix + 'GuardianNameErr');
    var yearErr = document.getElementById(prefix + 'YearErr');
    var incomeErr = document.getElementById(prefix + 'IncomeErr');
    var waErr = document.getElementById(prefix + 'WhatsappErr');
    var photoErr = document.getElementById(prefix + 'PhotoErr');

    var selectedPhoto = { dataUrl: '', name: '' };

    function setFieldErr(inputEl, errEl, message) {
      if (message) {
        if (inputEl) {
          inputEl.classList.add('has-error');
          inputEl.setAttribute('aria-invalid', 'true');
        }
        errEl.innerHTML = getSvgIcon('alert', 'icon-sm') + '<span>' + escapeHtml(message) + '</span>';
        errEl.classList.remove('hidden');
      } else {
        if (inputEl) {
          inputEl.classList.remove('has-error');
          inputEl.removeAttribute('aria-invalid');
        }
        errEl.innerHTML = '';
        errEl.classList.add('hidden');
      }
    }

    function resetPhotoPreview() {
      selectedPhoto.dataUrl = '';
      selectedPhoto.name = '';
      photoInput.value = '';
      photoBox.classList.remove('has-file');
      photoPreview.innerHTML = '<span>' + (isBn ? 'ছবির প্রিভিউ' : 'Photo Preview') + '</span>';
      photoMeta.textContent = isBn
        ? 'JPG / PNG পাসপোর্ট সাইজ ছবি আপলোড করুন'
        : 'Select JPG or PNG passport photo (max 5 MB)';
      photoClear.classList.add('hidden');
    }

    nameInput.addEventListener('input', function () {
      setFieldErr(nameInput, nameErr, '');
    });
    guardianInput.addEventListener('input', function () {
      setFieldErr(guardianInput, guardianErr, '');
    });
    yearInput.addEventListener('change', function () {
      setFieldErr(yearInput, yearErr, '');
    });
    incomeInput.addEventListener('input', function () {
      setFieldErr(incomeInput, incomeErr, '');
    });
    waInput.addEventListener('input', function () {
      setFieldErr(waInput, waErr, '');
    });

    photoClear.addEventListener('click', function () {
      resetPhotoPreview();
      setFieldErr(photoBox, photoErr, '');
    });

    photoInput.addEventListener('change', function () {
      var file = photoInput.files && photoInput.files[0];
      if (!file) {
        resetPhotoPreview();
        return;
      }
      if (!/^image\/(jpeg|jpg|png|webp)$/i.test(file.type)) {
        resetPhotoPreview();
        setFieldErr(
          photoBox,
          photoErr,
          isBn ? 'শুধুমাত্র JPG, PNG বা WEBP ছবি আপলোড করুন।' : 'Please select a JPG, PNG, or WEBP image file.'
        );
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        resetPhotoPreview();
        setFieldErr(
          photoBox,
          photoErr,
          isBn ? 'ছবির সাইজ ৫ MB-এর কম হতে হবে।' : 'Photo file size must be under 5 MB.'
        );
        return;
      }

      setFieldErr(photoBox, photoErr, '');
      compressImageFile(file, 600, 0.82, function (err, dataUrl) {
        if (err || !dataUrl) {
          resetPhotoPreview();
          setFieldErr(
            photoBox,
            photoErr,
            isBn ? 'ছবিটি প্রসেস করা যায়নি। অন্য ছবি দিন।' : 'Could not load image preview. Try another photo.'
          );
          return;
        }
        selectedPhoto.dataUrl = dataUrl;
        selectedPhoto.name = file.name;
        photoBox.classList.add('has-file');
        photoPreview.innerHTML =
          '<img src="' + escapeHtml(dataUrl) + '" alt="Selected passport size photo" />';
        photoMeta.textContent = file.name;
        photoClear.classList.remove('hidden');
      });
    });

    formEl.addEventListener('submit', function (e) {
      e.preventDefault();
      var valid = true;

      var sName = nameInput.value.trim();
      var gName = guardianInput.value.trim();
      var mYear = yearInput.value.trim();
      var rawIncome = incomeInput.value.trim();
      var cleanWa = waInput.value.replace(/\D/g, '');

      if (sName.length < 2) {
        setFieldErr(
          nameInput,
          nameErr,
          isBn ? 'অনুগ্রহ করে ছাত্র/ছাত্রীর সম্পূর্ণ নাম লিখুন।' : 'Please enter the student full name.'
        );
        valid = false;
      } else {
        setFieldErr(nameInput, nameErr, '');
      }

      if (gName.length < 2) {
        setFieldErr(
          guardianInput,
          guardianErr,
          isBn ? 'অনুগ্রহ করে অভিভাবকের নাম লিখুন।' : "Please enter the guardian's name."
        );
        valid = false;
      } else {
        setFieldErr(guardianInput, guardianErr, '');
      }

      if (!mYear) {
        setFieldErr(
          yearInput,
          yearErr,
          isBn ? 'মাধ্যমিক পরীক্ষার বছর নির্বাচন করুন।' : 'Please select Madhyamik exam year.'
        );
        valid = false;
      } else {
        setFieldErr(yearInput, yearErr, '');
      }

      if (!rawIncome || !/\d/.test(rawIncome)) {
        setFieldErr(
          incomeInput,
          incomeErr,
          isBn ? 'অনুগ্রহ করে পরিবারের বার্ষিক আয় লিখুন।' : 'Please enter annual family income.'
        );
        valid = false;
      } else {
        setFieldErr(incomeInput, incomeErr, '');
      }

      if (!/^[6-9]\d{9}$/.test(cleanWa)) {
        setFieldErr(
          waInput,
          waErr,
          isBn
            ? 'সঠিক ১০ সংখ্যার হোয়াটসঅ্যাপ নম্বর লিখুন।'
            : 'Enter a valid 10-digit Indian WhatsApp number.'
        );
        valid = false;
      } else {
        setFieldErr(waInput, waErr, '');
      }

      if (!selectedPhoto.dataUrl) {
        setFieldErr(
          photoBox,
          photoErr,
          isBn ? 'অনুগ্রহ করে পাসপোর্ট সাইজ ছবি আপলোড করুন।' : 'Please upload a passport-size photo.'
        );
        valid = false;
      } else {
        setFieldErr(photoBox, photoErr, '');
      }

      if (!valid) return;

      var payload = {
        studentName: sName,
        guardianName: gName,
        madhyamikYear: mYear,
        annualIncome: rawIncome,
        whatsapp: '+91 ' + cleanWa,
        photoName: selectedPhoto.name,
        photoDataUrl: selectedPhoto.dataUrl,
      };

      var sentAppsScript = submitMadhyamikBackend(payload);

      var formattedMsg = [
        'Post-Madhyamik Mock Test & Admission — ' + INSTITUTE.nameEn + ' (' + INSTITUTE.nameBn + ')',
        '----------------------------------------',
        'Student Name: ' + sName,
        "Guardian's Name: " + gName,
        'Madhyamik Year: ' + mYear,
        'Annual Income: ' + rawIncome,
        'WhatsApp No.: +91 ' + cleanWa,
        'Passport Photo: ' + (selectedPhoto.name || 'Attached'),
        '----------------------------------------',
        'Registering for Post-Madhyamik Sunday Mock Test (Math & G.I.) & Computer Admission.',
      ].join('\n');

      var waUrl = buildWhatsAppUrl(formattedMsg);

      summaryBox.innerHTML =
        '<div class="summary-box">' +
        '  <div class="summary-head">' +
        '    <span style="color:#047857;margin-top:2px">' +
        getSvgIcon('checkCircle', 'icon-md') +
        '</span>' +
        '    <div>' +
        '      <h4 class="summary-title">' +
        (isBn ? 'মক টেস্ট ও ভর্তির আবেদন প্রস্তুত!' : 'Admission & Mock Test Application Ready!') +
        '</h4>' +
        '      <p class="summary-desc">' +
        (isBn
          ? 'নিচের বাটনে ক্লিক করে হোয়াটসঅ্যাপে (' +
            INSTITUTE.primaryPhone +
            ') তথ্য পাঠান এবং চ্যাটে আপনার পাসপোর্ট ছবিটি অ্যাটাচ করে দিন।'
          : 'Click below to send your details to ' +
            INSTITUTE.primaryPhone +
            ' on WhatsApp, and attach your passport-size photo in the WhatsApp chat' +
            (sentAppsScript ? ' (also saved automatically to Google Drive/Sheet).' : '.')) +
        '</p>' +
        '    </div>' +
        '  </div>' +
        '  <div class="summary-photo-row">' +
        '    <img src="' +
        escapeHtml(selectedPhoto.dataUrl) +
        '" alt="Passport Photo" class="summary-photo-thumb" />' +
        '    <div class="summary-photo-meta">' +
        '      <strong>' +
        (isBn ? 'আপলোড করা পাসপোর্ট ছবি:' : 'Attached Passport Photo:') +
        '</strong><br />' +
        escapeHtml(selectedPhoto.name) +
        '    </div>' +
        '  </div>' +
        '  <pre class="summary-preview">' +
        escapeHtml(formattedMsg) +
        '</pre>' +
        '  <div class="summary-actions">' +
        '    <a href="' +
        escapeHtml(waUrl) +
        '" target="_blank" rel="noopener noreferrer" class="btn btn-emerald summary-wa-btn">' +
        getSvgIcon('whatsapp', 'icon-sm') +
        '<span>' +
        (isBn
          ? 'হোয়াটসঅ্যাপে পাঠান (' + INSTITUTE.primaryPhone + ')'
          : 'Send via WhatsApp (' + INSTITUTE.primaryPhone + ')') +
        '</span></a>' +
        '    <button type="button" id="' +
        prefix +
        'CopyBtn" class="btn btn-outline-navy">' +
        getSvgIcon('copy', 'icon-sm') +
        '<span>' +
        (isBn ? 'কপি করুন' : 'Copy Details') +
        '</span></button>' +
        '    <button type="button" id="' +
        prefix +
        'EditBtn" class="btn btn-soft">' +
        getSvgIcon('rotate', 'icon-sm') +
        '<span>' +
        (isBn ? 'পরিবর্তন করুন' : 'Edit') +
        '</span></button>' +
        '  </div>' +
        '</div>';

      formEl.classList.add('hidden');
      summaryBox.classList.remove('hidden');

      var copyBtn = document.getElementById(prefix + 'CopyBtn');
      if (copyBtn) {
        copyBtn.addEventListener('click', function () {
          copyToClipboard(formattedMsg, function () {
            copyBtn.innerHTML =
              getSvgIcon('check', 'icon-sm') + '<span>' + (isBn ? 'কপি হয়েছে' : 'Copied') + '</span>';
            setTimeout(function () {
              copyBtn.innerHTML =
                getSvgIcon('copy', 'icon-sm') + '<span>' + (isBn ? 'কপি করুন' : 'Copy Details') + '</span>';
            }, 2200);
          });
        });
      }

      var editBtn = document.getElementById(prefix + 'EditBtn');
      if (editBtn) {
        editBtn.addEventListener('click', function () {
          summaryBox.classList.add('hidden');
          formEl.classList.remove('hidden');
        });
      }
    });
  }

  // Silent Auto-Submission to Google Form via hidden iframe (works on all browsers incl. file://)
  function submitToGoogleForm(payload) {
    if (!GOOGLE_FORM_CONFIG || !GOOGLE_FORM_CONFIG.formResponseUrl) {
      return false;
    }

    var url = String(GOOGLE_FORM_CONFIG.formResponseUrl).trim();
    if (!/^https:\/\/docs\.google\.com\/forms\//.test(url)) {
      return false;
    }

    // Auto-convert viewform URL to formResponse if needed
    url = url.replace(/\/viewform(\?.*)?$/i, '/formResponse');

    var iframeId = 'vsGoogleFormTargetFrame';
    var iframe = document.getElementById(iframeId);
    if (!iframe) {
      iframe = document.createElement('iframe');
      iframe.id = iframeId;
      iframe.name = iframeId;
      iframe.className = 'hidden';
      iframe.setAttribute('aria-hidden', 'true');
      iframe.tabIndex = -1;
      document.body.appendChild(iframe);
    }

    var hiddenForm = document.createElement('form');
    hiddenForm.method = 'POST';
    hiddenForm.action = url;
    hiddenForm.target = iframeId;
    hiddenForm.className = 'hidden';

    var fields = GOOGLE_FORM_CONFIG.fields || {};
    var mapping = [
      { entryKey: fields.studentName, value: payload.studentName },
      { entryKey: fields.phone, value: payload.phone },
      { entryKey: fields.center, value: payload.center },
      { entryKey: fields.qualification, value: payload.qualification },
      { entryKey: fields.course, value: payload.course },
    ];

    var hasFields = false;
    for (var i = 0; i < mapping.length; i++) {
      var entryName = mapping[i].entryKey ? String(mapping[i].entryKey).trim() : '';
      if (!entryName) continue;
      hasFields = true;
      var input = document.createElement('input');
      input.type = 'hidden';
      input.name = entryName;
      input.value = mapping[i].value || '';
      hiddenForm.appendChild(input);
    }

    if (!hasFields) {
      return false;
    }

    document.body.appendChild(hiddenForm);
    try {
      hiddenForm.submit();
    } catch (_err) {
      // Fail gracefully without interrupting WhatsApp enquiry flow
    }

    setTimeout(function () {
      if (hiddenForm && hiddenForm.parentNode) {
        hiddenForm.parentNode.removeChild(hiddenForm);
      }
    }, 1500);

    return true;
  }

  // Clipboard helper with fallback for file:// protocol
  function copyToClipboard(text, onDone) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(onDone, function () {
        fallbackCopy(text, onDone);
      });
    } else {
      fallbackCopy(text, onDone);
    }
  }

  function fallbackCopy(text, onDone) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try {
      document.execCommand('copy');
    } catch (_err) {
      // Ignore if blocked by browser
    }
    document.body.removeChild(ta);
    if (onDone) onDone();
  }

  // Modal Management
  function openModal(mode, presetCourse, presetCenter) {
    state.modalMode = mode;
    if (presetCourse) state.presetCourse = presetCourse;
    if (presetCenter) state.presetCenter = presetCenter;

    var backdrop = document.getElementById('infoModalBackdrop');
    var kicker = document.getElementById('modalKicker');
    var title = document.getElementById('modalTitle');
    var body = document.getElementById('modalBody');
    if (!backdrop || !body) return;

    var isBn = state.lang === 'bn';
    kicker.textContent = isBn ? INSTITUTE.nameBn : INSTITUTE.nameUpperEn;

    if (mode === 'apply') {
      title.textContent = isBn
        ? 'অনলাইন রেজিস্ট্রেশন ও ভর্তির ফর্ম'
        : 'Online Registration & Quick Enquiry';
      mountAdmissionForm(body, 'modal', state.presetCourse, state.presetCenter);
    } else if (mode === 'certificate') {
      title.textContent = isBn
        ? 'সার্টিফিকেট ভেরিফিকেশন ও হোম ডেলিভারি'
        : 'Certificate Verification & Home Delivery';

      var certWaUrl = buildWhatsAppUrl(
        'Hello ' + INSTITUTE.nameEn + ', I want to verify or enquire about an AIYCSM Computer Certificate.'
      );

      body.innerHTML =
        '<div class="info-card-block">' +
        '  <span style="color:#0B1F44;margin-top:2px">' +
        getSvgIcon('shield', 'icon-md') +
        '</span>' +
        '  <div>' +
        '    <p class="info-card-title">' +
        (isBn
          ? 'অল ইন্ডিয়া যুবা কম্পিউটার সাক্ষরতা মিশন (AIYCSM) অনুমোদিত'
          : 'All India Yuva Computer Saksharata Mission (AIYCSM)') +
        '</p>' +
        '    <p class="info-card-text">' +
        (isBn
          ? INSTITUTE.nameBn +
            '-এর প্রতিটি কোর্স শেষে পরীক্ষা দিয়ে ভারত সরকার অনুমোদিত AIYCSM সার্টিফিকেট প্রদান করা হয়, যা রেলওয়ে, স্কুল, অফিস ও সমস্ত সরকারি-বেসরকারি চাকরিতে বৈধ।'
          : 'Every student completing an examination through ' +
            INSTITUTE.nameEn +
            ' receives a verified AIYCSM certificate with registration & enrollment ID, valid for Railway, State/Central Govt., School, and Private sector recruitment across India.') +
        '</p>' +
        '  </div>' +
        '</div>' +
        '<div class="info-card-block">' +
        '  <span class="text-crimson" style="margin-top:2px">' +
        getSvgIcon('mail', 'icon-md') +
        '</span>' +
        '  <div>' +
        '    <p class="info-card-title">' +
        (isBn ? 'ডাকযোগে হার্ড-কপি সার্টিফিকেট হোম ডেলিভারি' : 'Hard Copy Delivery by Indian Post / Courier') +
        '</p>' +
        '    <p class="info-card-text">' +
        (isBn
          ? 'যে সকল শিক্ষার্থী দূরবর্তী স্থানে থাকেন, তাদের জন্য ডাকযোগে/পোস্টের মাধ্যমে সরাসরি বাড়ির ঠিকানায় হার্ড-কপি সার্টিফিকেট পাঠানোর ব্যবস্থা রয়েছে।'
          : 'Students residing outside our branch towns or working professionals can opt for hard-copy certificate dispatch directly to their verified home postal address.') +
        '</p>' +
        '  </div>' +
        '</div>' +
        '<div class="modal-action-row">' +
        '  <a href="' +
        escapeHtml(certWaUrl) +
        '" target="_blank" rel="noopener noreferrer" class="btn btn-emerald">' +
        getSvgIcon('whatsapp', 'icon-sm') +
        '<span>' +
        (isBn ? 'হোয়াটসঅ্যাপে যাচাই করুন' : 'Verify via WhatsApp') +
        '</span></a>' +
        '  <a href="tel:+91' +
        INSTITUTE.primaryPhone +
        '" class="btn btn-soft tabular-nums">' +
        getSvgIcon('phone', 'icon-sm text-crimson') +
        '<span>' +
        INSTITUTE.primaryPhone +
        '</span></a>' +
        '</div>';
    } else if (mode === 'policy') {
      title.textContent = isBn ? 'ভর্তি নিয়মাবলী ও ফি সংক্রান্ত তথ্য' : 'Admission Policy & Fee Structure';
      body.innerHTML =
        '<div class="info-card-block">' +
        '  <span style="color:#0B1F44;margin-top:2px">' +
        getSvgIcon('fileText', 'icon-md') +
        '</span>' +
        '  <div>' +
        '    <p class="info-card-title">' +
        (isBn ? 'সহজ ও স্বচ্ছ ভর্তি প্রক্রিয়া' : 'Simple, Transparent Admission Process') +
        '</p>' +
        '    <ul class="policy-list">' +
        '      <li>' +
        (isBn
          ? 'সকল শাখায় ভর্তি ফি মাত্র ১০০ টাকা এবং অত্যন্ত স্বল্প মাসিক ফি।'
          : 'Admission Fee is only ₹100 (ভর্তি ফি মাত্র ১০০ টাকা) across all branches.') +
        '</li>' +
        '      <li>' +
        (isBn
          ? 'প্রয়োজনীয় নথি: ২ কপি পাসপোর্ট ছবি, আধার কার্ডের ফটোকপি এবং সর্বশেষ পরীক্ষার মার্কশিট (ডিপ্লোমা কোর্সের জন্য)।'
          : 'Documents needed: 2 passport-size photos, Aadhaar Card / Birth Certificate copy, and last exam marksheet (for Diploma/PGDCA).') +
        '</li>' +
        '      <li>' +
        (isBn
          ? 'মেধাবী ও আর্থিকভাবে পিছিয়ে পড়া ছাত্রছাত্রীদের জন্য বিশেষ স্কলারশিপের ব্যবস্থা রয়েছে।'
          : 'Merit-based scholarship discounts available for deserving and financially constrained students.') +
        '</li>' +
        '      <li>' +
        (isBn
          ? 'স্কুল-কলেজের ছাত্রছাত্রী, গৃহিণী এবং কর্মজীবীদের জন্য আলাদা ও সুবিধাজনক ব্যাচ টাইমিং।'
          : 'Flexible batch shifts available for school students, college students, homemakers, and working professionals.') +
        '</li>' +
        '    </ul>' +
        '  </div>' +
        '</div>';
    }

    backdrop.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    var backdrop = document.getElementById('infoModalBackdrop');
    if (backdrop) backdrop.classList.add('hidden');
    document.body.style.overflow = '';
    state.modalMode = null;
  }

  // Master Render Function
  function renderAll() {
    applyStaticTranslations();
    renderHighlights();
    renderCategoryTabs();
    renderCourses();
    renderMentors();
    renderCenters();
    mountMadhyamikForm(document.getElementById('madhyamikFormMount'), 'madhyamik');
    mountAdmissionForm(
      document.getElementById('inlineFormMount'),
      'inline',
      state.presetCourse,
      state.presetCenter
    );
    if (state.modalMode) {
      openModal(state.modalMode, state.presetCourse, state.presetCenter);
    }
    if (promoState.built) {
      updatePromoSlideUI();
    }
  }

  function findClosest(target, selector) {
    var el = target && target.nodeType === 1 ? target : target && target.parentElement;
    return el && typeof el.closest === 'function' ? el.closest(selector) : null;
  }

  // Event Wiring
  function bindEvents() {
    // Desktop language buttons
    document.addEventListener('click', function (e) {
      var langBtn = findClosest(e.target, '[data-set-lang]');
      if (langBtn) {
        var nextLang = langBtn.getAttribute('data-set-lang');
        if (nextLang === 'en' || nextLang === 'bn') {
          state.lang = nextLang;
          renderAll();
        }
        return;
      }

      // Category tab buttons
      var catBtn = findClosest(e.target, '[data-category]');
      if (catBtn) {
        state.activeCategory = catBtn.getAttribute('data-category') || 'all';
        renderCategoryTabs();
        renderCourses();
        return;
      }

      // Modal open triggers
      var modalTrigger = findClosest(e.target, '[data-open-modal]');
      if (modalTrigger) {
        var mode = modalTrigger.getAttribute('data-open-modal');
        var presetCourse = modalTrigger.getAttribute('data-preset-course') || '';
        var presetCenter = modalTrigger.getAttribute('data-preset-center') || '';

        // Close mobile drawer if open
        closeMobileDrawer();
        openModal(mode, presetCourse, presetCenter);
        return;
      }
    });

    // Mobile language toggle
    var mobileLangToggle = document.getElementById('mobileLangToggle');
    if (mobileLangToggle) {
      mobileLangToggle.addEventListener('click', function () {
        state.lang = state.lang === 'en' ? 'bn' : 'en';
        renderAll();
      });
    }

    // Mobile menu drawer toggle
    var mobileMenuBtn = document.getElementById('mobileMenuBtn');
    var mobileDrawer = document.getElementById('mobileDrawer');
    var menuIconOpen = document.getElementById('menuIconOpen');
    var menuIconClose = document.getElementById('menuIconClose');

    function closeMobileDrawer() {
      if (!mobileDrawer || !mobileMenuBtn) return;
      mobileDrawer.classList.add('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
      if (menuIconOpen) menuIconOpen.classList.remove('hidden');
      if (menuIconClose) menuIconClose.classList.add('hidden');
    }

    if (mobileMenuBtn && mobileDrawer) {
      mobileMenuBtn.addEventListener('click', function () {
        var isHidden = mobileDrawer.classList.contains('hidden');
        mobileDrawer.classList.toggle('hidden', !isHidden);
        mobileMenuBtn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
        if (menuIconOpen) menuIconOpen.classList.toggle('hidden', isHidden);
        if (menuIconClose) menuIconClose.classList.toggle('hidden', !isHidden);
      });

      var mobileLinks = mobileDrawer.querySelectorAll('a');
      for (var i = 0; i < mobileLinks.length; i++) {
        mobileLinks[i].addEventListener('click', closeMobileDrawer);
      }
    }

    // Course Search input & clear button
    var searchInput = document.getElementById('courseSearchInput');
    var searchClear = document.getElementById('courseSearchClear');
    var resetBtn = document.getElementById('resetCoursesBtn');

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        state.searchQuery = searchInput.value;
        if (searchClear) {
          searchClear.classList.toggle('hidden', !state.searchQuery);
        }
        renderCourses();
      });
    }

    if (searchClear) {
      searchClear.addEventListener('click', function () {
        state.searchQuery = '';
        if (searchInput) searchInput.value = '';
        searchClear.classList.add('hidden');
        renderCourses();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        state.searchQuery = '';
        state.activeCategory = 'all';
        if (searchInput) searchInput.value = '';
        if (searchClear) searchClear.classList.add('hidden');
        renderCategoryTabs();
        renderCourses();
      });
    }

    // Modal close events
    var modalCloseBtn = document.getElementById('modalCloseBtn');
    var modalBackdrop = document.getElementById('infoModalBackdrop');

    if (modalCloseBtn) {
      modalCloseBtn.addEventListener('click', closeModal);
    }

    if (modalBackdrop) {
      modalBackdrop.addEventListener('click', function (e) {
        if (e.target === modalBackdrop) closeModal();
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (state.modalMode) closeModal();
        if (promoState.isOpen) closePromoModal();
      } else if (promoState.isOpen) {
        if (e.key === 'ArrowRight') {
          goToPromoSlide(promoState.index + 1);
          restartPromoAutoSlide();
        } else if (e.key === 'ArrowLeft') {
          goToPromoSlide(promoState.index - 1);
          restartPromoAutoSlide();
        }
      }
    });

    bindPromoCarouselEvents();
  }

  /* ========================================================================
     Promotional Sliding Popup Modal (8 Posters Auto-Carousel)
     ======================================================================== */
  var PROMO_POSTERS = [
    {
      src: './assets/aistudio/WhatsApp_Image_2026-11-24_at_6.07.41_PM__1__a7cd8528.jpeg',
      title: {
        en: 'Tally with GST (বাংলা ভাষায়) — Starting From January!',
        bn: 'ট্যালি ও GST (বাংলা ভাষায়) — আগামী জানুয়ারি থেকে শুরু!',
      },
      topic: 'Tally Prime with GST (Starting From January)',
    },
    {
      src: './assets/aistudio/image_82cc48cd.png',
      title: {
        en: 'Post-Madhyamik Mock Test & Scholarship (Up to 100% Free Course)',
        bn: 'মাধ্যমিক পরীক্ষা শেষে মক টেস্ট ও স্কলারশিপ (১০০% ফ্রি কোর্স সুযোগ)',
      },
      topic: 'Post-Madhyamik Mock Test & Computer Admission Scholarship',
    },
    {
      src: './assets/aistudio/WhatsApp_Image_2026-11-24_at_6.07.41_PM_64cdd760.jpeg',
      title: {
        en: 'Admission Going On — Computer Training Courses',
        bn: 'ভর্তি চলছে! কম্পিউটার প্রশিক্ষণ কোর্সসমূহ',
      },
      topic: 'Computer Training Courses Admission',
    },
    {
      src: './assets/aistudio/WhatsApp_Image_2026-11-24_at_6.07.42_PM__1__9bfbfe4e.jpeg',
      title: {
        en: 'Admission Fee Only ₹100 · Ramakrishna Mission Alumni Led',
        bn: 'ভর্তি ফি মাত্র ১০০ টাকা · রামকৃষ্ণ মিশন প্রাক্তনী পরিচালিত',
      },
      topic: '₹100 Admission Fee & Scholarship Batch',
    },
    {
      src: './assets/aistudio/WhatsApp_Image_2026-11-24_at_6.07.43_PM_9fe671b5.jpeg',
      title: {
        en: 'Post-Madhyamik Special Basic Computer Batch (3 & 6 Months)',
        bn: 'মাধ্যমিক পরীক্ষার্থীদের জন্য বিশেষ কম্পিউটার কোর্স',
      },
      topic: 'Post-Madhyamik Special Computer Batch',
    },
    {
      src: './assets/aistudio/WhatsApp_Image_2026-11-24_at_6.07.42_PM_3a2c063e.jpeg',
      title: {
        en: 'AIYCSM Affiliated · Govt. Approved Computer Certificates',
        bn: 'AIYCSM অনুমোদিত · আনুষ্ঠানিক কম্পিউটার সার্টিফিকেট',
      },
      topic: 'AIYCSM Govt. Approved Computer Certificate',
    },
    {
      src: './assets/aistudio/WhatsApp_Image_2026-11-24_at_6.07.42_PM__2__01926e4b.jpeg',
      title: {
        en: 'Learn Computers with Govt. Approved Certificate for All Classes',
        bn: 'যেকোনো ক্লাসের জন্য কম্পিউটার শেখা ও সরকারি সার্টিফিকেট',
      },
      topic: 'School & Diploma Courses with Govt. Certificate',
    },
    {
      src: './assets/aistudio/WhatsApp_Image_2026-11-24_at_6.07.43_PM__1__097c327c.jpeg',
      title: {
        en: 'AIYCSM 100% Practical Classes — Diploma, Coding & School Board',
        bn: 'AIYCSM ১০০% প্র্যাকটিক্যাল ক্লাস — ডিপ্লোমা ও কোডিং',
      },
      topic: 'AIYCSM Practical Computer Courses',
    },
    {
      src: './assets/aistudio/WhatsApp_Image_2026-11-24_at_6.07.36_PM_a37324b5.jpeg',
      title: {
        en: 'Meet Our Mentors — Professional Computer & AI Courses',
        bn: 'আমাদের মেন্টর ও প্রফেশনাল কম্পিউটার কোর্সসমূহ',
      },
      topic: 'Professional Computer, Programming & AI Courses',
    },
  ];

  var promoState = {
    isOpen: false,
    index: 0,
    timerId: null,
    isPaused: false,
    built: false,
    touchStartX: 0,
    touchStartY: 0,
    touchDeltaX: 0,
  };

  function buildPromoSlides() {
    var track = document.getElementById('promoTrack');
    var dotsWrap = document.getElementById('promoDots');
    if (!track || !dotsWrap) return;

    var slidesHtml = '';
    var dotsHtml = '';

    for (var i = 0; i < PROMO_POSTERS.length; i++) {
      var p = PROMO_POSTERS[i];
      slidesHtml +=
        '<div class="promo-slide">' +
        '  <img src="' +
        escapeHtml(p.src) +
        '" alt="' +
        escapeHtml(p.title.en + ' — ' + INSTITUTE.nameEn) +
        '" class="promo-img" loading="' +
        (i === 0 ? 'eager' : 'lazy') +
        '" referrerpolicy="no-referrer" />' +
        '</div>';

      dotsHtml +=
        '<button type="button" class="promo-dot' +
        (i === 0 ? ' is-active' : '') +
        '" role="tab" aria-selected="' +
        (i === 0 ? 'true' : 'false') +
        '" aria-label="Slide ' +
        (i + 1) +
        ' of ' +
        PROMO_POSTERS.length +
        '" data-promo-dot="' +
        i +
        '"></button>';
    }

    track.innerHTML = slidesHtml;
    dotsWrap.innerHTML = dotsHtml;
    promoState.built = true;
  }

  function updatePromoSlideUI() {
    var track = document.getElementById('promoTrack');
    var counter = document.getElementById('promoCounter');
    var titleEl = document.getElementById('promoModalTitle');
    var waBtn = document.getElementById('promoWaBtn');
    var dots = document.querySelectorAll('[data-promo-dot]');

    var total = PROMO_POSTERS.length;
    var active = PROMO_POSTERS[promoState.index];

    if (track) {
      track.style.transform = 'translateX(-' + promoState.index * 100 + '%)';
    }
    if (counter) {
      counter.textContent = promoState.index + 1 + ' / ' + total;
    }
    if (titleEl && active) {
      titleEl.textContent = active.title[state.lang];
    }
    if (waBtn && active) {
      var msg =
        state.lang === 'en'
          ? 'Hello ' +
            INSTITUTE.nameEn +
            ', I saw your notice "' +
            active.topic +
            '" on the website. Please share admission and batch details.'
          : 'নমস্কার ' +
            INSTITUTE.nameBn +
            ', ওয়েবসাইটে "' +
            active.title.bn +
            '" নোটিশটি দেখেছি। অনুগ্রহ করে ভর্তি ও ব্যাচের বিস্তারিত জানান।';
      waBtn.href = buildWhatsAppUrl(msg);
    }

    for (var i = 0; i < dots.length; i++) {
      var isCurrent = i === promoState.index;
      dots[i].classList.toggle('is-active', isCurrent);
      dots[i].setAttribute('aria-selected', isCurrent ? 'true' : 'false');
    }
  }

  function goToPromoSlide(nextIdx) {
    var total = PROMO_POSTERS.length;
    promoState.index = ((nextIdx % total) + total) % total;
    updatePromoSlideUI();
  }

  function stopPromoAutoSlide() {
    if (promoState.timerId) {
      clearInterval(promoState.timerId);
      promoState.timerId = null;
    }
  }

  function startPromoAutoSlide() {
    stopPromoAutoSlide();
    if (!promoState.isOpen || promoState.isPaused) return;
    promoState.timerId = setInterval(function () {
      if (promoState.isOpen && !promoState.isPaused) {
        goToPromoSlide(promoState.index + 1);
      }
    }, 4000);
  }

  function restartPromoAutoSlide() {
    if (promoState.isOpen && !promoState.isPaused) {
      startPromoAutoSlide();
    }
  }

  function openPromoModal(resetToFirst) {
    var backdrop = document.getElementById('promoModalBackdrop');
    if (!backdrop) return;

    if (!promoState.built) {
      buildPromoSlides();
    }
    if (resetToFirst) {
      promoState.index = 0;
    }

    // Ensure info modal isn't stacked underneath
    if (state.modalMode) {
      closeModal();
    }

    promoState.isOpen = true;
    promoState.isPaused = false;
    updatePromoSlideUI();
    backdrop.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    startPromoAutoSlide();
  }

  function closePromoModal() {
    var backdrop = document.getElementById('promoModalBackdrop');
    if (backdrop) backdrop.classList.add('hidden');
    promoState.isOpen = false;
    stopPromoAutoSlide();
    if (!state.modalMode) {
      document.body.style.overflow = '';
    }
  }

  function bindPromoCarouselEvents() {
    var backdrop = document.getElementById('promoModalBackdrop');
    var dialog = document.getElementById('promoDialog');
    var stage = document.getElementById('promoStage');
    var closeBtn = document.getElementById('promoCloseBtn');
    var prevBtn = document.getElementById('promoPrevBtn');
    var nextBtn = document.getElementById('promoNextBtn');

    // Reopen triggers anywhere on page
    document.addEventListener('click', function (e) {
      var openTrigger = findClosest(e.target, '[data-open-promo]');
      if (openTrigger) {
        // Close mobile drawer if open
        var mobileDrawer = document.getElementById('mobileDrawer');
        var mobileMenuBtn = document.getElementById('mobileMenuBtn');
        var menuIconOpen = document.getElementById('menuIconOpen');
        var menuIconClose = document.getElementById('menuIconClose');
        if (mobileDrawer && !mobileDrawer.classList.contains('hidden')) {
          mobileDrawer.classList.add('hidden');
          if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'false');
          if (menuIconOpen) menuIconOpen.classList.remove('hidden');
          if (menuIconClose) menuIconClose.classList.add('hidden');
        }
        openPromoModal(false);
        return;
      }

      var dotBtn = findClosest(e.target, '[data-promo-dot]');
      if (dotBtn) {
        var idx = parseInt(dotBtn.getAttribute('data-promo-dot'), 10);
        if (!isNaN(idx)) {
          goToPromoSlide(idx);
          restartPromoAutoSlide();
        }
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', closePromoModal);
    }

    if (backdrop) {
      backdrop.addEventListener('click', function (e) {
        if (e.target === backdrop) closePromoModal();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        goToPromoSlide(promoState.index - 1);
        restartPromoAutoSlide();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        goToPromoSlide(promoState.index + 1);
        restartPromoAutoSlide();
      });
    }

    // Pause on hover over poster / dialog
    if (dialog) {
      dialog.addEventListener('mouseenter', function () {
        promoState.isPaused = true;
        stopPromoAutoSlide();
      });
      dialog.addEventListener('mouseleave', function () {
        promoState.isPaused = false;
        if (promoState.isOpen) startPromoAutoSlide();
      });
    }

    // Touch swipe & touch pause on mobile
    if (stage) {
      stage.addEventListener(
        'touchstart',
        function (e) {
          if (!e.touches || e.touches.length !== 1) return;
          promoState.isPaused = true;
          stopPromoAutoSlide();
          promoState.touchStartX = e.touches[0].clientX;
          promoState.touchStartY = e.touches[0].clientY;
          promoState.touchDeltaX = 0;
        },
        { passive: true }
      );

      stage.addEventListener(
        'touchmove',
        function (e) {
          if (!e.touches || e.touches.length !== 1) return;
          var dx = e.touches[0].clientX - promoState.touchStartX;
          var dy = e.touches[0].clientY - promoState.touchStartY;
          if (Math.abs(dx) > Math.abs(dy)) {
            promoState.touchDeltaX = dx;
          }
        },
        { passive: true }
      );

      stage.addEventListener(
        'touchend',
        function () {
          if (Math.abs(promoState.touchDeltaX) >= 40) {
            if (promoState.touchDeltaX < 0) {
              goToPromoSlide(promoState.index + 1);
            } else {
              goToPromoSlide(promoState.index - 1);
            }
          }
          promoState.touchDeltaX = 0;
          promoState.isPaused = false;
          if (promoState.isOpen) startPromoAutoSlide();
        },
        { passive: true }
      );
    }
  }

  // Initialize on DOM Ready — open promotional carousel immediately on every load
  function initApp() {
    bindEvents();
    renderAll();
    buildPromoSlides();
    openPromoModal(true);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})();

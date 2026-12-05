import { useState } from 'react';
import { Language } from './data/siteData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WhyChooseUs } from './components/WhyChooseUs';
import { CourseCatalog } from './components/CourseCatalog';
import { MentorsSection } from './components/MentorsSection';
import { CentersSection } from './components/CentersSection';
import { ContactAdmissionSection } from './components/ContactAdmissionSection';
import { Footer } from './components/Footer';
import { InfoModal, ModalMode } from './components/InfoModal';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [selectedCourse, setSelectedCourse] = useState<string>('');
  const [selectedCenter, setSelectedCenter] = useState<string>('');

  const handleOpenApply = (courseName?: string) => {
    if (courseName) {
      setSelectedCourse(courseName);
    }
    setModalMode('apply');
  };

  const handleApplyAtCenter = (centerName: string) => {
    setSelectedCenter(centerName);
    setModalMode('apply');
  };

  return (
    <div className={`min-h-screen flex flex-col bg-white text-[#0B1F44] ${lang === 'bn' ? 'lang-bn' : ''}`}>
      <Navbar
        lang={lang}
        onToggleLang={setLang}
        onOpenApply={() => handleOpenApply()}
      />

      <main className="flex-1">
        <Hero lang={lang} onOpenApply={() => handleOpenApply()} />

        <WhyChooseUs
          lang={lang}
          onOpenApply={handleOpenApply}
          onOpenCertInfo={() => setModalMode('certificate')}
        />

        <CourseCatalog
          lang={lang}
          onEnquireCourse={(courseTitle) => handleOpenApply(courseTitle)}
        />

        <MentorsSection lang={lang} />

        <CentersSection
          lang={lang}
          onApplyAtCenter={handleApplyAtCenter}
        />

        <ContactAdmissionSection
          lang={lang}
          defaultCourse={selectedCourse}
          defaultCenter={selectedCenter}
        />
      </main>

      <Footer
        lang={lang}
        onOpenCertInfo={() => setModalMode('certificate')}
        onOpenPolicy={() => setModalMode('policy')}
        onOpenApply={() => handleOpenApply()}
      />

      <InfoModal
        mode={modalMode}
        lang={lang}
        defaultCourse={selectedCourse}
        defaultCenter={selectedCenter}
        onClose={() => setModalMode(null)}
      />
    </div>
  );
}

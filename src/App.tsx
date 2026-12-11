import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import {
  AchievementsSection,
  EducationSection,
  LeadershipSection,
} from './components/AchievementsEducationLeadership';
import { ContactSection, Footer } from './components/ContactFooter';
import { ExperienceSection } from './components/ExperienceSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { StatsStrip } from './components/StatsStrip';
import { TechStackSection } from './components/TechStackSection';
import { Language, navItems } from './data/portfolio';

export function App() {
  const [lang, setLang] = useState<Language>('vi');
  const [activeSection, setActiveSection] = useState<string>('');
  const [resumeOpen, setResumeOpen] = useState(false);

  // Keep <html lang="..."> synced with toggle
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Scroll-spy observer for navbar active pill
  useEffect(() => {
    const sectionIds = navItems.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-30% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));

    const handleTopReset = () => {
      if (window.scrollY < 260) {
        setActiveSection('');
      }
    };
    window.addEventListener('scroll', handleTopReset, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleTopReset);
    };
  }, []);

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'vi' ? 'en' : 'vi'));
  };

  return (
    <div className="min-h-screen bg-[#08090d] text-zinc-100">
      <Navbar
        lang={lang}
        onToggleLang={handleToggleLang}
        activeSection={activeSection}
      />

      <main>
        <HeroSection lang={lang} onOpenResume={() => setResumeOpen(true)} />
        <StatsStrip lang={lang} />
        <AboutSection lang={lang} />
        <ProjectsSection lang={lang} />
        <ExperienceSection lang={lang} />
        <ExpertiseSection lang={lang} />
        <TechStackSection lang={lang} />
        <AchievementsSection lang={lang} />
        <EducationSection lang={lang} />
        <LeadershipSection lang={lang} />
        <ContactSection lang={lang} />
      </main>

      <Footer lang={lang} />

      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        lang={lang}
      />
    </div>
  );
}

export default App;

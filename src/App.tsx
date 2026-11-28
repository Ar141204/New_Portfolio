import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import type { ProjectItem } from './data/portfolioData';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { AboutExperienceSection } from './components/AboutExperienceSection';
import { SkillsCredentialsSection } from './components/SkillsCredentialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { BackToTopButton } from './components/BackToTopButton';
import { PrintResume } from './components/PrintResume';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { SoundProvider } from './context/SoundContext';

function PortfolioShell() {
  const { t } = useLanguage();
  const [prefilledTopic, setPrefilledTopic] = useState<string>('');

  useEffect(() => {
    const canonicalUrl = window.location.origin + window.location.pathname;
    const ogImageUrl = `${window.location.origin}/og-card.jpg`;

    let canonicalLink = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonicalUrl;

    const upsertMeta = (
      attr: 'property' | 'name',
      key: string,
      value: string
    ) => {
      let tag = document.querySelector<HTMLMetaElement>(
        `meta[${attr}="${key}"]`
      );
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attr, key);
        document.head.appendChild(tag);
      }
      tag.content = value;
    };

    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', ogImageUrl);
    upsertMeta('name', 'twitter:image', ogImageUrl);
  }, []);

  const handleRequestDemo = (project: ProjectItem) => {
    setPrefilledTopic(`${project.title} — ${t.contact.demoRequestSuffix}`);
    window.setTimeout(() => {
      const contactEl = document.getElementById('contact');
      contactEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const messageInput = document.getElementById('contact-message');
      if (messageInput instanceof HTMLTextAreaElement) {
        messageInput.focus({ preventScroll: true });
      }
    }, 120);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="screen-portfolio min-h-screen overflow-x-clip bg-white text-black print:hidden">
        <ScrollProgressBar />
        <CustomCursor />
        <Navbar />
        <main>
          <HeroSection />
          <ProjectsSection onRequestDemo={handleRequestDemo} />
          <AboutExperienceSection />
          <SkillsCredentialsSection />
          <ContactSection prefilledTopic={prefilledTopic} />
        </main>
        <Footer />
        <BackToTopButton />
      </div>
      <PrintResume />
    </MotionConfig>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <SoundProvider>
        <PortfolioShell />
      </SoundProvider>
    </LanguageProvider>
  );
}

export default App;

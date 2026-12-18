import { useRef } from 'react';
import { AboutSection } from './components/AboutSection';
import { CasesSection } from './components/CasesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { MotionShowcaseSection } from './components/MotionShowcaseSection';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { useSiteMotion } from './hooks/useSiteMotion';

export function App() {
  const rootRef = useRef<HTMLDivElement>(null);

  useSiteMotion(rootRef);

  return (
    <div ref={rootRef} className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--accent-fg)]"
      >
        Перейти к основному содержанию
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <AboutSection />
        <ServicesSection />
        <MotionShowcaseSection />
        <CasesSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;

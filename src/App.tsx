import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Rocket, Heart } from 'lucide-react';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { useTheme } from './context/ThemeContext';
import { ParticleBackground } from './components/ParticleBackground';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Contact } from './components/Contact';

const AppContent = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isRocketLaunching, setIsRocketLaunching] = useState(false);
  const { isDark } = useTheme();
  const { language } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 600);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Dynamic page title based on scroll
  useEffect(() => {
    const sections = ['home', 'about', 'skills', 'experience', 'projects', 'education', 'contact'];
    const titles: Record<string, { en: string; fr: string }> = {
      home: { en: 'Chaima Ghribi | Full-Stack Engineer', fr: 'Chaima Ghribi | Ingénieure Full-Stack' },
      about: { en: 'About | Chaima Ghribi', fr: 'À Propos | Chaima Ghribi' },
      skills: { en: 'Skills | Chaima Ghribi', fr: 'Compétences | Chaima Ghribi' },
      experience: { en: 'Experience | Chaima Ghribi', fr: 'Expérience | Chaima Ghribi' },
      projects: { en: 'Projects | Chaima Ghribi', fr: 'Projets | Chaima Ghribi' },
      education: { en: 'Education | Chaima Ghribi', fr: 'Formation | Chaima Ghribi' },
      contact: { en: 'Contact | Chaima Ghribi', fr: 'Contact | Chaima Ghribi' },
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const section = entry.target.id;
            const title = titles[section];
            if (title) document.title = title[language];
          }
        });
      },
      { rootMargin: '-40% 0px -60% 0px' }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [language]);

  const scrollToTop = () => {
    setIsRocketLaunching(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => setIsRocketLaunching(false), 1000);
  };

  return (
    <div
      className={`min-h-screen overflow-x-hidden transition-colors duration-500 ${
        isDark
          ? 'bg-gradient-to-br from-surface-950 via-surface-900 to-surface-950 text-white'
          : 'bg-gradient-to-br from-surface-50 via-white to-surface-100 text-surface-900'
      }`}
    >
      <ParticleBackground />
      <Navigation />

      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-10 border-t border-white/5">
        <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6 md:gap-8">
            <p className="text-gray-500 text-sm flex items-center gap-1.5">
              © {new Date().getFullYear()} Chaima Ghribi.
              <span>{language === 'en' ? 'Built with' : 'Fait avec'}</span>
              <Heart size={14} className="text-red-400 fill-red-400" />
              <span>&</span>
              <span className="text-primary-400 font-mono">React + TypeScript</span>
            </p>
            <p className="text-gray-600 text-xs font-mono">
              {language === 'en' ? 'All rights reserved.' : 'Tous droits réservés.'}
            </p>
          </div>
        </div>
      </footer>

      {/* Back to Top - Rocket Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 p-4 rounded-2xl bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-xl shadow-primary-500/20 hover:shadow-primary-500/40 transition-all duration-300 hover:scale-110 z-50 group"
            aria-label="Back to top"
          >
            <motion.div
              animate={isRocketLaunching ? {
                y: [-2, -15, -2],
                rotate: [0, -5, 5, 0],
              } : { y: [0, -3, 0] }}
              transition={isRocketLaunching
                ? { duration: 0.5 }
                : { repeat: Infinity, duration: 2, ease: 'easeInOut' }
              }
            >
              <Rocket size={22} className="rotate-[-45deg]" />
            </motion.div>

            {/* Exhaust particles on launch */}
            {isRocketLaunching && (
              <>
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 1, y: 0, scale: 1 }}
                    animate={{ opacity: 0, y: 30, scale: 0 }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-orange-400 rounded-full"
                  />
                ))}
              </>
            )}
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;

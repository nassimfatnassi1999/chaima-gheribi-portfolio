import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '../context/LanguageContext';
import { Download, Code2, Rocket, Layers } from 'lucide-react';
import portfolioData from '../data/portfolio.json';
import { useEffect, useState } from 'react';
import { TextReveal } from './animations/TextReveal';

const CountUp = ({ end, suffix = '', inView }: { end: number; suffix?: string; inView: boolean }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let start = 0;
    const duration = 2000;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [end, inView]);

  return (
    <span className="text-gradient font-black">
      {count}{suffix}
    </span>
  );
};

export const About = () => {
  const { t, language } = useLanguage();
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });

  const stats = [
    {
      value: 1,
      suffix: '+',
      label: { en: 'Year Experience', fr: "An d'Expérience" },
      icon: Rocket,
    },
    {
      value: 5,
      suffix: '+',
      label: { en: 'Projects', fr: 'Projets' },
      icon: Layers,
    },
    {
      value: 25,
      suffix: '+',
      label: { en: 'Technologies', fr: 'Technologies' },
      icon: Code2,
    },
  ];

  return (
    <section id="about" className="py-24 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/20 to-transparent" />
      </div>

      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        <TextReveal>
          <h2 className="section-heading">
            {language === 'en' ? 'About Me' : 'À Propos'}
          </h2>
        </TextReveal>

        <div ref={ref} className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-center max-w-6xl mx-auto">
          {/* Profile Image / Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="lg:col-span-2 flex justify-center"
          >
            <div className="relative group">
              {/* Animated ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-3 rounded-full opacity-60"
                style={{
                  background: 'conic-gradient(from 0deg, #a855f7, #22d3ee, #a855f7)',
                  filter: 'blur(2px)',
                }}
              />
              <div className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-72 md:h-72 rounded-full p-1 bg-gradient-to-br from-primary-500 to-accent-500">
                <div className="w-full h-full rounded-full bg-surface-900 flex items-center justify-center overflow-hidden">
                  <div className="text-7xl md:text-8xl select-none">👩‍💻</div>
                </div>
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-2 -right-2 px-3 py-1.5 rounded-full glass text-xs font-mono text-primary-300"
              >
                Rails 🛤️
              </motion.div>
              <motion.div
                animate={{ y: [5, -5, 5] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-2 -left-2 px-3 py-1.5 rounded-full glass text-xs font-mono text-accent-300"
              >
                DevOps ☁️
              </motion.div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="lg:col-span-3"
          >
            <p className="text-gray-300 text-base sm:text-lg mb-8 leading-relaxed">
              {t(portfolioData.about)}
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {stats.map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    className="text-center p-4 rounded-2xl glass card-hover group"
                  >
                    <Icon className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 mx-auto mb-2 text-primary-400 group-hover:scale-110 transition-transform" />
                    <div className="text-2xl md:text-3xl mb-1">
                      <CountUp end={stat.value} suffix={stat.suffix} inView={inView} />
                    </div>
                    <div className="text-xs text-gray-400">
                      {language === 'en' ? stat.label.en : stat.label.fr}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Languages */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7 }}
              className="mb-8"
            >
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
                {language === 'en' ? 'Languages' : 'Langues'}
              </h3>
              <div className="flex flex-wrap gap-3">
                {portfolioData.languages.map((lang) => (
                  <div
                    key={lang.code}
                    className="px-4 py-2 rounded-xl glass flex items-center gap-2 text-sm"
                  >
                    <span className="text-white font-medium">{lang.name}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-primary-500/20 text-primary-300 font-mono">
                      {lang.level}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Download CV Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8 }}
            >
              <button className="btn-primary flex items-center gap-2 group">
                <Download size={18} className="group-hover:animate-bounce" />
                {language === 'en' ? 'Download CV' : 'Télécharger CV'}
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

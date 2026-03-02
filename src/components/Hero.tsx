import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { MagneticButton } from './animations/MagneticButton';

export const Hero = () => {
  const { language } = useLanguage();
  const [displayText, setDisplayText] = useState('');
  const fullTitle = language === 'en' ? 'Full-Stack Engineer' : 'Ingénieure Full-Stack';

  useEffect(() => {
    setDisplayText('');
    let index = 0;

    const interval = window.setInterval(() => {
      index += 1;
      setDisplayText(fullTitle.slice(0, index));
      if (index >= fullTitle.length) {
        window.clearInterval(interval);
      }
    }, 80);

    return () => window.clearInterval(interval);
  }, [fullTitle]);

  const name = 'Chaima Ghribi';

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.04, delayChildren: 0.3 },
    },
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 80, rotateX: -90 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: { type: 'spring' as const, damping: 12, stiffness: 100 },
    },
  };

  return (
    <section id="home" className="min-h-screen flex items-center">
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center justify-center space-y-6 py-24 sm:py-28">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 rounded-full glass px-4 py-2"
          >
            <span className="text-base">👋</span>
            <span className="text-primary-400 font-mono text-sm sm:text-base tracking-widest uppercase">
              {language === 'en' ? 'Hello, I am' : 'Bonjour, je suis'}
            </span>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="perspective-1000"
          >
            {name.split('').map((letter, i) => (
              <motion.span
                key={i}
                variants={letterVariants}
                className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black inline-block leading-tight"
                style={{
                  background: 'linear-gradient(135deg, #c084fc 0%, #f0abfc 25%, #22d3ee 50%, #a855f7 75%, #c084fc 100%)',
                  backgroundSize: '300% 300%',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  animation: 'gradient-x 4s ease infinite',
                }}
              >
                {letter === ' ' ? '\u00A0' : letter}
              </motion.span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.5 }}
            className="text-base sm:text-lg md:text-2xl text-gray-300 min-h-[48px] sm:min-h-[56px] flex items-center justify-center"
          >
            <span className="font-mono bg-surface-800/50 px-4 py-2 rounded-lg border border-white/5">
              <span className="text-primary-400 mr-1">&gt;</span>
              {displayText}
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.7, repeat: Infinity }}
                className="text-accent-400 ml-0.5"
              >
                |
              </motion.span>
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="text-sm sm:text-base md:text-lg text-gray-400 max-w-2xl leading-relaxed"
          >
            {language === 'en'
              ? 'Crafting elegant solutions with Ruby on Rails and modern web technologies. Passionate about clean code, scalable architectures, and DevOps best practices.'
              : 'Créer des solutions élégantes avec Ruby on Rails et les technologies web modernes. Passionnée par le code propre, les architectures scalables et les bonnes pratiques DevOps.'}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center w-full"
          >
            <MagneticButton strength={20}>
              <a
                href="#contact"
                className="btn-primary flex items-center justify-center gap-2 text-sm sm:text-base w-full sm:w-auto"
              >
                <Mail size={18} />
                {language === 'en' ? 'Get In Touch' : 'Me Contacter'}
              </a>
            </MagneticButton>
            <MagneticButton strength={20}>
              <a
                href="#projects"
                className="btn-outline flex items-center justify-center gap-2 text-sm sm:text-base w-full sm:w-auto"
              >
                {language === 'en' ? 'View Projects' : 'Voir les Projets'}
              </a>
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65 }}
            className="flex flex-wrap gap-3 sm:gap-4 justify-center"
          >
            {[
              { icon: Github, href: 'https://github.com', label: 'GitHub' },
              { icon: Linkedin, href: 'https://www.linkedin.com', label: 'LinkedIn' },
              { icon: Mail, href: 'mailto:chayma.gheribi@gmail.com', label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <MagneticButton key={label} strength={25}>
                <a
                  href={href}
                  target={label !== 'Email' ? '_blank' : undefined}
                  rel={label !== 'Email' ? 'noopener noreferrer' : undefined}
                  className="p-3 rounded-xl glass hover:bg-primary-500/10 hover:border-primary-500/30 transition-all duration-300 group block"
                  aria-label={label}
                >
                  <Icon size={20} className="group-hover:text-primary-400 transition-colors" />
                </a>
              </MagneticButton>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

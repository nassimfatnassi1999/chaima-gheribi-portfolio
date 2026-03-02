import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '../context/LanguageContext';
import { Braces, Code2, Cpu, Database, GitBranch, Linkedin, Mail, Phone, Server } from 'lucide-react';
import portfolioData from '../data/portfolio.json';
import { TextReveal } from './animations/TextReveal';

type TerminalLineType = 'command' | 'loading' | 'success' | 'warning' | 'error' | 'info';

type TerminalLine = {
  text: string;
  type: TerminalLineType;
};

const lineTypeClass: Record<TerminalLineType, string> = {
  command: 'text-cyan-300',
  loading: 'text-gray-300',
  success: 'text-green-400',
  warning: 'text-yellow-400',
  error: 'text-red-400',
  info: 'text-gray-400',
};

const buildSteps = [
  'Création du build optimisé...',
  'Compilation modules Ruby on Rails...',
  'Bundling composants React...',
  'Optimisation images...',
];

const spinnerFrames = ['⣾', '⣽', '⣻', '⢿', '⡿', '⣟', '⣯', '⣷'];

const progressBar = (value: number) => {
  const total = 16;
  const filled = Math.round((value / 100) * total);
  return `[${'█'.repeat(filled)}${'░'.repeat(total - filled)}] ${value.toString().padStart(3, ' ')}%`;
};

const CodingStatusWidget = () => {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => setElapsed((previous) => previous + 1), 1000);
    return () => window.clearInterval(interval);
  }, []);

  const hours = String(Math.floor(elapsed / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((elapsed % 3600) / 60)).padStart(2, '0');
  const seconds = String(elapsed % 60).padStart(2, '0');

  return (
    <div className="glass rounded-2xl p-5 flex items-center justify-between gap-4">
      <div>
        <p className="text-sm text-gray-400">Statut</p>
        <p className="text-lg font-semibold text-green-300">En train de coder</p>
      </div>
      <span className="font-mono text-xl text-white">{hours}:{minutes}:{seconds}</span>
    </div>
  );
};

const StackIconsWidget = () => {
  const techIcons = [Code2, Braces, Database, Server, GitBranch, Cpu];

  return (
    <div className="glass rounded-2xl p-5 overflow-hidden">
      <p className="text-sm uppercase tracking-wider text-gray-400 mb-4">Stack active</p>
      <div className="grid grid-cols-3 gap-3">
        {techIcons.map((Icon, index) => (
          <motion.div
            key={index}
            animate={{
              y: [0, -6, 0],
              rotate: [0, -4, 4, 0],
            }}
            transition={{
              duration: 2 + index * 0.25,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="h-12 rounded-xl bg-surface-800/80 border border-white/10 flex items-center justify-center"
          >
            <Icon size={20} className="text-primary-300" />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const ContactLinksWidget = ({ language }: { language: 'en' | 'fr' }) => {
  const contacts = [
    {
      icon: Mail,
      label: 'Email',
      value: portfolioData.profile.email,
      href: `mailto:${portfolioData.profile.email}`,
    },
    {
      icon: Phone,
      label: language === 'en' ? 'Phone' : 'Téléphone',
      value: portfolioData.profile.phone,
      href: `tel:${portfolioData.profile.phone}`,
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/chaima-ghribi-47b736274',
      href: 'https://www.linkedin.com/in/chaima-ghribi-47b736274/',
    },
  ];

  return (
    <div className="glass rounded-2xl p-5 space-y-3">
      <p className="text-sm uppercase tracking-wider text-gray-400">
        {language === 'en' ? 'Direct Contact' : 'Contact direct'}
      </p>
      {contacts.map((contact) => {
        const Icon = contact.icon;
        return (
          <a
            key={contact.label}
            href={contact.href}
            target={contact.label === 'LinkedIn' ? '_blank' : undefined}
            rel={contact.label === 'LinkedIn' ? 'noopener noreferrer' : undefined}
            className="flex items-center gap-3 rounded-xl border border-white/10 bg-surface-900/50 px-3.5 py-3 hover:border-primary-500/40 hover:bg-surface-900 transition-colors"
          >
            <span className="w-9 h-9 rounded-lg bg-surface-800 border border-white/10 flex items-center justify-center">
              <Icon size={16} className="text-primary-300" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[11px] uppercase tracking-wide text-gray-500">{contact.label}</span>
              <span className="block text-sm text-white truncate">{contact.value}</span>
            </span>
          </a>
        );
      })}
    </div>
  );
};

const BuildTerminal = ({ show }: { show: boolean }) => {
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [currentCommand, setCurrentCommand] = useState('');
  const [isGlitching, setIsGlitching] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const bodyRef = useRef<HTMLDivElement | null>(null);

  const matrixColumns = useMemo(
    () =>
      Array.from({ length: 18 }, (_, index) => ({
        id: index,
        left: `${Math.round((index / 17) * 100)}%`,
        delay: `${(index % 6) * 0.6}s`,
        duration: `${6 + (index % 5) * 1.2}s`,
        stream: Array.from({ length: 18 }, () => '01{}[]<>$#'.charAt(Math.floor(Math.random() * 10))).join(' '),
      })),
    []
  );

  useEffect(() => {
    const updateMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };

    updateMobile();
    window.addEventListener('resize', updateMobile, { passive: true });
    return () => window.removeEventListener('resize', updateMobile);
  }, []);

  useEffect(() => {
    if (!show) {
      return;
    }

    let cancelled = false;

    const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

    const appendLine = (text: string, type: TerminalLineType) => {
      setLines((previous) => [...previous, { text, type }]);
    };

    const updateLastLine = (text: string, type: TerminalLineType) => {
      setLines((previous) => {
        if (!previous.length) return previous;
        return [...previous.slice(0, -1), { text, type }];
      });
    };

    const loopAnimation = async () => {
      while (!cancelled) {
        setLines([]);
        setCurrentCommand('');

        const command = 'npm run build';
        for (const character of command) {
          if (cancelled) return;
          setCurrentCommand((previous) => previous + character);
          await sleep(90);
        }

        appendLine(`$ ${command}`, 'command');
        setCurrentCommand('');
        await sleep(180);

        appendLine(`${spinnerFrames[0]} Construction du projet...`, 'loading');
        for (let index = 0; index < 20; index += 1) {
          if (cancelled) return;
          const frame = spinnerFrames[index % spinnerFrames.length];
          updateLastLine(`${frame} Construction du projet...`, 'loading');
          await sleep(100);
        }

        for (const step of buildSteps) {
          appendLine(`${step} ${progressBar(0)}`, 'info');
          for (let value = 10; value <= 100; value += 10) {
            if (cancelled) return;
            updateLastLine(`${step} ${progressBar(value)}`, 'info');
            await sleep(85);
          }
          await sleep(120);
        }

        appendLine('✗ Erreur: dépendance manquante détectée...', 'error');
        await sleep(650);
        appendLine('⚠ Auto-correction en cours du cache de build...', 'warning');
        await sleep(550);
        appendLine('✓ Correction appliquée, reprise du pipeline.', 'success');
        await sleep(450);
        appendLine('✓ Build terminé en 2.4s', 'success');

        await sleep(1400);
      }
    };

    void loopAnimation();

    return () => {
      cancelled = true;
    };
  }, [show]);

  useEffect(() => {
    if (!bodyRef.current) return;
    bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [lines, currentCommand]);

  useEffect(() => {
    if (!show) return;

    const interval = window.setInterval(() => {
      if (Math.random() < 0.1) {
        setIsGlitching(true);
        window.setTimeout(() => setIsGlitching(false), 220);
      }
    }, 450);

    return () => window.clearInterval(interval);
  }, [show]);

  return (
    <div className="terminal-shell relative rounded-2xl overflow-hidden border border-white/10 bg-surface-950 shadow-2xl shadow-black/40 font-mono w-full lg:max-w-2xl lg:ml-auto">
      {!isMobile && (
        <div className="absolute inset-0 pointer-events-none opacity-20">
          {matrixColumns.map((column) => (
            <span
              key={column.id}
              style={{ left: column.left, animationDelay: column.delay, animationDuration: column.duration }}
              className="matrix-rain text-green-400/40"
            >
              {column.stream}
            </span>
          ))}
        </div>
      )}

      <div className="relative z-10 h-11 px-4 border-b border-white/10 bg-surface-900/85 flex items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500" />
          <span className="w-3 h-3 rounded-full bg-yellow-500" />
          <span className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <p className="text-xs text-gray-400 truncate">
          <motion.span
            animate={isGlitching ? { x: [0, -2, 2, -1, 0], opacity: [1, 0.65, 1] } : { x: 0, opacity: 1 }}
            transition={{ duration: 0.2 }}
            className={isGlitching ? 'text-primary-300 terminal-glitch' : ''}
          >
            Chaima Ghribi
          </motion.span>
          {' '}@portfolio: ~/projects
        </p>
      </div>

      <div ref={bodyRef} className="relative z-10 h-64 sm:h-80 md:h-96 overflow-y-auto px-4 sm:px-5 py-4 space-y-1.5 text-xs sm:text-sm md:text-base">
        {lines.map((line, index) => (
          <p key={index} className={`terminal-line leading-relaxed whitespace-pre-wrap ${lineTypeClass[line.type]}`}>
            {line.text}
          </p>
        ))}

        <p className="terminal-line text-cyan-300 flex items-center whitespace-pre-wrap">
          <span className="mr-1">$</span>
          <span>{currentCommand}</span>
          <span className="terminal-cursor text-green-400 ml-1">▋</span>
        </p>
      </div>
    </div>
  );
};

export const Contact = () => {
  const { language } = useLanguage();
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [typedTitle, setTypedTitle] = useState('');
  const [terminalVisible, setTerminalVisible] = useState(false);

  useEffect(() => {
    const title = language === 'en' ? 'Get In Touch' : 'Get In Touch';
    let index = 0;

    setTypedTitle('');
    setTerminalVisible(false);

    const typing = window.setInterval(() => {
      index += 1;
      setTypedTitle(title.slice(0, index));

      if (index >= title.length) {
        window.clearInterval(typing);
        window.setTimeout(() => setTerminalVisible(true), 260);
      }
    }, 95);

    return () => window.clearInterval(typing);
  }, [language]);

  return (
    <section id="contact" className="py-24 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/20 to-transparent" />
      </div>

      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        <TextReveal>
          <h2 className="section-heading">
            {language === 'en' ? "Let's Connect" : 'Contactez-moi'}
          </h2>
        </TextReveal>

        <div ref={ref} className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10 lg:gap-12">
          {/* Developer Widgets */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="sm:col-span-2 lg:col-span-2 space-y-4"
          >
            <p className="text-gray-400 mb-8 leading-relaxed">
              {language === 'en'
                ? 'Live coding activity and build pipeline overview.'
                : 'Activité de développement en direct et aperçu du pipeline de build.'}
            </p>

            <ContactLinksWidget language={language} />
            <CodingStatusWidget />
            <StackIconsWidget />
          </motion.div>

          {/* Terminal Build Loop */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="sm:col-span-2 lg:col-span-3"
          >
            <div className="space-y-4">
              <h3 className="text-xl sm:text-2xl font-bold text-white font-mono min-h-9">
                {typedTitle}
                {!terminalVisible && <span className="terminal-cursor text-green-400">▋</span>}
              </h3>

              <AnimatePresence>
                {terminalVisible && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.35 }}
                  >
                    <BuildTerminal show={terminalVisible} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

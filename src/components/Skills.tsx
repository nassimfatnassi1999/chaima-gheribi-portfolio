import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '../context/LanguageContext';
import portfolioData from '../data/portfolio.json';
import { Server, Code, Database, Cloud, Settings, GitBranch, Monitor, Terminal, Search, Sparkles, Cpu } from 'lucide-react';
import { TextReveal } from './animations/TextReveal';
import { TiltCard } from './animations/TiltCard';

export const Skills = () => {
  const { language } = useLanguage();
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<string | null>(null);

  const skillCategories = [
    {
      name: { en: 'Backend', fr: 'Backend' },
      key: 'backend',
      icon: Server,
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-500/10',
    },
    {
      name: { en: 'Frontend', fr: 'Frontend' },
      key: 'frontend',
      icon: Code,
      color: 'from-cyan-500 to-blue-500',
      bgColor: 'bg-cyan-500/10',
    },
    {
      name: { en: 'Databases', fr: 'Bases de données' },
      key: 'databases',
      icon: Database,
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-500/10',
    },
    {
      name: { en: 'DevOps', fr: 'DevOps' },
      key: 'devops',
      icon: Settings,
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-500/10',
    },
    {
      name: { en: 'Cloud', fr: 'Cloud' },
      key: 'cloud',
      icon: Cloud,
      color: 'from-blue-500 to-indigo-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      name: { en: 'Monitoring', fr: 'Monitoring' },
      key: 'monitoring',
      icon: Monitor,
      color: 'from-teal-500 to-cyan-500',
      bgColor: 'bg-teal-500/10',
    },
    {
      name: { en: 'Versioning', fr: 'Versioning' },
      key: 'versioning',
      icon: GitBranch,
      color: 'from-yellow-500 to-orange-500',
      bgColor: 'bg-yellow-500/10',
    },
    {
      name: { en: 'Scripting', fr: 'Scripting' },
      key: 'scripting',
      icon: Terminal,
      color: 'from-emerald-500 to-green-500',
      bgColor: 'bg-emerald-500/10',
    },
    {
      name: { en: 'Other', fr: 'Autres' },
      key: 'other',
      icon: Cpu,
      color: 'from-rose-500 to-pink-500',
      bgColor: 'bg-rose-500/10',
    },
    {
      name: { en: 'Systems', fr: 'Systèmes' },
      key: 'systems',
      icon: Monitor,
      color: 'from-slate-400 to-gray-500',
      bgColor: 'bg-slate-500/10',
    },
  ];

  const filteredCategories = skillCategories.filter((category) => {
    const skills = portfolioData.skills[category.key as keyof typeof portfolioData.skills];
    if (!skills || !Array.isArray(skills)) return false;
    if (activeFilter && activeFilter !== category.key) return false;
    if (searchQuery) {
      return skills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    return true;
  });

  return (
    <section id="skills" className="py-24 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/20 to-transparent" />
      </div>

      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        <TextReveal>
          <h2 className="section-heading">
            {language === 'en' ? 'Skills & Expertise' : 'Compétences & Expertise'}
          </h2>
        </TextReveal>

        {/* Search & Filter */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="max-w-2xl mx-auto mb-10 sm:mb-12"
        >
          <div className="relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              placeholder={language === 'en' ? 'Search skills...' : 'Rechercher des compétences...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl glass border-white/10 focus:border-primary-500/50 bg-surface-900/50 text-white placeholder-gray-500 outline-none transition-all text-sm sm:text-base"
            />
          </div>
          <div className="flex flex-wrap gap-2 mt-4 justify-center">
            <button
              onClick={() => setActiveFilter(null)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                activeFilter === null ? 'bg-primary-500/20 text-primary-300 border border-primary-500/40' : 'glass text-gray-400 hover:text-white'
              }`}
            >
              {language === 'en' ? 'All' : 'Tout'}
            </button>
            {skillCategories.slice(0, 6).map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveFilter(activeFilter === cat.key ? null : cat.key)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all min-h-[44px] ${
                  activeFilter === cat.key ? 'bg-primary-500/20 text-primary-300 border border-primary-500/40' : 'glass text-gray-400 hover:text-white'
                }`}
              >
                {language === 'en' ? cat.name.en : cat.name.fr}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 max-w-6xl mx-auto">
          {filteredCategories.map((category, index) => {
            const Icon = category.icon;
            const skills = portfolioData.skills[category.key as keyof typeof portfolioData.skills];

            if (!skills || !Array.isArray(skills)) return null;

            const filteredSkills = searchQuery
              ? skills.filter((s) => s.toLowerCase().includes(searchQuery.toLowerCase()))
              : skills;

            return (
              <motion.div
                key={category.key}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                layout
              >
                <TiltCard className="h-full" maxTilt={8}>
                  <div className="relative p-6 rounded-2xl glass card-hover h-full overflow-hidden group">
                    {/* Background glow on hover */}
                    <div className={`absolute -top-10 -right-10 w-32 h-32 ${category.bgColor} rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                    <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-5">
                        <div className={`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-xl bg-gradient-to-br ${category.color} p-2 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                          <Icon className="w-full h-full text-white" />
                        </div>
                        <div>
                          <h3 className="text-base sm:text-lg font-bold text-white">
                            {language === 'en' ? category.name.en : category.name.fr}
                          </h3>
                          <span className="text-xs text-gray-500">{filteredSkills.length} {language === 'en' ? 'skills' : 'compétences'}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {filteredSkills.map((skill, i) => (
                          <motion.span
                            key={i}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={inView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ delay: index * 0.08 + i * 0.04 }}
                            className="tag"
                          >
                            {skill}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>

        {/* Currently Learning */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1 }}
          className="mt-14 text-center"
        >
          <div className="inline-flex flex-wrap items-center justify-center gap-2 sm:gap-3 px-4 sm:px-6 py-3 rounded-2xl sm:rounded-full glass border-primary-500/30">
            <Sparkles size={16} className="text-primary-400 animate-pulse" />
            <span className="text-primary-300 font-semibold text-sm">
              {language === 'en' ? 'Currently learning: ' : 'En apprentissage: '}
            </span>
            <span className="text-accent-300 font-mono text-sm">Next.js, TypeScript, GraphQL</span>
            <span className="w-2 h-2 bg-primary-400 rounded-full animate-pulse" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '../context/LanguageContext';
import portfolioData from '../data/portfolio.json';
import { Briefcase, MapPin, ChevronDown } from 'lucide-react';
import { TextReveal } from './animations/TextReveal';

export const Experience = () => {
  const { t, language } = useLanguage();
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [expandedId, setExpandedId] = useState<number | null>(null);

  return (
    <section id="experience" className="py-24 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/20 to-transparent" />
      </div>

      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        <TextReveal>
          <h2 className="section-heading">
            {language === 'en' ? 'Work Experience' : 'Expérience Professionnelle'}
          </h2>
        </TextReveal>

        <div className="max-w-4xl mx-auto" ref={ref}>
          <div className="relative">
            {/* Timeline Line */}
            <motion.div
              initial={{ height: 0 }}
              animate={inView ? { height: '100%' } : {}}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
              className="hidden sm:block absolute left-6 md:left-8 top-0 w-0.5 bg-gradient-to-b from-primary-500 via-accent-500 to-primary-500/30 origin-top"
            />

            {portfolioData.experience.map((exp, index) => {
              const isExpanded = expandedId === exp.id;
              const descriptions = language === 'en' ? exp.description.en : exp.description.fr;
              const previewCount = 3;

              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: -40 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  className="relative pl-0 sm:pl-16 md:pl-24 pb-8 sm:pb-12 group"
                >
                  {/* Timeline Node */}
                  <div className="hidden sm:block absolute left-3.5 md:left-5.5 top-2">
                    <motion.div
                      animate={exp.period.end === null ? {
                        boxShadow: ['0 0 0 0 rgba(168,85,247,0.4)', '0 0 0 12px rgba(168,85,247,0)', '0 0 0 0 rgba(168,85,247,0.4)'],
                      } : {}}
                      transition={exp.period.end === null ? { duration: 2, repeat: Infinity } : {}}
                      className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 border-4 border-surface-950 group-hover:scale-125 transition-transform duration-300 relative z-10"
                    />
                  </div>

                  {/* Card */}
                  <div className="p-4 sm:p-6 md:p-8 rounded-2xl glass card-hover overflow-hidden relative">
                    {/* Glow on hover */}
                    <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary-500/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <div className="relative z-10">
                      {/* Header */}
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                        <div>
                          <h3 className="text-xl md:text-2xl font-bold text-white mb-1">{t(exp.role)}</h3>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-primary-400 font-semibold flex items-center gap-1">
                              <Briefcase size={14} />
                              {exp.company}
                            </span>
                            <span className="text-gray-600">•</span>
                            <span className="text-gray-400 text-sm flex items-center gap-1">
                              <MapPin size={12} />
                              {exp.location}
                            </span>
                          </div>
                          {exp.project && (
                            <p className="text-accent-400/80 text-sm mt-1 font-mono">{exp.project}</p>
                          )}
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          {exp.period.end === null && (
                            <span className="px-3 py-1 text-xs rounded-full bg-gradient-to-r from-primary-500 to-accent-500 text-white font-semibold animate-glow">
                              {language === 'en' ? 'Current' : 'Actuel'}
                            </span>
                          )}
                          <span className="text-gray-400 text-sm font-mono whitespace-nowrap">{t(exp.period.display)}</span>
                        </div>
                      </div>

                      {/* Description */}
                      <ul className="space-y-2.5 mb-5">
                        {descriptions.slice(0, isExpanded ? undefined : previewCount).map((item, i) => (
                          <motion.li
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.05 }}
                            className="text-gray-300 text-sm flex items-start gap-2.5"
                          >
                            <span className="text-primary-400 mt-1 flex-shrink-0">▹</span>
                            <span className="leading-relaxed">{item}</span>
                          </motion.li>
                        ))}
                      </ul>

                      {descriptions.length > previewCount && (
                        <button
                          onClick={() => setExpandedId(isExpanded ? null : exp.id)}
                          className="text-primary-400 text-sm flex items-center gap-1 hover:text-primary-300 transition-colors mb-4"
                        >
                          <span>{isExpanded ? (language === 'en' ? 'Show less' : 'Voir moins') : (language === 'en' ? 'Show more' : 'Voir plus')}</span>
                          <motion.div animate={{ rotate: isExpanded ? 180 : 0 }}>
                            <ChevronDown size={14} />
                          </motion.div>
                        </button>
                      )}

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech, i) => (
                          <motion.span
                            key={i}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={inView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ delay: 0.5 + i * 0.04 }}
                            className="tag-accent"
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

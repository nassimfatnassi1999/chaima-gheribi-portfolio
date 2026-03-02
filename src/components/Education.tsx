import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '../context/LanguageContext';
import portfolioData from '../data/portfolio.json';
import { Award, Calendar } from 'lucide-react';
import { TextReveal } from './animations/TextReveal';

export const Education = () => {
  const { t, language } = useLanguage();
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  const degreeIcons = ['🎓', '📐', '📚'];

  return (
    <section id="education" className="py-24 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/20 to-transparent" />
      </div>

      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        <TextReveal>
          <h2 className="section-heading">
            {language === 'en' ? 'Education' : 'Formation'}
          </h2>
        </TextReveal>

        <div ref={ref} className="max-w-4xl mx-auto">
          {/* Timeline */}
          <div className="relative">
            <motion.div
              initial={{ height: 0 }}
              animate={inView ? { height: '100%' } : {}}
              transition={{ duration: 1.2, ease: 'easeInOut' }}
              className="hidden sm:block absolute left-6 md:left-8 top-0 w-0.5 bg-gradient-to-b from-primary-500 via-accent-500 to-primary-500/20 origin-top"
            />

            {portfolioData.education.map((edu, index) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="relative pl-0 sm:pl-16 md:pl-24 pb-8 sm:pb-10 group last:pb-0"
              >
                {/* Timeline Node */}
                <div className="hidden sm:block absolute left-3 md:left-5 top-3">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={inView ? { scale: 1 } : {}}
                    transition={{ delay: index * 0.2 + 0.3, type: 'spring', stiffness: 200 }}
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 border-4 border-surface-950 flex items-center justify-center text-xs relative z-10 group-hover:scale-125 transition-transform duration-300"
                  >
                    <span className="text-[10px]">{degreeIcons[index] || '🎓'}</span>
                  </motion.div>
                </div>

                {/* Card */}
                <div className="p-4 sm:p-6 md:p-8 rounded-2xl glass card-hover overflow-hidden relative group">
                  {/* Decorative */}
                  <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary-500/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative z-10">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
                      <div className="flex-1">
                        <h3 className="text-lg md:text-xl font-bold text-white mb-1 leading-tight">
                          {t(edu.degree)}
                        </h3>
                        <p className="text-gray-300 text-sm mb-1">{edu.school}</p>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <Calendar size={14} className="text-gray-500" />
                        <span className="text-primary-400 font-mono text-sm font-semibold">{edu.period}</span>
                      </div>
                    </div>

                    {edu.honors && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: index * 0.2 + 0.5 }}
                        className="mt-3"
                      >
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-full bg-gradient-to-r from-primary-500/15 to-accent-500/15 text-primary-300 border border-primary-500/25">
                          <Award size={14} className="text-accent-400" />
                          {t(edu.honors)}
                        </span>
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

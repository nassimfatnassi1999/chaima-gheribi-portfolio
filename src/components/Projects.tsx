import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '../context/LanguageContext';
import portfolioData from '../data/portfolio.json';
import { ExternalLink, Github, RotateCcw, Building2, Calendar } from 'lucide-react';
import { TextReveal } from './animations/TextReveal';

export const Projects = () => {
  const { t, language } = useLanguage();
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [flippedId, setFlippedId] = useState<number | null>(null);

  return (
    <section id="projects" className="py-24 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/20 to-transparent" />
      </div>

      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        <TextReveal>
          <h2 className="section-heading">
            {language === 'en' ? 'Featured Projects' : 'Projets Réalisés'}
          </h2>
        </TextReveal>

        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {portfolioData.projects.map((project, index) => {
            const isFlipped = flippedId === project.id;
            const imageUrl = (project as { image?: string }).image;

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                className="perspective-1000 min-h-[280px] sm:min-h-[320px]"
              >
                <motion.div
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.6, type: 'spring', stiffness: 100, damping: 20 }}
                  className="relative w-full h-full preserve-3d cursor-pointer"
                  style={{ minHeight: '280px' }}
                  onClick={() => setFlippedId(isFlipped ? null : project.id)}
                >
                  {/* Front Face */}
                  <div className="absolute inset-0 backface-hidden">
                    <div className="relative p-5 sm:p-8 rounded-2xl glass card-hover h-full overflow-hidden group active:scale-[0.99] transition-transform">
                      {/* Decorative gradient */}
                      <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-primary-500/10 to-accent-500/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
                      <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-accent-500/5 to-transparent rounded-full blur-2xl" />

                      <div className="relative z-10 h-full flex flex-col">
                        <div className="mb-4 sm:mb-5 aspect-video w-full rounded-xl overflow-hidden border border-white/10 bg-surface-900/60">
                          {imageUrl ? (
                            <img
                              src={imageUrl}
                              alt={t(project.title)}
                              loading="lazy"
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full bg-gradient-to-br from-primary-500/20 via-accent-500/10 to-surface-900 flex items-center justify-center text-xs sm:text-sm text-gray-300 font-mono px-3 text-center">
                              {t(project.title)}
                            </div>
                          )}
                        </div>

                        {/* Header */}
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1 pr-4">
                            <h3 className="text-lg sm:text-xl font-bold text-white mb-2 leading-tight">{t(project.title)}</h3>
                            <div className="flex items-center gap-3 text-sm">
                              <span className="text-primary-400 flex items-center gap-1">
                                <Building2 size={13} />
                                {project.company}
                              </span>
                              <span className="text-gray-500 flex items-center gap-1">
                                <Calendar size={13} />
                                {t(project.period)}
                              </span>
                            </div>
                          </div>
                          <div className="flex gap-2 flex-shrink-0">
                            <button
                              onClick={(e) => { e.stopPropagation(); }}
                              className="p-2 rounded-lg glass hover:bg-primary-500/15 hover:text-primary-400 transition-all group/btn"
                              aria-label="GitHub"
                            >
                              <Github size={18} className="group-hover/btn:scale-110 transition-transform" />
                            </button>
                            <button
                              onClick={(e) => { e.stopPropagation(); }}
                              className="p-2 rounded-lg glass hover:bg-primary-500/15 hover:text-primary-400 transition-all group/btn"
                              aria-label="Live Demo"
                            >
                              <ExternalLink size={18} className="group-hover/btn:scale-110 transition-transform" />
                            </button>
                          </div>
                        </div>

                        {/* Description */}
                        <p className="text-gray-300 text-sm leading-relaxed mb-6 flex-1">{t(project.description)}</p>

                        {/* Tech Stack */}
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.slice(0, 5).map((tech, i) => (
                            <span key={i} className="tag-accent">{tech}</span>
                          ))}
                          {project.technologies.length > 5 && (
                            <span className="tag-accent">+{project.technologies.length - 5}</span>
                          )}
                        </div>

                        {/* Flip hint */}
                        <div className="mt-4 flex items-center gap-1.5 text-xs text-gray-500">
                          <RotateCcw size={12} />
                          {language === 'en' ? 'Click to see details' : 'Cliquez pour voir les détails'}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Back Face */}
                  <div
                    className="absolute inset-0 backface-hidden"
                    style={{ transform: 'rotateY(180deg)' }}
                  >
                    <div className="relative p-5 sm:p-8 rounded-2xl glass h-full overflow-hidden border border-primary-500/20 bg-surface-900/90">
                      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-500 to-accent-500" />

                      <div className="relative z-10 h-full flex flex-col">
                        <h4 className="text-lg font-bold text-white mb-4">
                          {language === 'en' ? 'Tech Stack Details' : 'Détails Techniques'}
                        </h4>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 flex-1">
                          {project.technologies.map((tech, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, x: -10 }}
                              animate={isFlipped ? { opacity: 1, x: 0 } : {}}
                              transition={{ delay: i * 0.05 }}
                              className="flex items-center gap-2 px-3 py-2 rounded-lg glass text-sm"
                            >
                              <div className="w-2 h-2 rounded-full bg-gradient-to-r from-primary-500 to-accent-500" />
                              <span className="text-gray-300">{tech}</span>
                            </motion.div>
                          ))}
                        </div>

                        <div className="flex items-center gap-1.5 text-xs text-gray-500">
                          <RotateCcw size={12} />
                          {language === 'en' ? 'Click to go back' : 'Cliquez pour revenir'}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

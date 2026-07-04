import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';
import { formatDate } from '../../utils/formatters';
import { fadeInUp, staggerContainer } from '../../utils/animations';

export default function ExperienceSection({ experience }) {
  if (!experience || experience.length === 0) return null;

  return (
    <section id="experience" className="py-20 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2">Work Experience</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-600 to-secondary-600 mx-auto rounded-full" />
        </motion.div>

        <div className="relative">
          {/* Vertical Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-800 transform md:-translate-x-1/2" />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="space-y-12"
          >
            {experience.map((exp, index) => {
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={exp.id}
                  variants={fadeInUp}
                  className={`relative flex flex-col md:flex-row items-center ${isEven ? 'md:flex-row-reverse' : ''}`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-white dark:bg-gray-900 border-4 border-primary-500 transform -translate-x-[7px] md:-translate-x-1/2 top-8 md:top-1/2 md:-translate-y-1/2 z-10" />

                  {/* Content Card */}
                  <div className={`w-full md:w-1/2 pl-12 pr-4 md:px-8 text-left ${isEven ? 'md:text-left' : 'md:text-right'}`}>
                    <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 hover:border-primary-200 dark:hover:border-primary-900/50 transition-colors">
                      <div className={`flex items-center gap-2 mb-2 ${isEven ? '' : 'md:justify-end'}`}>
                        <Briefcase className="w-4 h-4 text-primary-600" />
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">{exp.role}</h3>
                      </div>
                      
                      <div className={`flex flex-wrap items-center gap-2 mb-4 text-sm ${isEven ? '' : 'md:justify-end'}`}>
                        <span className="font-semibold text-primary-600 dark:text-primary-400">{exp.company}</span>
                        <span className="text-gray-300 dark:text-gray-600">•</span>
                        <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded-full">
                          <Calendar className="w-3 h-3" />
                          <span>{formatDate(exp.startDate)} — {exp.current ? 'Present' : formatDate(exp.endDate)}</span>
                        </div>
                      </div>

                      {exp.description && (
                        <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4">
                          {exp.description}
                        </p>
                      )}

                      {exp.bullets && exp.bullets.length > 0 && (
                        <ul className={`space-y-1.5 text-sm text-gray-600 dark:text-gray-400 ${isEven ? '' : 'md:inline-block md:text-left'}`}>
                          {exp.bullets.map((bullet, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="text-secondary-500 mt-1">•</span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Briefcase } from 'lucide-react';
import { fadeInUp, slideInLeft, slideInRight } from '../../utils/animations';

export default function AboutSection({ personal }) {
  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeInUp}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2">About Me</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-600 to-secondary-600 mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={slideInLeft}
          >
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg mb-6">
              {personal.summary}
            </p>
            <div className="space-y-3">
              {personal.location && (
                <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                  <div className="w-9 h-9 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                    <MapPin className="w-4 h-4 text-primary-600" />
                  </div>
                  <span>{personal.location}</span>
                </div>
              )}
              {personal.email && (
                <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                  <div className="w-9 h-9 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                    <Mail className="w-4 h-4 text-primary-600" />
                  </div>
                  <span>{personal.email}</span>
                </div>
              )}
              {personal.title && (
                <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                  <div className="w-9 h-9 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                    <Briefcase className="w-4 h-4 text-primary-600" />
                  </div>
                  <span>{personal.title}</span>
                </div>
              )}
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={slideInRight}
            className="relative"
          >
            <div className="w-full aspect-square max-w-sm mx-auto rounded-3xl bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-primary-900/20 dark:to-secondary-900/20 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(79,70,229,0.1),transparent)]" />
              <div className="text-center z-10">
                <div className="text-7xl font-bold gradient-text mb-2">
                  {personal.fullName?.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </div>
                <p className="text-primary-600/60 dark:text-primary-400/60 font-medium">{personal.title}</p>
              </div>
              {/* Decorative elements */}
              <div className="absolute top-6 right-6 w-16 h-16 rounded-2xl bg-primary-500/10 rotate-12" />
              <div className="absolute bottom-8 left-6 w-12 h-12 rounded-full bg-secondary-500/10" />
              <div className="absolute top-1/3 left-8 w-8 h-8 rounded-lg bg-accent-500/10 -rotate-6" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase as Linkedin, Code2 as Github, Globe, ChevronDown } from 'lucide-react';
import { fadeInUp, staggerContainer } from '../../utils/animations';

export default function HeroSection({ personal }) {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-secondary-600 to-indigo-900 animate-gradient-bg" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.1),transparent_50%)]" />
      <div className="absolute inset-0">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white/5"
            style={{
              width: `${100 + i * 80}px`,
              height: `${100 + i * 80}px`,
              top: `${10 + i * 15}%`,
              left: `${5 + i * 20}%`,
              animation: `float ${4 + i}s ease-in-out infinite`,
              animationDelay: `${i * 0.5}s`,
            }}
          />
        ))}
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-4 max-w-4xl mx-auto"
      >
        <motion.div variants={fadeInUp} className="mb-6">
          <div className="w-24 h-24 mx-auto rounded-full bg-white/10 backdrop-blur-sm border-2 border-white/20 flex items-center justify-center text-3xl font-bold text-white mb-6">
            {personal.fullName?.split(' ').map(n => n[0]).join('').slice(0, 2)}
          </div>
        </motion.div>

        <motion.h1
          variants={fadeInUp}
          className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-3"
        >
          {personal.fullName}
        </motion.h1>

        <motion.p
          variants={fadeInUp}
          className="text-xl sm:text-2xl text-indigo-200 font-light mb-6"
        >
          {personal.title}
        </motion.p>

        <motion.p
          variants={fadeInUp}
          className="text-base text-indigo-100/80 max-w-2xl mx-auto mb-8 leading-relaxed"
        >
          {personal.summary}
        </motion.p>

        <motion.div variants={fadeInUp} className="flex items-center justify-center gap-4">
          {personal.linkedin && (
            <a href={personal.linkedin} target="_blank" rel="noopener noreferrer"
              className="w-11 h-11 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white transition-all hover:scale-110">
              <Linkedin className="w-5 h-5" />
            </a>
          )}
          {personal.github && (
            <a href={personal.github} target="_blank" rel="noopener noreferrer"
              className="w-11 h-11 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white transition-all hover:scale-110">
              <Github className="w-5 h-5" />
            </a>
          )}
          {personal.website && (
            <a href={personal.website} target="_blank" rel="noopener noreferrer"
              className="w-11 h-11 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white transition-all hover:scale-110">
              <Globe className="w-5 h-5" />
            </a>
          )}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <a href="#about" className="text-white/50 hover:text-white/80 transition-colors">
          <ChevronDown className="w-8 h-8" />
        </a>
      </motion.div>
    </section>
  );
}

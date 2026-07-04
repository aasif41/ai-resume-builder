import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code2 as Github, Briefcase as Linkedin, Globe, Mail, ExternalLink, ChevronDown,
  MapPin, Calendar, Award, Download, ArrowRight, Send, Copy, Code, X, Check
} from 'lucide-react';
import useResumeStore from '../store/useResumeStore';
import toast from 'react-hot-toast';
import { generatePortfolioHTML } from '../utils/portfolioHtmlGenerator';

const fadeInUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

const staggerChildren = { transition: { staggerChildren: 0.05 } };

const SectionLabel = ({ children }) => (
  <motion.p
    {...fadeInUp()}
    className="text-xs font-semibold tracking-[0.2em] text-indigo-400 uppercase mb-4"
  >
    {children}
  </motion.p>
);

// ─── Portfolio Sticky Navbar ────────────────────────────
function PortfolioNav({ activeSection, scrollTo, onViewCode, onBack }) {
  const sections = ['about', 'skills', 'projects', 'experience', 'contact'];
  return (
    <div className="fixed top-0 left-0 right-0 z-50 border-b border-white/5"
      style={{ background: 'rgba(10,10,15,0.8)', backdropFilter: 'blur(12px)' }}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-14">
        <button onClick={() => scrollTo('hero')} className="flex items-center gap-2">
          <svg width="24" height="24" viewBox="0 0 32 32" fill="none">
            <defs>
              <linearGradient id="pNavGrad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                <stop stopColor="#4F46E5" /><stop offset="1" stopColor="#7C3AED" />
              </linearGradient>
            </defs>
            <rect width="32" height="32" rx="8" fill="url(#pNavGrad)" />
            <text x="50%" y="55%" dominantBaseline="middle" textAnchor="middle" fill="white"
              fontFamily="system-ui" fontWeight="700" fontSize="18">R</text>
          </svg>
          <span className="text-sm font-bold text-white">Resume<span className="text-indigo-400">AI</span></span>
        </button>
        
        <div className="hidden md:flex items-center gap-6">
          {sections.map(s => (
            <button key={s} onClick={() => scrollTo(s)}
              className={`text-sm capitalize transition-colors ${activeSection === s ? 'text-indigo-400' : 'text-gray-400 hover:text-white'}`}>
              {s}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <button onClick={onBack}
            className="border border-white/10 hover:border-white/20 hover:bg-white/5 rounded-lg px-3 py-1.5 text-gray-300 text-xs font-semibold transition-all">
            Back to Editor
          </button>
          
          <button onClick={onViewCode}
            className="border border-indigo-500/30 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 hover:text-white rounded-lg px-3 py-1.5 text-xs font-semibold transition-all flex items-center gap-1.5">
            <Code className="w-3.5 h-3.5" /> Code
          </button>

          <button onClick={() => scrollTo('contact')}
            className="bg-indigo-600 rounded-lg px-3 py-1.5 text-white text-xs font-semibold hover:bg-indigo-500 transition-all">
            Hire Me
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── HERO SECTION ───────────────────────────────────────
function HeroSection({ personal }) {
  const socialLinks = [
    { href: personal.github, icon: Github, label: 'GitHub' },
    { href: personal.linkedin, icon: Linkedin, label: 'LinkedIn' },
    { href: personal.website, icon: Globe, label: 'Website' },
    { href: personal.email ? `mailto:${personal.email}` : '', icon: Mail, label: 'Email' },
  ].filter(s => s.href);

  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center px-6"
      style={{
        background: `radial-gradient(ellipse 80% 80% at 50% -20%, rgba(120,119,198,0.3), transparent),
                     radial-gradient(ellipse 60% 50% at 80% 60%, rgba(139,92,246,0.15), transparent),
                     #0a0a0f`
      }}>
      <div className="text-center max-w-4xl pt-16">
        {/* Badge */}
        <motion.div {...fadeInUp(0.2)} className="inline-flex items-center gap-2 border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-medium rounded-full px-3 py-1 mb-8">
          ✦ Available for work
        </motion.div>

        {/* Greeting */}
        <motion.p {...fadeInUp(0.3)} className="text-lg font-medium text-gray-400 mb-3">
          Hi, I'm
        </motion.p>

        {/* Name */}
        <motion.h1 {...fadeInUp(0.4)} className="text-5xl sm:text-6xl md:text-8xl font-bold tracking-tight text-white mb-4">
          {personal.fullName}
        </motion.h1>

        {/* Title with gradient */}
        <motion.p {...fadeInUp(0.5)}
          className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-6"
          style={{
            background: 'linear-gradient(135deg, #818cf8, #a78bfa, #c084fc)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
          {personal.title}
        </motion.p>

        {/* Summary */}
        <motion.p {...fadeInUp(0.6)} className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed mb-10">
          {personal.summary?.substring(0, 160)}{personal.summary?.length > 160 ? '...' : ''}
        </motion.p>

        {/* Social links */}
        <motion.div {...fadeInUp(0.7)} className="flex items-center justify-center gap-3 mb-8">
          {socialLinks.map((s, i) => {
            const Icon = s.icon;
            return (
              <a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
                className="border border-white/10 rounded-full p-3 text-gray-400 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all"
                aria-label={s.label}>
                <Icon className="w-5 h-5" />
              </a>
            );
          })}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div {...fadeInUp(0.8)} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#projects"
            className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-full px-6 py-3 font-semibold text-sm transition-all hover:shadow-lg hover:shadow-indigo-500/25 hover:-translate-y-0.5">
            View My Work
          </a>
          <a href="#contact"
            className="border border-white/20 text-white rounded-full px-6 py-3 font-semibold text-sm hover:bg-white/5 transition-all">
            Download Resume
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-center">
        <p className="text-gray-500 text-xs mb-2">Scroll to explore</p>
        <ChevronDown className="w-4 h-4 text-gray-500 mx-auto animate-bounce-slow" />
      </div>
    </section>
  );
}

// ─── ABOUT SECTION ──────────────────────────────────────
function AboutSection({ personal, resumeData }) {
  const stats = [
    { label: 'Projects', value: `${resumeData.projects?.length || 0}+` },
    { label: 'Skills', value: `${(resumeData.skills?.technical?.length || 0) + (resumeData.skills?.tools?.length || 0) + (resumeData.skills?.soft?.length || 0)}+` },
    { label: 'Experience', value: `${resumeData.experience?.length || 0}+` },
    { label: 'Certifications', value: `${resumeData.certifications?.length || 0}` },
  ];

  const info = [
    { label: 'Location', value: personal.location || 'Not specified' },
    { label: 'Email', value: personal.email || 'Not specified' },
    { label: 'Experience', value: `${resumeData.experience?.length || 0}+ roles` },
    { label: 'Status', value: 'Available' },
  ];

  return (
    <section id="about" className="py-32 px-6" style={{ background: '#0d0d14' }}>
      <div className="max-w-6xl mx-auto">
        <SectionLabel>ABOUT ME</SectionLabel>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left */}
          <div>
            <motion.h2 {...fadeInUp(0.1)} className="text-3xl sm:text-4xl font-bold text-white leading-tight">
              Crafting digital experiences that matter
            </motion.h2>
            <motion.p {...fadeInUp(0.2)} className="text-gray-400 text-base leading-relaxed mt-6">
              {personal.summary}
            </motion.p>
            <motion.div {...fadeInUp(0.3)} className="grid grid-cols-2 gap-3 mt-8">
              {info.map((item, i) => (
                <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-4">
                  <p className="text-gray-500 text-xs uppercase tracking-wide mb-1">{item.label}</p>
                  <p className="text-white text-sm font-medium truncate">{item.value}</p>
                </div>
              ))}
            </motion.div>
          </div>
          {/* Right - Stats */}
          <motion.div {...fadeInUp(0.2)} className="grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <div key={i}
                className="border border-indigo-500/20 rounded-2xl p-6"
                style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.1), rgba(139,92,246,0.1))' }}>
                <p className="text-4xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-gray-400 text-sm">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── SKILLS SECTION ─────────────────────────────────────
function SkillsSection({ skills }) {
  const langLevels = { 'Native': 100, 'Fluent': 90, 'Advanced': 80, 'Intermediate': 60, 'Basic': 40 };
  const parseLang = (lang) => {
    const parts = lang.split('–').map(s => s.trim());
    if (parts.length < 2) return { name: lang, level: 'Fluent', pct: 70 };
    return { name: parts[0], level: parts[1], pct: langLevels[parts[1]] || 70 };
  };

  return (
    <section id="skills" className="py-32 px-6" style={{ background: '#0a0a0f' }}>
      <div className="max-w-6xl mx-auto">
        <SectionLabel>SKILLS & EXPERTISE</SectionLabel>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Technical - col-span-2 */}
          <motion.div {...fadeInUp(0.1)}
            className="md:col-span-2 border border-indigo-500/20 rounded-3xl p-8"
            style={{ background: 'linear-gradient(135deg, rgba(49,46,129,0.4), rgba(49,46,129,0.1))' }}>
            <h3 className="text-white font-semibold text-xl mb-5">Technical Stack</h3>
            <div className="flex flex-wrap gap-2">
              {skills.technical?.map((skill, i) => (
                <motion.span key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-full px-3 py-1 text-sm font-medium">
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Tools */}
          <motion.div {...fadeInUp(0.2)}
            className="border border-violet-500/20 rounded-3xl p-8"
            style={{ background: 'linear-gradient(135deg, rgba(109,40,217,0.4), rgba(109,40,217,0.1))' }}>
            <h3 className="text-white font-semibold text-xl mb-5">Tools & Platforms</h3>
            <div className="flex flex-wrap gap-2">
              {skills.tools?.map((tool, i) => (
                <motion.span key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-violet-500/20 text-violet-300 border border-violet-500/30 rounded-full px-3 py-1 text-sm font-medium">
                  {tool}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Soft Skills */}
          <motion.div {...fadeInUp(0.3)}
            className="border border-purple-500/20 rounded-3xl p-8"
            style={{ background: 'linear-gradient(135deg, rgba(147,51,234,0.4), rgba(147,51,234,0.1))' }}>
            <h3 className="text-white font-semibold text-xl mb-5">Soft Skills</h3>
            <div className="flex flex-wrap gap-2">
              {skills.soft?.map((skill, i) => (
                <motion.span key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-purple-500/20 text-purple-300 border border-purple-500/30 rounded-full px-3 py-1 text-sm font-medium">
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Languages - col-span-2 */}
          <motion.div {...fadeInUp(0.4)}
            className="md:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-8">
            <h3 className="text-white font-semibold text-xl mb-5">Languages</h3>
            <div className="space-y-4">
              {skills.languages?.map((lang, i) => {
                const { name, level, pct } = parseLang(lang);
                return (
                  <div key={i}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="text-white font-medium">{name}</span>
                      <span className="text-gray-400">{level}</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: i * 0.1, ease: 'easeOut' }}
                        className="h-full rounded-full"
                        style={{ background: 'linear-gradient(90deg, #818cf8, #a78bfa)' }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── PROJECTS SECTION ───────────────────────────────────
function ProjectsSection({ projects }) {
  const gradients = [
    ['rgba(99,102,241,0.2)', 'rgba(139,92,246,0.05)'],
    ['rgba(20,184,166,0.2)', 'rgba(6,182,212,0.05)'],
    ['rgba(168,85,247,0.2)', 'rgba(236,72,153,0.05)'],
    ['rgba(245,158,11,0.2)', 'rgba(249,115,22,0.05)'],
  ];

  return (
    <section id="projects" className="py-32 px-6" style={{ background: '#0d0d14' }}>
      <div className="max-w-6xl mx-auto">
        <SectionLabel>SELECTED WORK</SectionLabel>
        <motion.h2 {...fadeInUp(0.1)} className="text-3xl font-bold text-white mt-2 mb-10">
          Projects I'm proud of
        </motion.h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((proj, idx) => {
            const [c1, c2] = gradients[idx % gradients.length];
            return (
              <motion.div key={proj.id}
                {...fadeInUp(0.1 + idx * 0.1)}
                whileHover={{ scale: 1.02 }}
                className="relative overflow-hidden border border-white/10 rounded-3xl p-8"
                style={{
                  background: `linear-gradient(135deg, ${c1}, ${c2})`,
                  minHeight: '280px',
                }}>
                {/* Featured badge */}
                {idx === 0 && (
                  <div className="absolute top-4 left-4 text-white text-xs font-semibold rounded-full px-3 py-1"
                    style={{ background: 'linear-gradient(90deg, #6366f1, #8b5cf6)' }}>
                    Featured
                  </div>
                )}

                {/* Top row */}
                <div className="flex justify-between items-start mb-6">
                  <span className="text-gray-600 text-xs font-mono">{String(idx + 1).padStart(2, '0')}</span>
                  <div className="flex gap-2">
                    {proj.liveUrl && (
                      <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer"
                        className="border border-white/10 rounded-full p-2 text-gray-400 hover:text-white hover:border-white/30 transition-all">
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                    {proj.repoUrl && (
                      <a href={proj.repoUrl} target="_blank" rel="noopener noreferrer"
                        className="border border-white/10 rounded-full p-2 text-gray-400 hover:text-white hover:border-white/30 transition-all">
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-white font-bold text-2xl mt-2 mb-3">{proj.name}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                  {proj.description?.substring(0, 120)}{proj.description?.length > 120 ? '...' : ''}
                </p>

                {/* Highlights */}
                {proj.highlights?.length > 0 && (
                  <div className="mb-4 space-y-1">
                    {proj.highlights.slice(0, 2).map((h, i) => (
                      <p key={i} className="text-sm text-gray-300">
                        <span className="text-indigo-400 mr-2">→</span>{h}
                      </p>
                    ))}
                  </div>
                )}

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {proj.techStack?.map((tech, i) => (
                    <span key={i} className="text-xs font-mono text-gray-500 bg-white/5 rounded-md px-2 py-1 border border-white/10">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── EXPERIENCE SECTION ─────────────────────────────────
function ExperienceSection({ experience }) {
  const formatDate = (d) => {
    if (!d) return '';
    const [y, m] = d.split('-');
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    return m ? `${months[parseInt(m,10)-1]} ${y}` : y;
  };

  return (
    <section id="experience" className="py-32 px-6" style={{ background: '#0a0a0f' }}>
      <div className="max-w-4xl mx-auto">
        <SectionLabel>EXPERIENCE</SectionLabel>
        <div className="relative mt-12">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-indigo-500/30" style={{ transform: 'translateX(-50%)' }} />
          <div className="space-y-16">
            {experience.map((exp, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <motion.div key={exp.id}
                  initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6 }}
                  className={`relative flex flex-col md:flex-row items-start ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8`}>
                  {/* Timeline dot */}
                  <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-indigo-500 pulse-ring"
                    style={{ transform: 'translate(-50%, 6px)' }} />

                  {/* Spacer for centering */}
                  <div className="hidden md:block w-1/2" />

                  {/* Card */}
                  <div className="ml-10 md:ml-0 w-full md:w-1/2">
                    <div className="inline-flex text-indigo-400 text-xs font-medium bg-indigo-500/10 border border-indigo-500/20 rounded-full px-3 py-1 mb-3">
                      {formatDate(exp.startDate)} — {exp.current ? 'Present' : formatDate(exp.endDate)}
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                      <h3 className="text-white font-bold text-xl">{exp.role}</h3>
                      <p className="text-indigo-400 font-medium text-sm mt-1">{exp.company}</p>
                      {exp.description && (
                        <p className="text-gray-400 text-sm leading-relaxed mt-3">{exp.description}</p>
                      )}
                      {exp.bullets?.length > 0 && (
                        <ul className="mt-3 space-y-1.5">
                          {exp.bullets.map((b, i) => (
                            <li key={i} className="text-gray-500 text-sm flex items-start gap-2">
                              <span className="text-indigo-400 mt-0.5">·</span>
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}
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
}

// ─── EDUCATION SECTION ──────────────────────────────────
function EducationSection({ education }) {
  return (
    <section id="education" className="py-24 px-6" style={{ background: '#0d0d14' }}>
      <div className="max-w-6xl mx-auto">
        <SectionLabel>EDUCATION</SectionLabel>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {education.map((edu, i) => (
            <motion.div key={edu.id} {...fadeInUp(0.1 + i * 0.1)}
              className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h3 className="text-white font-semibold text-lg">{edu.institution}</h3>
              <p className="text-indigo-400 text-sm mt-1">{edu.degree} — {edu.field}</p>
              <p className="text-gray-500 text-xs mt-1">{edu.startYear} — {edu.endYear}</p>
              {edu.gpa && (
                <span className="inline-block mt-2 text-xs font-medium bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 rounded-full px-2.5 py-0.5">
                  GPA: {edu.gpa}
                </span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CONTACT SECTION ────────────────────────────────────
function ContactSection({ personal }) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Message sent! I\'ll get back to you soon.');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  const contactLinks = [
    { href: personal.email ? `mailto:${personal.email}` : '', icon: Mail, label: 'Email' },
    { href: personal.linkedin, icon: Linkedin, label: 'LinkedIn' },
    { href: personal.github, icon: Github, label: 'GitHub' },
  ].filter(l => l.href);

  const inputCls = "bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-indigo-500/50 focus:bg-white/[0.08] transition-all w-full text-sm";

  return (
    <section id="contact" className="py-32 px-6" style={{ background: '#0a0a0f' }}>
      <div className="max-w-2xl mx-auto text-center">
        <SectionLabel>CONTACT</SectionLabel>
        <motion.h2 {...fadeInUp(0.1)} className="text-4xl sm:text-5xl font-bold text-white">
          Let's work together
        </motion.h2>
        <motion.p {...fadeInUp(0.2)} className="text-gray-400 mt-4">
          Open for freelance projects, full-time roles, and collaborations
        </motion.p>

        {/* Contact Links */}
        <motion.div {...fadeInUp(0.3)} className="flex flex-wrap justify-center gap-4 mt-10">
          {contactLinks.map((link, i) => {
            const Icon = link.icon;
            return (
              <a key={i} href={link.href} target="_blank" rel="noopener noreferrer"
                className="border border-white/10 rounded-full px-6 py-3 text-sm font-medium text-gray-300 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all flex items-center gap-2">
                <Icon className="w-4 h-4" /> {link.label}
              </a>
            );
          })}
        </motion.div>

        {/* Contact Form */}
        <motion.form {...fadeInUp(0.4)} onSubmit={handleSubmit}
          className="bg-white/5 border border-white/10 rounded-3xl p-8 mt-16 text-left">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <input type="text" placeholder="Your Name" required value={form.name}
              onChange={e => setForm({...form, name: e.target.value})}
              className={inputCls} />
            <input type="email" placeholder="Your Email" required value={form.email}
              onChange={e => setForm({...form, email: e.target.value})}
              className={inputCls} />
          </div>
          <input type="text" placeholder="Subject" value={form.subject}
            onChange={e => setForm({...form, subject: e.target.value})}
            className={`${inputCls} mb-4`} />
          <textarea placeholder="Your message..." rows={5} required value={form.message}
            onChange={e => setForm({...form, message: e.target.value})}
            className={`${inputCls} mb-6 resize-none`} />
          <button type="submit"
            className="w-full font-semibold rounded-xl py-4 text-white hover:opacity-90 transition-all flex items-center justify-center gap-2"
            style={{ background: 'linear-gradient(90deg, #4F46E5, #7C3AED)' }}>
            <Send className="w-4 h-4" /> Send Message
          </button>
        </motion.form>
      </div>
    </section>
  );
}

export default function PortfolioPage() {
  const navigate = useNavigate();
  const resumeData = useResumeStore((s) => s.resumeData);
  const [activeSection, setActiveSection] = useState('hero');
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!resumeData.personal.fullName) {
      toast.error('Please build your resume first');
      navigate('/build');
    }
  }, [resumeData, navigate]);

  // Portfolio dark mode
  useEffect(() => {
    document.body.classList.add('portfolio-mode');
    return () => document.body.classList.remove('portfolio-mode');
  }, []);

  // Intersection Observer scroll spy
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );
    const sections = document.querySelectorAll('section[id]');
    sections.forEach((s) => observer.observe(s));
    return () => sections.forEach((s) => observer.unobserve(s));
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCopyCode = () => {
    try {
      const htmlCode = generatePortfolioHTML(resumeData);
      navigator.clipboard.writeText(htmlCode);
      setCopied(true);
      toast.success('Self-contained Portfolio HTML copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error(err);
      toast.error('Failed to copy code.');
    }
  };

  if (!resumeData.personal.fullName) return null;

  return (
    <div className="font-sans relative" style={{ background: '#0a0a0f' }}>
      <PortfolioNav 
        activeSection={activeSection} 
        scrollTo={scrollTo} 
        onViewCode={() => setIsEditorOpen(true)}
        onBack={() => navigate('/preview')}
      />
      <HeroSection personal={resumeData.personal} />
      <AboutSection personal={resumeData.personal} resumeData={resumeData} />
      <SkillsSection skills={resumeData.skills} />
      <ProjectsSection projects={resumeData.projects} />
      <ExperienceSection experience={resumeData.experience} />
      <EducationSection education={resumeData.education} />
      <ContactSection personal={resumeData.personal} />

      {/* Code Editor Modal */}
      <AnimatePresence>
        {isEditorOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="w-full max-w-4xl bg-gray-950 border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col h-[80vh]"
            >
              
              {/* Editor Title Bar */}
              <div className="bg-gray-900 px-4 py-3 flex items-center justify-between border-b border-white/5">
                <div className="flex items-center gap-2">
                  {/* Window Control Dots */}
                  <div className="flex gap-1.5">
                    <div className="w-3.5 h-3.5 rounded-full bg-red-500/80"></div>
                    <div className="w-3.5 h-3.5 rounded-full bg-yellow-500/80"></div>
                    <div className="w-3.5 h-3.5 rounded-full bg-green-500/80"></div>
                  </div>
                  <span className="text-xs font-mono text-gray-400 ml-2">portfolio.html</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopyCode}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5 transition-all"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> Copy Code
                      </>
                    )}
                  </button>
                  
                  <button
                    onClick={() => setIsEditorOpen(false)}
                    className="text-gray-400 hover:text-white p-1 hover:bg-white/5 rounded-lg transition-all"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Code Content */}
              <div className="flex-1 p-4 bg-gray-950 font-mono text-xs text-indigo-200 select-text leading-normal overflow-hidden">
                <textarea
                  readOnly
                  value={generatePortfolioHTML(resumeData)}
                  className="w-full h-full bg-transparent text-indigo-300 font-mono text-xs focus:outline-none resize-none border-none p-0 selection:bg-indigo-500 selection:text-white"
                  onClick={(e) => e.target.select()}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

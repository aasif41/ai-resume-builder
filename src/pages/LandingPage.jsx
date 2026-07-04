import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, ListChecks, LayoutTemplate, FileDown, Globe, Eye, Star } from 'lucide-react';
import Button from '../components/ui/Button';
import { fadeInUp, staggerContainer, cardHover } from '../utils/animations';

const features = [
  { icon: ListChecks, title: 'Step-by-Step Form', desc: 'Fill details in plain English, no formatting needed.' },
  { icon: LayoutTemplate, title: '6 Pro Templates', desc: 'Modern, Classic, Minimal, Creative, Executive, Tech — switch instantly.' },
  { icon: Sparkles, title: 'AI-Powered Suggestions', desc: 'Claude AI reviews and improves your resume content.' },
  { icon: FileDown, title: 'PDF Download', desc: 'One-click high-quality PDF export.' },
  { icon: Globe, title: 'Auto Portfolio', desc: 'Personal portfolio site generated from same data.' },
  { icon: Eye, title: 'Live Preview', desc: 'See changes in real-time as you type.' }
];

const stats = [
  { value: 10000, suffix: '+', label: 'Resumes Built' },
  { value: 6, suffix: '', label: 'Templates' },
  { value: 98, suffix: '%', label: 'Success Rate' },
  { value: 5, prefix: '< ', suffix: ' min', label: 'Build Time' },
];

function useCountUp(end, duration = 1500, startOnView = false) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!startOnView) {
      setStarted(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [startOnView]);

  useEffect(() => {
    if (!started) return;
    let start = 0;
    const startTime = performance.now();
    const animate = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * end));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [started, end, duration]);

  return { count, ref };
}

export default function LandingPage() {
  const scrollToFeatures = () => {
    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 pt-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-indigo-950/20 dark:via-gray-950 dark:to-purple-950/20 -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            <motion.div
              initial="hidden" animate="visible" variants={fadeInUp}
              className="text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 font-medium text-sm mb-6">
                <Sparkles className="w-4 h-4" /> AI Resume Builder
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-white leading-tight mb-6">
                Build Your <span className="gradient-text">Resume & Portfolio</span> in Minutes with AI
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto lg:mx-0">
                Fill in plain English. Get a professional resume + personal portfolio website — instantly.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link to="/build">
                  <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-lg">
                    Start Building Free <span className="ml-2">→</span>
                  </Button>
                </Link>
                <Button variant="secondary" size="lg" onClick={scrollToFeatures} className="w-full sm:w-auto h-14">
                  View Demo
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative hidden lg:block"
            >
              {/* Spinning gradient ring behind card */}
              <div className="absolute inset-0 flex items-center justify-center -z-10">
                <div className="w-[320px] h-[400px] rounded-3xl animate-spin-slow opacity-30"
                  style={{
                    background: 'conic-gradient(from 0deg, #4F46E5, #7C3AED, #a855f7, #4F46E5)',
                    filter: 'blur(40px)',
                  }}
                />
              </div>
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="w-full max-w-md mx-auto aspect-[1/1.4] bg-white rounded-2xl rotate-3 border border-gray-100 overflow-hidden"
                style={{ boxShadow: '0 25px 60px rgba(79, 70, 229, 0.4)' }}
              >
                {/* Mockup Resume Header */}
                <div className="h-1/5 bg-indigo-900" />
                <div className="p-6 space-y-4">
                  <div className="w-1/2 h-4 bg-gray-200 rounded" />
                  <div className="w-full h-px bg-gray-100" />
                  <div className="w-full h-2 bg-gray-100 rounded" />
                  <div className="w-5/6 h-2 bg-gray-100 rounded" />
                  <div className="w-4/6 h-2 bg-gray-100 rounded" />
                  <div className="w-full h-12 bg-gray-50 rounded mt-4" />
                  <div className="w-full h-12 bg-gray-50 rounded" />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-gray-50 dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Everything you need</h2>
            <p className="text-gray-600 dark:text-gray-400">Powerful tools to craft your perfect professional narrative.</p>
          </div>
          
          <motion.div
            variants={staggerContainer}
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={i} variants={fadeInUp} whileHover="hover" initial="rest"
                  className="bg-white dark:bg-gray-950 p-8 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-sm hover:border-indigo-500/40 hover:bg-indigo-500/5 hover:-translate-y-1 transition-all duration-300 cursor-default"
                >
                  <motion.div variants={cardHover}>
                    <div className="inline-flex mb-4 rounded-xl p-3 border border-indigo-500/20"
                      style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.1), rgba(139,92,246,0.1))' }}>
                      <Icon className="w-5 h-5 text-indigo-400" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{f.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400">{f.desc}</p>
                  </motion.div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Stats Row */}
      <section className="py-20 bg-white dark:bg-gray-950 border-b border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => {
              const { count, ref } = useCountUp(stat.value, 1500, true);
              return (
                <div key={i} ref={ref}
                  className="bg-white/50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-800 rounded-2xl p-8 text-center">
                  <p className="text-4xl font-bold gradient-text">
                    {stat.prefix || ''}{count.toLocaleString()}{stat.suffix}
                  </p>
                  <p className="text-gray-500 text-sm mt-2">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center border-b border-gray-100 dark:border-gray-800 pb-24">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-16">How it works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {['Fill Details', 'Choose Template', 'AI Magic', 'Export PDF'].map((step, i) => (
              <div key={i} className="relative">
                <div className="w-16 h-16 mx-auto rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-xl font-bold text-primary-600 mb-4 shadow-sm border border-gray-200 dark:border-gray-700 z-10 relative">
                  {i + 1}
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white">{step}</h3>
                {i < 3 && (
                  <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-gradient-to-r from-gray-200 to-transparent dark:from-gray-800" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-16">Loved by thousands</h2>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { name: 'Sarah J.', role: 'Product Designer', quote: 'The AI suggestions completely transformed my bullet points. Landed a job at Figma!' },
                { name: 'Michael T.', role: 'Software Engineer', quote: 'I generated both my resume and portfolio from the exact same data. Huge time saver.' },
                { name: 'Priya Patel', role: 'Data Scientist', quote: 'The modern template with the sidebar looks incredibly professional. Highly recommend.' }
              ].map((t, i) => (
                <div key={i} className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
                  <div className="flex gap-1 mb-4 text-yellow-400">
                    {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 mb-6 italic">"{t.quote}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold">
                      {t.name[0]}
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-gray-900 dark:text-white">{t.name}</p>
                      <p className="text-xs text-gray-500">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to land your dream job?</h2>
          <p className="text-xl text-gray-400 mb-10">Start building your resume for free today.</p>
          <Link to="/build">
             <Button size="lg" className="h-14 px-10 text-lg shadow-primary-600">
               Build My Resume Now
             </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

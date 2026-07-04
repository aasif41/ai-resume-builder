import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Send, Code2 as Github, Briefcase as Linkedin, Globe } from 'lucide-react';
import toast from 'react-hot-toast';
import Button from '../ui/Button';
import InputField from '../ui/InputField';
import TextAreaField from '../ui/TextAreaField';
import { fadeInUp, slideInLeft, slideInRight } from '../../utils/animations';

export default function ContactSection({ personal }) {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate network request
    setTimeout(() => {
      setLoading(false);
      toast.success('Message sent! (Mock implementation)');
      e.target.reset();
    }, 1000);
  };

  return (
    <section id="contact" className="py-20 bg-white dark:bg-gray-950 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-100 dark:bg-primary-900/20 rounded-full blur-3xl opacity-50 transform translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary-100 dark:bg-secondary-900/20 rounded-full blur-3xl opacity-50 transform -translate-x-1/2 translate-y-1/2" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2">Get In Touch</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-600 to-secondary-600 mx-auto rounded-full mb-6" />
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Open to new opportunities and collaborations. Feel free to reach out using the form below or through my social profiles.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Contact Info */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={slideInLeft}
            className="space-y-8"
          >
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Contact Information</h3>
              
              {personal.email && (
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-primary-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Email Drop</p>
                    <a href={`mailto:${personal.email}`} className="text-lg font-semibold text-gray-900 dark:text-white hover:text-primary-600 transition-colors">
                      {personal.email}
                    </a>
                  </div>
                </div>
              )}

              {personal.location && (
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary-50 dark:bg-secondary-900/30 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-secondary-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Location</p>
                    <p className="text-lg font-semibold text-gray-900 dark:text-white">
                      {personal.location}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="pt-8 border-t border-gray-200 dark:border-gray-800">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Connect Socially</h3>
              <div className="flex gap-4">
                {personal.linkedin && (
                  <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center hover:bg-primary-600 hover:text-white text-gray-600 dark:text-gray-400 transition-all hover:-translate-y-1">
                    <Linkedin className="w-5 h-5" />
                  </a>
                )}
                {personal.github && (
                  <a href={personal.github} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center hover:bg-primary-600 hover:text-white text-gray-600 dark:text-gray-400 transition-all hover:-translate-y-1">
                    <Github className="w-5 h-5" />
                  </a>
                )}
                {personal.website && (
                  <a href={personal.website} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center hover:bg-primary-600 hover:text-white text-gray-600 dark:text-gray-400 transition-all hover:-translate-y-1">
                    <Globe className="w-5 h-5" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={slideInRight}
          >
            <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl shadow-xl shadow-gray-200/50 dark:shadow-black/20 border border-gray-100 dark:border-gray-800">
              <form onSubmit={handleSubmit} className="space-y-5">
                <InputField
                  label="Name"
                  name="name"
                  placeholder="Your Name"
                  required
                />
                <InputField
                  label="Email"
                  name="email"
                  type="email"
                  placeholder="Your Email Address"
                  required
                />
                <TextAreaField
                  label="Message"
                  name="message"
                  placeholder="How can I help you?"
                  rows={5}
                  required
                />
                <Button type="submit" className="w-full mt-2" loading={loading} size="lg">
                  Send Message <Send className="w-4 h-4" />
                </Button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

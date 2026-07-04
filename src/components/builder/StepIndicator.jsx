import React from 'react';
import { motion } from 'framer-motion';
import { Check, User, GraduationCap, Briefcase, Code2, FolderKanban, Award } from 'lucide-react';
import clsx from 'clsx';
import { calculateProgress } from '../../utils/formatters';
import useResumeStore from '../../store/useResumeStore';

const steps = [
  { label: 'Personal Info', icon: User },
  { label: 'Education', icon: GraduationCap },
  { label: 'Experience', icon: Briefcase },
  { label: 'Skills', icon: Code2 },
  { label: 'Projects', icon: FolderKanban },
  { label: 'Certifications', icon: Award },
];

export default function StepIndicator({ currentStep, onStepClick }) {
  const resumeData = useResumeStore((s) => s.resumeData);
  const progress = calculateProgress(resumeData);

  return (
    <div className="w-full">
      {/* Progress Ring */}
      <div className="flex items-center justify-center mb-8">
        <div className="relative w-24 h-24">
          <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="42" stroke="currentColor" strokeWidth="6" fill="none"
              className="text-gray-200 dark:text-gray-800" />
            <motion.circle
              cx="50" cy="50" r="42" stroke="url(#progressGradient)" strokeWidth="6" fill="none"
              strokeLinecap="round"
              initial={{ strokeDasharray: '264', strokeDashoffset: '264' }}
              animate={{ strokeDashoffset: 264 - (264 * progress) / 100 }}
              transition={{ duration: 1, ease: 'easeOut' }}
            />
            <defs>
              <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#4F46E5" />
                <stop offset="100%" stopColor="#7C3AED" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xl font-bold text-gray-900 dark:text-white">{progress}%</span>
          </div>
        </div>
      </div>

      {/* Steps - Vertical on desktop */}
      <div className="hidden lg:block space-y-1">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isActive = index === currentStep;
          const isCompleted = index < currentStep;

          return (
            <button
              key={index}
              onClick={() => onStepClick(index)}
              className={clsx(
                'w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-left group',
                isActive
                  ? 'bg-primary-50 dark:bg-primary-950 text-primary-600'
                  : isCompleted
                  ? 'text-green-600 hover:bg-green-50 dark:hover:bg-green-950/30'
                  : 'text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
              )}
            >
              <div
                className={clsx(
                  'w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0 transition-all',
                  isActive
                    ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/30'
                    : isCompleted
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400 group-hover:bg-gray-300'
                )}
              >
                {isCompleted ? <Check className="w-4 h-4" /> : index + 1}
              </div>
              <span className={clsx('text-sm font-medium', isActive && 'font-semibold')}>
                {step.label}
              </span>
              {isActive && (
                <motion.div
                  layoutId="activeStep"
                  className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-600"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Steps - Horizontal on mobile */}
      <div className="lg:hidden flex gap-1 overflow-x-auto pb-2">
        {steps.map((step, index) => {
          const isActive = index === currentStep;
          const isCompleted = index < currentStep;

          return (
            <button
              key={index}
              onClick={() => onStepClick(index)}
              className={clsx(
                'flex-shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium transition-all',
                isActive
                  ? 'bg-primary-600 text-white'
                  : isCompleted
                  ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                  : 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400'
              )}
            >
              {isCompleted ? <Check className="w-3 h-3" /> : <span>{index + 1}</span>}
              <span className="hidden sm:inline">{step.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

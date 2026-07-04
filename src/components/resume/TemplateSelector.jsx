import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import useResumeStore from '../../store/useResumeStore';

import ModernTemplate from './ModernTemplate';
import ClassicTemplate from './ClassicTemplate';
import MinimalTemplate from './MinimalTemplate';
import CreativeTemplate from './CreativeTemplate';
import ExecutiveTemplate from './ExecutiveTemplate';
import TechTemplate from './TechTemplate';

const templates = [
  { id: 'modern', name: 'Modern', tag: 'Popular', tagColor: 'bg-indigo-100 text-indigo-700' },
  { id: 'classic', name: 'Classic', tag: 'ATS Safe', tagColor: 'bg-emerald-100 text-emerald-700' },
  { id: 'minimal', name: 'Minimal', tag: 'Clean', tagColor: 'bg-gray-100 text-gray-700' },
  { id: 'creative', name: 'Creative', tag: 'Bold', tagColor: 'bg-violet-100 text-violet-700' },
  { id: 'executive', name: 'Executive', tag: 'Premium', tagColor: 'bg-amber-100 text-amber-700' },
  { id: 'tech', name: 'Tech', tag: 'Dev', tagColor: 'bg-blue-100 text-blue-700' },
];

const TemplateComponents = {
  modern: ModernTemplate,
  classic: ClassicTemplate,
  minimal: MinimalTemplate,
  creative: CreativeTemplate,
  executive: ExecutiveTemplate,
  tech: TechTemplate,
};

export default function TemplateSelector({ selected, onSelect }) {
  const resumeData = useResumeStore((s) => s.resumeData);

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
        Choose Template
      </h3>
      <div className="grid grid-cols-3 gap-3">
        {templates.map((template) => {
          const isSelected = selected === template.id;
          const TemplateComp = TemplateComponents[template.id];
          return (
            <motion.button
              key={template.id}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelect(template.id)}
              className={`relative rounded-xl border-2 transition-all duration-200 p-1.5 text-center ${
                isSelected
                  ? 'border-indigo-500 ring-2 ring-indigo-500 ring-offset-2 scale-[1.02] shadow-lg'
                  : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 hover:shadow-md bg-white dark:bg-gray-900'
              }`}
            >
              {/* Check badge */}
              {isSelected && (
                <motion.div
                  layoutId="templateCheck"
                  className="absolute -top-1.5 -right-1.5 z-10 w-5 h-5 rounded-full bg-indigo-600 flex items-center justify-center shadow-md"
                >
                  <Check className="w-3 h-3 text-white" />
                </motion.div>
              )}

              {/* Mini preview */}
              <div
                className="mx-auto rounded-lg overflow-hidden border border-gray-100 dark:border-gray-700"
                style={{
                  width: '100%',
                  height: '130px',
                  position: 'relative',
                }}
              >
                <div
                  style={{
                    transform: 'scale(0.18)',
                    transformOrigin: 'top left',
                    width: '794px',
                    height: '1123px',
                    pointerEvents: 'none',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                  }}
                >
                  <TemplateComp data={resumeData} />
                </div>
              </div>

              {/* Name */}
              <p className="text-xs font-semibold text-gray-900 dark:text-white mt-1.5">{template.name}</p>

              {/* Tag */}
              <span className={`inline-block text-[10px] font-medium rounded-full px-1.5 py-0.5 mt-0.5 ${template.tagColor}`}>
                {template.tag}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

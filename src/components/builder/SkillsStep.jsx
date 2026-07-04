import React from 'react';
import { motion } from 'framer-motion';
import useResumeStore from '../../store/useResumeStore';
import TagInput from '../ui/TagInput';
import { fadeInUp } from '../../utils/animations';

export default function SkillsStep() {
  const skills = useResumeStore((s) => s.resumeData.skills);
  const updateSkills = useResumeStore((s) => s.updateSkills);

  return (
    <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Skills</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Add your skills by category. Type a skill and press Enter or comma to add it.
        </p>
      </div>

      <div className="space-y-6">
        <div className="p-5 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
          <TagInput
            label="💻 Technical Skills"
            tags={skills.technical}
            onChange={(tags) => updateSkills('technical', tags)}
            placeholder="e.g. React, Python, SQL..."
          />
        </div>

        <div className="p-5 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
          <TagInput
            label="🤝 Soft Skills"
            tags={skills.soft}
            onChange={(tags) => updateSkills('soft', tags)}
            placeholder="e.g. Leadership, Communication..."
          />
        </div>

        <div className="p-5 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
          <TagInput
            label="🌍 Languages"
            tags={skills.languages}
            onChange={(tags) => updateSkills('languages', tags)}
            placeholder="e.g. English – Native, Hindi – Fluent..."
          />
        </div>

        <div className="p-5 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
          <TagInput
            label="🛠 Tools & Platforms"
            tags={skills.tools}
            onChange={(tags) => updateSkills('tools', tags)}
            placeholder="e.g. Figma, AWS, Git..."
          />
        </div>
      </div>
    </motion.div>
  );
}

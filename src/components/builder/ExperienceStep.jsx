import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, ChevronDown, ChevronUp, Briefcase } from 'lucide-react';
import useResumeStore from '../../store/useResumeStore';
import InputField from '../ui/InputField';
import TextAreaField from '../ui/TextAreaField';
import TagInput from '../ui/TagInput';
import Button from '../ui/Button';
import { fadeInUp, scaleIn } from '../../utils/animations';

export default function ExperienceStep() {
  const experience = useResumeStore((s) => s.resumeData.experience);
  const addExperience = useResumeStore((s) => s.addExperience);
  const updateExperience = useResumeStore((s) => s.updateExperience);
  const removeExperience = useResumeStore((s) => s.removeExperience);
  const [collapsed, setCollapsed] = useState({});

  const toggleCollapse = (id) => {
    setCollapsed((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAdd = () => {
    addExperience({
      company: '',
      role: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
      bullets: [],
    });
  };

  const handleChange = (id, field, value) => {
    updateExperience(id, { [field]: value });
  };

  return (
    <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Work Experience</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Add your professional experience</p>
      </div>

      <AnimatePresence mode="popLayout">
        {experience.map((exp) => (
          <motion.div
            key={exp.id}
            variants={scaleIn}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, scale: 0.9 }}
            layout
            className="border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden bg-white dark:bg-gray-900"
          >
            <div
              className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
              onClick={() => toggleCollapse(exp.id)}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-secondary-100 dark:bg-secondary-900/40 flex items-center justify-center">
                  <Briefcase className="w-5 h-5 text-secondary-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white text-sm">
                    {exp.role || 'New Experience Entry'}
                  </p>
                  <p className="text-xs text-gray-500">{exp.company}{exp.current ? ' • Current' : ''}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={(e) => { e.stopPropagation(); removeExperience(exp.id); }}
                  className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/30 text-red-500 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                {collapsed[exp.id] ? <ChevronDown className="w-4 h-4 text-gray-400" /> : <ChevronUp className="w-4 h-4 text-gray-400" />}
              </div>
            </div>

            <AnimatePresence>
              {!collapsed[exp.id] && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="p-4 pt-0 space-y-4 border-t border-gray-100 dark:border-gray-800">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                      <InputField
                        label="Company"
                        name={`company-${exp.id}`}
                        placeholder="e.g. Google"
                        value={exp.company}
                        onChange={(e) => handleChange(exp.id, 'company', e.target.value)}
                        required
                      />
                      <InputField
                        label="Job Title"
                        name={`role-${exp.id}`}
                        placeholder="e.g. Software Engineer"
                        value={exp.role}
                        onChange={(e) => handleChange(exp.id, 'role', e.target.value)}
                        required
                      />
                      <InputField
                        label="Start Date"
                        name={`startDate-${exp.id}`}
                        type="month"
                        value={exp.startDate}
                        onChange={(e) => handleChange(exp.id, 'startDate', e.target.value)}
                        required
                      />
                      <div>
                        <InputField
                          label="End Date"
                          name={`endDate-${exp.id}`}
                          type="month"
                          value={exp.endDate}
                          onChange={(e) => handleChange(exp.id, 'endDate', e.target.value)}
                          disabled={exp.current}
                          required={!exp.current}
                        />
                        <label className="flex items-center gap-2 mt-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={exp.current}
                            onChange={(e) => handleChange(exp.id, 'current', e.target.checked)}
                            className="w-4 h-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                          />
                          <span className="text-sm text-gray-600 dark:text-gray-400">Currently working here</span>
                        </label>
                      </div>
                    </div>

                    <TextAreaField
                      label="Description"
                      name={`description-${exp.id}`}
                      placeholder="Brief description of your role..."
                      value={exp.description}
                      onChange={(e) => handleChange(exp.id, 'description', e.target.value)}
                      rows={2}
                    />

                    <TagInput
                      label="Key Achievements"
                      tags={exp.bullets || []}
                      onChange={(bullets) => handleChange(exp.id, 'bullets', bullets)}
                      placeholder="Type an achievement and press Enter..."
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </AnimatePresence>

      <Button variant="secondary" onClick={handleAdd} className="w-full">
        <Plus className="w-4 h-4" /> Add Experience
      </Button>
    </motion.div>
  );
}

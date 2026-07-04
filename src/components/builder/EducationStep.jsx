import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, ChevronDown, ChevronUp, GraduationCap } from 'lucide-react';
import useResumeStore from '../../store/useResumeStore';
import InputField from '../ui/InputField';
import TextAreaField from '../ui/TextAreaField';
import Button from '../ui/Button';
import { fadeInUp, scaleIn } from '../../utils/animations';

export default function EducationStep() {
  const education = useResumeStore((s) => s.resumeData.education);
  const addEducation = useResumeStore((s) => s.addEducation);
  const updateEducation = useResumeStore((s) => s.updateEducation);
  const removeEducation = useResumeStore((s) => s.removeEducation);
  const [collapsed, setCollapsed] = useState({});

  const toggleCollapse = (id) => {
    setCollapsed((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAdd = () => {
    addEducation({
      institution: '',
      degree: '',
      field: '',
      startYear: '',
      endYear: '',
      gpa: '',
      description: '',
    });
  };

  const handleChange = (id, field, value) => {
    updateEducation(id, { [field]: value });
  };

  return (
    <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Education</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Add your educational background</p>
      </div>

      <AnimatePresence mode="popLayout">
        {education.map((edu) => (
          <motion.div
            key={edu.id}
            variants={scaleIn}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, scale: 0.9 }}
            layout
            className="border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden bg-white dark:bg-gray-900"
          >
            {/* Header */}
            <div
              className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
              onClick={() => toggleCollapse(edu.id)}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white text-sm">
                    {edu.institution || 'New Education Entry'}
                  </p>
                  <p className="text-xs text-gray-500">{edu.degree}{edu.field ? ` in ${edu.field}` : ''}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={(e) => { e.stopPropagation(); removeEducation(edu.id); }}
                  className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/30 text-red-500 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                {collapsed[edu.id] ? <ChevronDown className="w-4 h-4 text-gray-400" /> : <ChevronUp className="w-4 h-4 text-gray-400" />}
              </div>
            </div>

            {/* Body */}
            <AnimatePresence>
              {!collapsed[edu.id] && (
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
                        label="Institution"
                        name={`institution-${edu.id}`}
                        placeholder="e.g. MIT"
                        value={edu.institution}
                        onChange={(e) => handleChange(edu.id, 'institution', e.target.value)}
                        required
                      />
                      <InputField
                        label="Degree"
                        name={`degree-${edu.id}`}
                        placeholder="e.g. Bachelor of Technology"
                        value={edu.degree}
                        onChange={(e) => handleChange(edu.id, 'degree', e.target.value)}
                        required
                      />
                      <InputField
                        label="Field of Study"
                        name={`field-${edu.id}`}
                        placeholder="e.g. Computer Science"
                        value={edu.field}
                        onChange={(e) => handleChange(edu.id, 'field', e.target.value)}
                        required
                      />
                      <InputField
                        label="GPA"
                        name={`gpa-${edu.id}`}
                        placeholder="e.g. 3.8/4.0"
                        value={edu.gpa}
                        onChange={(e) => handleChange(edu.id, 'gpa', e.target.value)}
                      />
                      <InputField
                        label="Start Year"
                        name={`startYear-${edu.id}`}
                        placeholder="e.g. 2018"
                        value={edu.startYear}
                        onChange={(e) => handleChange(edu.id, 'startYear', e.target.value)}
                        required
                      />
                      <InputField
                        label="End Year"
                        name={`endYear-${edu.id}`}
                        placeholder="e.g. 2022"
                        value={edu.endYear}
                        onChange={(e) => handleChange(edu.id, 'endYear', e.target.value)}
                        required
                      />
                    </div>
                    <TextAreaField
                      label="Additional Notes"
                      name={`description-${edu.id}`}
                      placeholder="Honors, activities, relevant coursework..."
                      value={edu.description}
                      onChange={(e) => handleChange(edu.id, 'description', e.target.value)}
                      rows={2}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </AnimatePresence>

      <Button variant="secondary" onClick={handleAdd} className="w-full">
        <Plus className="w-4 h-4" /> Add Education
      </Button>
    </motion.div>
  );
}

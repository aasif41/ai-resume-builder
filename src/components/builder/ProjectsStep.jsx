import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, ChevronDown, ChevronUp, FolderKanban } from 'lucide-react';
import useResumeStore from '../../store/useResumeStore';
import InputField from '../ui/InputField';
import TextAreaField from '../ui/TextAreaField';
import TagInput from '../ui/TagInput';
import Button from '../ui/Button';
import { fadeInUp, scaleIn } from '../../utils/animations';

export default function ProjectsStep() {
  const projects = useResumeStore((s) => s.resumeData.projects);
  const addProject = useResumeStore((s) => s.addProject);
  const updateProject = useResumeStore((s) => s.updateProject);
  const removeProject = useResumeStore((s) => s.removeProject);
  const [collapsed, setCollapsed] = useState({});

  const toggleCollapse = (id) => {
    setCollapsed((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAdd = () => {
    addProject({
      name: '',
      description: '',
      techStack: [],
      liveUrl: '',
      repoUrl: '',
      highlights: [],
    });
  };

  const handleChange = (id, field, value) => {
    updateProject(id, { [field]: value });
  };

  return (
    <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Projects</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Showcase your best work</p>
      </div>

      <AnimatePresence mode="popLayout">
        {projects.map((proj) => (
          <motion.div
            key={proj.id}
            variants={scaleIn}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, scale: 0.9 }}
            layout
            className="border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden bg-white dark:bg-gray-900"
          >
            <div
              className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
              onClick={() => toggleCollapse(proj.id)}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-accent-400/20 dark:bg-accent-500/20 flex items-center justify-center">
                  <FolderKanban className="w-5 h-5 text-accent-600 dark:text-accent-400" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white text-sm">
                    {proj.name || 'New Project'}
                  </p>
                  <p className="text-xs text-gray-500">{proj.techStack?.join(', ') || 'No tech stack'}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={(e) => { e.stopPropagation(); removeProject(proj.id); }}
                  className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/30 text-red-500 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                {collapsed[proj.id] ? <ChevronDown className="w-4 h-4 text-gray-400" /> : <ChevronUp className="w-4 h-4 text-gray-400" />}
              </div>
            </div>

            <AnimatePresence>
              {!collapsed[proj.id] && (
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
                        label="Project Name"
                        name={`name-${proj.id}`}
                        placeholder="e.g. PayTrack"
                        value={proj.name}
                        onChange={(e) => handleChange(proj.id, 'name', e.target.value)}
                        required
                        className="md:col-span-2"
                      />
                      <InputField
                        label="Live URL"
                        name={`liveUrl-${proj.id}`}
                        placeholder="https://..."
                        value={proj.liveUrl}
                        onChange={(e) => handleChange(proj.id, 'liveUrl', e.target.value)}
                      />
                      <InputField
                        label="GitHub / Repo URL"
                        name={`repoUrl-${proj.id}`}
                        placeholder="https://github.com/..."
                        value={proj.repoUrl}
                        onChange={(e) => handleChange(proj.id, 'repoUrl', e.target.value)}
                      />
                    </div>

                    <TextAreaField
                      label="Short Description"
                      name={`description-${proj.id}`}
                      placeholder="Describe what the project does..."
                      value={proj.description}
                      onChange={(e) => handleChange(proj.id, 'description', e.target.value)}
                      rows={2}
                      required
                    />

                    <TagInput
                      label="Tech Stack"
                      tags={proj.techStack || []}
                      onChange={(tags) => handleChange(proj.id, 'techStack', tags)}
                      placeholder="e.g. React, Node.js..."
                    />

                    <TagInput
                      label="Key Highlights"
                      tags={proj.highlights || []}
                      onChange={(tags) => handleChange(proj.id, 'highlights', tags)}
                      placeholder="Type a highlight and press Enter..."
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </AnimatePresence>

      <Button variant="secondary" onClick={handleAdd} className="w-full">
        <Plus className="w-4 h-4" /> Add Project
      </Button>
    </motion.div>
  );
}

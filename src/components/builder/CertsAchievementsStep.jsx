import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Award, Trophy } from 'lucide-react';
import useResumeStore from '../../store/useResumeStore';
import InputField from '../ui/InputField';
import TagInput from '../ui/TagInput';
import Button from '../ui/Button';
import { fadeInUp, scaleIn } from '../../utils/animations';

export default function CertsAchievementsStep() {
  const certifications = useResumeStore((s) => s.resumeData.certifications);
  const achievements = useResumeStore((s) => s.resumeData.achievements);
  const addCertification = useResumeStore((s) => s.addCertification);
  const removeCertification = useResumeStore((s) => s.removeCertification);
  const setAchievements = useResumeStore((s) => s.setAchievements);

  const [certData, setCertData] = React.useState({});

  const handleAddCert = () => {
    addCertification({
      name: '',
      issuer: '',
      date: '',
      credentialUrl: '',
    });
  };

  const handleCertChange = (id, field, value) => {
    // Update local state immediately for smooth UX
    setCertData((prev) => ({
      ...prev,
      [id]: { ...prev[id], [field]: value },
    }));
    // Also update store
    const store = useResumeStore.getState();
    const cert = store.resumeData.certifications.find((c) => c.id === id);
    if (cert) {
      const updated = store.resumeData.certifications.map((c) =>
        c.id === id ? { ...c, [field]: value } : c
      );
      useResumeStore.setState((state) => ({
        resumeData: { ...state.resumeData, certifications: updated },
      }));
    }
  };

  return (
    <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="space-y-8">
      {/* Certifications Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center">
            <Award className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Certifications</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">Add your professional certifications</p>
          </div>
        </div>

        <AnimatePresence mode="popLayout">
          {certifications.map((cert) => (
            <motion.div
              key={cert.id}
              variants={scaleIn}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, scale: 0.9 }}
              layout
              className="border border-gray-200 dark:border-gray-700 rounded-2xl p-4 bg-white dark:bg-gray-900"
            >
              <div className="flex justify-between items-start mb-4">
                <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  {cert.name || 'New Certification'}
                </h4>
                <button
                  onClick={() => removeCertification(cert.id)}
                  className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/30 text-red-500 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputField
                  label="Certification Name"
                  name={`certName-${cert.id}`}
                  placeholder="e.g. AWS Solutions Architect"
                  value={cert.name}
                  onChange={(e) => handleCertChange(cert.id, 'name', e.target.value)}
                  required
                />
                <InputField
                  label="Issuing Organization"
                  name={`certIssuer-${cert.id}`}
                  placeholder="e.g. Amazon Web Services"
                  value={cert.issuer}
                  onChange={(e) => handleCertChange(cert.id, 'issuer', e.target.value)}
                  required
                />
                <InputField
                  label="Date"
                  name={`certDate-${cert.id}`}
                  type="month"
                  value={cert.date}
                  onChange={(e) => handleCertChange(cert.id, 'date', e.target.value)}
                  required
                />
                <InputField
                  label="Credential URL"
                  name={`certUrl-${cert.id}`}
                  placeholder="https://..."
                  value={cert.credentialUrl}
                  onChange={(e) => handleCertChange(cert.id, 'credentialUrl', e.target.value)}
                />
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        <Button variant="secondary" onClick={handleAddCert} className="w-full">
          <Plus className="w-4 h-4" /> Add Certification
        </Button>
      </div>

      {/* Achievements */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/40 flex items-center justify-center">
            <Trophy className="w-5 h-5 text-amber-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Achievements</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">Add noteworthy accomplishments</p>
          </div>
        </div>

        <div className="p-5 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
          <TagInput
            label="Your Achievements"
            tags={achievements}
            onChange={setAchievements}
            placeholder="e.g. Winner — Smart India Hackathon 2021..."
            maxTags={20}
          />
        </div>
      </div>
    </motion.div>
  );
}

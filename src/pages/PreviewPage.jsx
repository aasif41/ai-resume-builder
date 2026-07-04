import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Download, Sparkles, Globe, Edit2, ZoomIn, ZoomOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import useResumeStore from '../store/useResumeStore';
import { generatePDF } from '../services/pdfService.jsx';
import toast from 'react-hot-toast';

import TemplateSelector from '../components/resume/TemplateSelector';
import ModernTemplate from '../components/resume/ModernTemplate';
import ClassicTemplate from '../components/resume/ClassicTemplate';
import MinimalTemplate from '../components/resume/MinimalTemplate';
import CreativeTemplate from '../components/resume/CreativeTemplate';
import ExecutiveTemplate from '../components/resume/ExecutiveTemplate';
import TechTemplate from '../components/resume/TechTemplate';
import Button from '../components/ui/Button';

const TemplateMap = {
  modern: ModernTemplate,
  classic: ClassicTemplate,
  minimal: MinimalTemplate,
  creative: CreativeTemplate,
  executive: ExecutiveTemplate,
  tech: TechTemplate,
};

export default function PreviewPage() {
  const navigate = useNavigate();
  const resumeData = useResumeStore((s) => s.resumeData);
  const selectedTemplate = useResumeStore((s) => s.selectedTemplate);
  const setSelectedTemplate = useResumeStore((s) => s.setSelectedTemplate);
  
  const [scale, setScale] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);

  // Redirect if no data
  React.useEffect(() => {
    if (!resumeData.personal.fullName) {
      toast.error('Please fill in your details first');
      navigate('/build');
    }
  }, [resumeData, navigate]);

  const handleDownload = async () => {
    try {
      setIsGenerating(true);
      await generatePDF(resumeData, selectedTemplate);
      toast.success('PDF downloaded successfully!');
    } catch (error) {
      console.error('PDF generation error:', error);
      toast.error('Failed to generate PDF. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const ActiveTemplate = TemplateMap[selectedTemplate] || ModernTemplate;

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950 pt-16 flex flex-col md:flex-row overflow-hidden">
      
      {/* Left Sidebar - Options */}
      <div className="w-full md:w-80 lg:w-96 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 p-6 flex flex-col md:h-[calc(100vh-64px)] overflow-y-auto">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Resume Settings</h2>
        
        <div className="mb-8">
          <TemplateSelector selected={selectedTemplate} onSelect={setSelectedTemplate} />
        </div>

        <div className="space-y-3 mt-auto pt-6 border-t border-gray-200 dark:border-gray-800">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-2">
            Actions
          </h3>
          
          <Button
            variant="primary"
            className="w-full justify-start"
            onClick={handleDownload}
            loading={isGenerating}
          >
            <Download className="w-4 h-4" /> Download PDF
          </Button>

          <Button
            variant="secondary"
            className="w-full justify-start bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-400 border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/40"
            onClick={() => navigate('/ai-edit')}
          >
            <Sparkles className="w-4 h-4" /> Get AI Suggestions
          </Button>

          <Button
            variant="ghost"
            className="w-full justify-start border border-gray-200 dark:border-gray-800"
            onClick={() => navigate('/portfolio')}
          >
            <Globe className="w-4 h-4" /> View Portfolio
          </Button>
          
          <Button
            variant="ghost"
            className="w-full justify-start"
            onClick={() => navigate('/build')}
          >
            <Edit2 className="w-4 h-4" /> Edit Resume
          </Button>
        </div>
      </div>

      {/* Right Area - Zoomable Preview */}
      <div className="flex-1 bg-gray-100 dark:bg-gray-950 flex flex-col relative h-[calc(100vh-64px)]">
        
        {/* Zoom Controls */}
        <div className="absolute top-4 right-4 z-10 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-xl p-1.5 shadow-lg border border-gray-200 dark:border-gray-700 flex items-center gap-1">
          <button
            onClick={() => setScale(s => Math.max(0.5, s - 0.25))}
            className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400"
            title="Zoom Out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="text-xs font-medium w-12 text-center text-gray-700 dark:text-gray-300">
            {Math.round(scale * 100)}%
          </span>
          <button
            onClick={() => setScale(s => Math.min(1.5, s + 0.25))}
            className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400"
            title="Zoom In"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Container */}
        <div className="flex-1 overflow-auto p-4 md:p-8 flex justify-center items-start">
          {/* A4 Paper Dimensions wrapper */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedTemplate}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="bg-white shadow-2xl transition-transform duration-200 ease-out origin-top"
              style={{ 
                width: '794px',
                minHeight: '1123px',
                transform: `scale(${scale})`,
                marginBottom: `${Math.max(0, (scale - 1) * 1123)}px`
              }}
            >
              <ActiveTemplate data={resumeData} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

    </div>
  );
}

import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, ArrowLeft } from 'lucide-react';
import useResumeStore from '../store/useResumeStore';
import useAISuggest from '../hooks/useAISuggest';
import Button from '../components/ui/Button';
import TextAreaField from '../components/ui/TextAreaField';

export default function AIEditPage() {
  const navigate = useNavigate();
  const resumeData = useResumeStore((s) => s.resumeData);
  const aiSuggestions = useResumeStore((s) => s.aiSuggestions);
  const setAiSuggestions = useResumeStore((s) => s.setAiSuggestions);
  
  const updatePersonal = useResumeStore((s) => s.updatePersonal);
  const updateExperience = useResumeStore((s) => s.updateExperience);
  
  const { loading, error, fetchSuggestions } = useAISuggest();

  // Clear suggestions on load for a fresh session
  useEffect(() => {
    if (!resumeData.personal.fullName) {
      navigate('/build');
    }
  }, [resumeData, navigate]);

  const handleApplySuggestion = (suggestion, index) => {
    // Basic auto-apply logic based on section string matching
    const section = suggestion.section.toLowerCase();
    let applied = false;

    if (section.includes('summary')) {
      updatePersonal({ summary: suggestion.improved });
      applied = true;
    } else if (section.includes('experience')) {
      // Find the first experience entry that contains the original text
      const exp = resumeData.experience.find(e => 
        e.description?.includes(suggestion.original) || 
        e.bullets?.some(b => b.includes(suggestion.original))
      );
      
      if (exp) {
        if (exp.description?.includes(suggestion.original)) {
          updateExperience(exp.id, { 
            description: exp.description.replace(suggestion.original, suggestion.improved) 
          });
          applied = true;
        } else {
          const newBullets = exp.bullets.map(b => 
            b.includes(suggestion.original) ? suggestion.improved : b
          );
          updateExperience(exp.id, { bullets: newBullets });
          applied = true;
        }
      }
    }

    if (applied || section.includes('skills') || section.includes('projects')) {
      // For skills/projects, it's safer for the user to manually copy-paste right now
      // as the data structures are more complex (arrays of strings or tags).
      // If we couldn't auto-apply, we leave it, the user can manually copy it.
    }

    // Remove the applied suggestion from the list
    const newSuggestions = [...aiSuggestions];
    newSuggestions.splice(index, 1);
    setAiSuggestions(newSuggestions);
  };

  const handleDismiss = (index) => {
    const newSuggestions = [...aiSuggestions];
    newSuggestions.splice(index, 1);
    setAiSuggestions(newSuggestions);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pt-16 flex flex-col">
      {/* Header */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-2 text-gray-900 dark:text-white">
              <Sparkles className="w-6 h-6 text-primary-600" />
              AI Resume Improver
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Get expert feedback on your resume content.</p>
          </div>
          <div className="flex gap-3">
            <Button variant="ghost" onClick={() => navigate('/build')}>
              <ArrowLeft className="w-4 h-4 mr-1" /> Back to Edit Form
            </Button>
            <Button variant="primary" onClick={() => navigate('/preview')}>
              Regenerate Resume <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Column: Editable Outline */}
        <div className="space-y-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Your Current Content</h2>
          
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 p-6 space-y-6">
            
            {/* Summary */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-3">Professional Summary</h3>
              <TextAreaField
                value={resumeData.personal.summary}
                onChange={(e) => updatePersonal({ summary: e.target.value })}
                rows={4}
                className="w-full bg-gray-50 dark:bg-gray-950"
              />
            </div>

            {/* Experience */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-3">Experience</h3>
              <div className="space-y-4">
                {resumeData.experience.map(exp => (
                  <div key={exp.id} className="p-4 rounded-xl bg-gray-50 dark:bg-gray-950 border border-gray-100 dark:border-gray-800">
                    <p className="font-semibold text-sm mb-2">{exp.role} at {exp.company}</p>
                    <TextAreaField
                      value={exp.description}
                      onChange={(e) => updateExperience(exp.id, { description: e.target.value })}
                      rows={2}
                      className="mb-3"
                    />
                    <div className="space-y-2">
                      {exp.bullets.map((b, i) => (
                        <input
                          key={i}
                          type="text"
                          value={b}
                          onChange={(e) => {
                            const newBullets = [...exp.bullets];
                            newBullets[i] = e.target.value;
                            updateExperience(exp.id, { bullets: newBullets });
                          }}
                          className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 focus:ring-primary-500 focus:border-primary-500"
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Right Column: AI Suggestions Panel */}
        <div className="flex flex-col h-full max-h-[calc(100vh-200px)]">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">AI Suggestions</h2>
            <Button onClick={fetchSuggestions} loading={loading} disabled={loading}>
              <Sparkles className="w-4 h-4 mr-2" /> Analyze My Resume
            </Button>
          </div>

          <div className="flex-1 overflow-y-auto bg-gray-100/50 dark:bg-gray-900/50 rounded-2xl border border-gray-200 dark:border-gray-800 p-2 sm:p-4">
            {error ? (
              <div className="h-full flex flex-col items-center justify-center p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mb-4 text-red-600">
                  ⚠️
                </div>
                <p className="text-red-500 font-medium">{error}</p>
                <p className="text-sm text-gray-500 mt-2">Showing fallback demo suggestions.</p>
              </div>
            ) : aiSuggestions.length === 0 && !loading ? (
              <div className="h-full flex flex-col items-center justify-center p-6 text-center opacity-60">
                <Sparkles className="w-12 h-12 text-primary-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Ready to analyze</h3>
                <p className="text-sm text-gray-500 max-w-sm">Click "Analyze My Resume" above to have Claude AI review your content for impact, clarity, and keyword optimization.</p>
              </div>
            ) : null}

            <div className="space-y-4">
              {aiSuggestions.map((suggestion, index) => (
                <div key={index} className="bg-white dark:bg-gray-900 p-5 rounded-2xl shadow-sm border border-indigo-100 dark:border-indigo-900/30">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2 py-0.5 rounded text-xs font-semibold bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300">
                      {suggestion.section}
                    </span>
                    <span className="text-xs font-medium text-red-500 dark:text-red-400 break-words flex-1">
                      {suggestion.issue}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="p-3 bg-red-50 dark:bg-red-900/10 rounded-xl border border-red-100 dark:border-red-900/20">
                      <p className="text-[10px] uppercase font-bold text-red-400 mb-1">Original</p>
                      <p className="text-sm text-gray-700 dark:text-gray-300 line-through opacity-70">
                        {suggestion.original}
                      </p>
                    </div>
                    <div className="p-3 bg-green-50 dark:bg-green-900/10 rounded-xl border border-green-100 dark:border-green-900/20">
                      <p className="text-[10px] uppercase font-bold text-green-500 mb-1">Improved</p>
                      <p className="text-sm text-gray-900 dark:text-gray-100 font-medium">
                        {suggestion.improved}
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="sm" onClick={() => handleDismiss(index)}>
                      Dismiss
                    </Button>
                    <Button size="sm" onClick={() => handleApplySuggestion(suggestion, index)}>
                      Apply Suggestion
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

import { useState, useCallback } from 'react';
import { analyzeResume } from '../services/geminiService';
import useResumeStore from '../store/useResumeStore';
import toast from 'react-hot-toast';

export default function useAISuggest() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const resumeData = useResumeStore((s) => s.resumeData);
  const setAiSuggestions = useResumeStore((s) => s.setAiSuggestions);

  const fetchSuggestions = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await analyzeResume(resumeData);
      if (result.error) {
        setError(result.error);
        toast.error(result.error);
      } else {
        setAiSuggestions(result.suggestions || []);
        toast.success(`Got ${result.suggestions?.length || 0} AI suggestions!`);
      }
    } catch (err) {
      const msg = 'AI suggestions unavailable — check your API key';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }, [resumeData, setAiSuggestions]);

  return { loading, error, fetchSuggestions };
}

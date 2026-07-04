import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FormProvider, useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { ChevronRight, ChevronLeft, Check } from 'lucide-react';
import useResumeStore from '../store/useResumeStore';
import useFormStep from '../hooks/useFormStep';

import StepIndicator from '../components/builder/StepIndicator';
import PersonalInfoStep from '../components/builder/PersonalInfoStep';
import EducationStep from '../components/builder/EducationStep';
import ExperienceStep from '../components/builder/ExperienceStep';
import SkillsStep from '../components/builder/SkillsStep';
import ProjectsStep from '../components/builder/ProjectsStep';
import CertsAchievementsStep from '../components/builder/CertsAchievementsStep';
import Button from '../components/ui/Button';
import { validatePersonalInfo } from '../utils/validators';

export default function BuilderPage() {
  const navigate = useNavigate();
  const { currentStep, isFirstStep, isLastStep, nextStep, prevStep, goToStep } = useFormStep();
  const resumeData = useResumeStore((s) => s.resumeData);

  // Scroll to top on step change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentStep]);

  const handleNext = () => {
    // Basic validation before allowing next step
    if (currentStep === 0) {
      const errors = validatePersonalInfo(resumeData.personal);
      if (Object.keys(errors).length > 0) {
        toast.error('Please fill all required personal info fields correctly.');
        return;
      }
    } else if (currentStep === 1) {
      if (resumeData.education.length === 0) {
        toast.error('Please add at least one education entry.');
        return;
      }
    } else if (currentStep === 4) {
      if (resumeData.projects.length === 0) {
        toast.error('Please add at least one project.');
        return;
      }
    }

    if (isLastStep) {
      toast.success('Resume data saved successfully!');
      navigate('/preview');
    } else {
      nextStep();
    }
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 0: return <PersonalInfoStep />;
      case 1: return <EducationStep />;
      case 2: return <ExperienceStep />;
      case 3: return <SkillsStep />;
      case 4: return <ProjectsStep />;
      case 5: return <CertsAchievementsStep />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pt-16 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          
          {/* Left Sidebar - Steps */}
          <div className="lg:w-1/3 xl:w-1/4 flex-shrink-0">
            <div className="sticky top-24">
              <StepIndicator currentStep={currentStep} onStepClick={goToStep} />
            </div>
          </div>

          {/* Right Main Area - Form */}
          <div className="lg:w-2/3 xl:w-3/4 max-w-3xl">
            <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 sm:p-8 md:p-10 shadow-sm border border-gray-200 dark:border-gray-800 min-h-[60vh]">
              {renderCurrentStep()}
            </div>

            {/* Bottom Actions */}
            <div className="mt-8 flex items-center justify-between">
              <Button
                variant="ghost"
                onClick={prevStep}
                disabled={isFirstStep}
                className={isFirstStep ? 'invisible' : ''}
              >
                <ChevronLeft className="w-4 h-4 mr-1" /> Previous
              </Button>

              <Button
                variant={isLastStep ? 'primary' : 'secondary'}
                onClick={handleNext}
                className="px-8"
              >
                {isLastStep ? (
                  <>Generate My Resume <Check className="w-4 h-4 ml-1" /></>
                ) : (
                  <>Next Step <ChevronRight className="w-4 h-4 ml-1" /></>
                )}
              </Button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

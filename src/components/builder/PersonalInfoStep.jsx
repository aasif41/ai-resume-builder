import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { User, Mail, Phone, MapPin, Briefcase as Linkedin, Code2 as Github, Globe } from 'lucide-react';
import useResumeStore from '../../store/useResumeStore';
import InputField from '../ui/InputField';
import TextAreaField from '../ui/TextAreaField';
import { fadeInUp } from '../../utils/animations';

export default function PersonalInfoStep() {
  const personal = useResumeStore((s) => s.resumeData.personal);
  const updatePersonal = useResumeStore((s) => s.updatePersonal);

  const {
    register,
    formState: { errors },
    watch,
    handleSubmit,
  } = useForm({
    defaultValues: personal,
    mode: 'onChange',
  });

  const watchedValues = watch();
  const summaryValue = watch('summary');

  useEffect(() => {
    const subscription = watch((data) => {
      updatePersonal(data);
    });
    return () => subscription.unsubscribe();
  }, [watch, updatePersonal]);

  return (
    <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Personal Information</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Let's start with your basic details</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField
          label="Full Name"
          name="fullName"
          placeholder="e.g. Aryan Sharma"
          register={register}
          error={errors.fullName}
          required
        />
        <InputField
          label="Professional Title"
          name="title"
          placeholder="e.g. Full-Stack Developer"
          register={register}
          error={errors.title}
          required
        />
        <InputField
          label="Email"
          name="email"
          type="email"
          placeholder="aryan@email.com"
          register={register}
          error={errors.email}
          required
        />
        <InputField
          label="Phone"
          name="phone"
          type="tel"
          placeholder="+91 98765 43210"
          register={register}
          error={errors.phone}
          required
        />
        <InputField
          label="Location"
          name="location"
          placeholder="Bangalore, India"
          register={register}
          error={errors.location}
          required
          className="md:col-span-2"
        />
      </div>

      <TextAreaField
        label="Professional Summary"
        name="summary"
        placeholder="Write a brief summary of your professional background, key achievements, and career goals..."
        register={register}
        error={errors.summary}
        maxLength={500}
        rows={5}
        value={summaryValue}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <InputField
          label="LinkedIn URL"
          name="linkedin"
          placeholder="https://linkedin.com/in/..."
          register={register}
          error={errors.linkedin}
        />
        <InputField
          label="GitHub URL"
          name="github"
          placeholder="https://github.com/..."
          register={register}
          error={errors.github}
        />
        <InputField
          label="Personal Website"
          name="website"
          placeholder="https://yoursite.dev"
          register={register}
          error={errors.website}
        />
      </div>
    </motion.div>
  );
}

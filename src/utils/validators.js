export const validators = {
  required: (value) => {
    if (typeof value === 'string') return value.trim() !== '' || 'This field is required';
    if (Array.isArray(value)) return value.length > 0 || 'At least one item is required';
    return value !== null && value !== undefined || 'This field is required';
  },

  email: (value) => {
    if (!value) return true;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value) || 'Please enter a valid email address';
  },

  phone: (value) => {
    if (!value) return true;
    const phoneRegex = /^[+]?[\d\s\-()]{7,20}$/;
    return phoneRegex.test(value) || 'Please enter a valid phone number';
  },

  url: (value) => {
    if (!value) return true;
    try {
      new URL(value);
      return true;
    } catch {
      return 'Please enter a valid URL (e.g., https://example.com)';
    }
  },

  maxLength: (max) => (value) => {
    if (!value) return true;
    return value.length <= max || `Maximum ${max} characters allowed`;
  },

  minLength: (min) => (value) => {
    if (!value) return true;
    return value.length >= min || `Minimum ${min} characters required`;
  },

  year: (value) => {
    if (!value) return true;
    const num = parseInt(value, 10);
    const currentYear = new Date().getFullYear();
    return (num >= 1950 && num <= currentYear + 10) || 'Please enter a valid year';
  },
};

export function validatePersonalInfo(data) {
  const errors = {};
  if (!data.fullName?.trim()) errors.fullName = 'Full name is required';
  if (!data.title?.trim()) errors.title = 'Professional title is required';
  if (!data.email?.trim()) errors.email = 'Email is required';
  else if (validators.email(data.email) !== true) errors.email = 'Invalid email';
  if (!data.phone?.trim()) errors.phone = 'Phone is required';
  if (!data.location?.trim()) errors.location = 'Location is required';
  if (data.linkedin && validators.url(data.linkedin) !== true) errors.linkedin = 'Invalid URL';
  if (data.github && validators.url(data.github) !== true) errors.github = 'Invalid URL';
  if (data.website && validators.url(data.website) !== true) errors.website = 'Invalid URL';
  return errors;
}

export function validateEducation(entries) {
  if (!entries || entries.length === 0) return { _form: 'At least one education entry is required' };
  const errors = {};
  entries.forEach((entry, i) => {
    const e = {};
    if (!entry.institution?.trim()) e.institution = 'Institution is required';
    if (!entry.degree?.trim()) e.degree = 'Degree is required';
    if (!entry.field?.trim()) e.field = 'Field of study is required';
    if (!entry.startYear?.trim()) e.startYear = 'Start year is required';
    if (!entry.endYear?.trim()) e.endYear = 'End year is required';
    if (Object.keys(e).length > 0) errors[i] = e;
  });
  return errors;
}

export function validateExperience(entries) {
  if (!entries || entries.length === 0) return {};
  const errors = {};
  entries.forEach((entry, i) => {
    const e = {};
    if (!entry.company?.trim()) e.company = 'Company is required';
    if (!entry.role?.trim()) e.role = 'Job title is required';
    if (!entry.startDate?.trim()) e.startDate = 'Start date is required';
    if (!entry.current && !entry.endDate?.trim()) e.endDate = 'End date is required';
    if (Object.keys(e).length > 0) errors[i] = e;
  });
  return errors;
}

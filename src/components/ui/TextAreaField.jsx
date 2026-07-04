import React from 'react';
import clsx from 'clsx';

export default function TextAreaField({
  label,
  name,
  placeholder,
  error,
  register,
  required = false,
  maxLength,
  rows = 4,
  value,
  className = '',
  ...props
}) {
  const charCount = value?.length || 0;

  return (
    <div className={clsx('space-y-1.5', className)}>
      {label && (
        <label htmlFor={name} className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <textarea
        id={name}
        rows={rows}
        placeholder={placeholder}
        className={clsx(
          'w-full px-4 py-2.5 rounded-xl border bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-600 transition-all duration-200 resize-none',
          'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent',
          error
            ? 'border-red-400 focus:ring-red-500'
            : 'border-gray-300 dark:border-gray-700 hover:border-gray-400 dark:hover:border-gray-600'
        )}
        {...(register
          ? register(name, {
              required: required && 'This field is required',
              maxLength: maxLength && {
                value: maxLength,
                message: `Maximum ${maxLength} characters`,
              },
            })
          : { name })}
        {...props}
      />
      <div className="flex justify-between items-center">
        {error && (
          <p className="text-sm text-red-500 flex items-center gap-1">
            <span>⚠</span> {error.message || error}
          </p>
        )}
        {maxLength && (
          <p
            className={clsx(
              'text-xs ml-auto',
              charCount > maxLength ? 'text-red-500' : 'text-gray-400'
            )}
          >
            {charCount}/{maxLength}
          </p>
        )}
      </div>
    </div>
  );
}

import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

export default function ProgressBar({ percentage = 0, className = '', showLabel = true }) {
  const clampedPercent = Math.min(100, Math.max(0, percentage));

  return (
    <div className={clsx('w-full', className)}>
      {showLabel && (
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-xs font-medium text-gray-500 dark:text-gray-400">Progress</span>
          <span className="text-xs font-bold text-primary-600 dark:text-primary-400">
            {clampedPercent}%
          </span>
        </div>
      )}
      <div className="w-full h-2.5 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-primary-600 to-secondary-600"
          initial={{ width: 0 }}
          animate={{ width: `${clampedPercent}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}

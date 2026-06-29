import React from 'react';
import Button from './Button';
import { FiAlertCircle, FiRefreshCw } from 'react-icons/fi';

export default function ErrorState({ title, description, onRetry }) {
  return (
    <div 
      className="flex flex-col items-center justify-center p-12 text-center bg-white rounded-xl shadow-sm border border-red-100 min-h-[300px]"
      role="alert"
    >
      <div 
        className="h-16 w-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-4"
        aria-hidden="true"
      >
        <FiAlertCircle className="text-3xl" />
      </div>
      <h2 className="text-lg font-medium text-gray-900 mb-1">{title}</h2>
      <p className="text-sm text-gray-500 mb-6 max-w-sm">
        {description}
      </p>
      {onRetry && (
        <Button variant="secondary" onClick={onRetry} icon={<FiRefreshCw className="mr-1" />}>
          Try Again
        </Button>
      )}
    </div>
  );
}

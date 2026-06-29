import React from 'react';
import { FiInbox } from 'react-icons/fi';

export default function EmptyState({ title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center bg-white rounded-xl shadow-sm border border-gray-200 min-h-[300px]">
      <div 
        className="h-16 w-16 bg-gray-100 text-gray-400 rounded-full flex items-center justify-center mb-4"
        aria-hidden="true"
      >
        <FiInbox className="text-3xl" />
      </div>
      <h2 className="text-lg font-medium text-gray-900 mb-1">{title}</h2>
      <p className="text-sm text-gray-500 mb-6 max-w-sm">
        {description}
      </p>
      {action && (
        <div>{action}</div>
      )}
    </div>
  );
}

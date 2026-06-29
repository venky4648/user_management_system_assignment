import React from 'react';
import Button from '../common/Button';

export default function DeleteConfirmation({ user, onConfirm, onCancel, loading }) {
  if (!user) return null;

  return (
    <div className="space-y-6">
      <div className="text-gray-700">
        <p className="mb-2">Are you sure you want to delete</p>
        <p className="font-semibold text-gray-900 text-lg mb-2">
          "{user.firstName} {user.lastName}"?
        </p>
        <p className="text-sm text-red-500 font-medium">This action cannot be undone.</p>
      </div>

      <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-4 border-t border-gray-100">
        <Button 
          variant="secondary" 
          onClick={onCancel} 
          disabled={loading}
        >
          Cancel
        </Button>
        <Button 
          variant="primary" 
          className="bg-red-600 hover:bg-red-700 focus:ring-red-500" 
          onClick={onConfirm} 
          disabled={loading}
        >
          {loading ? 'Deleting...' : 'Delete'}
        </Button>
      </div>
    </div>
  );
}

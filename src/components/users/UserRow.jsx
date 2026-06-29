import React from 'react';
import Button from '../common/Button';
import { FiEdit2, FiTrash2 } from 'react-icons/fi';

export default function UserRow({ user, onEditClick, onDeleteClick }) {
  return (
    <tr className="hover:bg-gray-50 transition-colors">
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {user.id}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
        {user.firstName}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
        {user.lastName}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {user.email}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
          {user.department}
        </span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
        <div className="flex items-center gap-2">
          <Button 
            variant="secondary" 
            className="!px-2 !py-1 text-gray-700 hover:text-blue-600 hover:bg-blue-50 hover:border-blue-200" 
            aria-label={`Edit user ${user.firstName} ${user.lastName}`}
            onClick={() => onEditClick(user)}
          >
            <FiEdit2 className="text-sm" />
          </Button>
          <Button 
            variant="secondary" 
            className="!px-2 !py-1 text-red-500 hover:bg-red-50 hover:text-red-600 hover:border-red-200" 
            aria-label={`Delete user ${user.firstName} ${user.lastName}`}
            onClick={() => onDeleteClick(user)}
          >
            <FiTrash2 className="text-sm" />
          </Button>
        </div>
      </td>
    </tr>
  );
}

import React from 'react';
import UserRow from './UserRow';

export default function UserTable({ users, onEditClick, onDeleteClick, emptyMessage = "No users available" }) {
  const columns = ['ID', 'First Name', 'Last Name', 'Email', 'Department', 'Actions'];

  return (
    <div className="overflow-x-auto bg-white rounded-xl shadow-sm border border-gray-200">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            {columns.map((col, idx) => (
              <th
                key={idx}
                scope="col"
                className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {users.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-6 py-12 text-center text-gray-500 text-sm">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            users.map(user => (
              <UserRow 
                key={user.id} 
                user={user} 
                onEditClick={onEditClick} 
                onDeleteClick={onDeleteClick}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

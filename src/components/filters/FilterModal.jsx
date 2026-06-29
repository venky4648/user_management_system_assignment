import React from 'react';
import Button from '../common/Button';

export default function FilterModal({ filters, setFilters, resetFilters, onClose }) {
  const handleChange = (field, value) => {
    setFilters(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const inputClasses = "mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm shadow-sm placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors";
  const labelClasses = "block text-sm font-medium text-gray-700";

  return (
    <div className="space-y-5">
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="filterFirstName" className={labelClasses}>First Name</label>
          <input
            id="filterFirstName"
            type="text"
            className={inputClasses}
            placeholder="John"
            value={filters.firstName || ''}
            onChange={(e) => handleChange('firstName', e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="filterLastName" className={labelClasses}>Last Name</label>
          <input
            id="filterLastName"
            type="text"
            className={inputClasses}
            placeholder="Doe"
            value={filters.lastName || ''}
            onChange={(e) => handleChange('lastName', e.target.value)}
          />
        </div>
      </div>

      <div>
        <label htmlFor="filterEmail" className={labelClasses}>Email</label>
        <input
          id="filterEmail"
          type="email"
          className={inputClasses}
          placeholder="john.doe@example.com"
          value={filters.email || ''}
          onChange={(e) => handleChange('email', e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="filterDepartment" className={labelClasses}>Department</label>
        <input
          id="filterDepartment"
          type="text"
          className={inputClasses}
          placeholder="Engineering"
          value={filters.department || ''}
          onChange={(e) => handleChange('department', e.target.value)}
        />
      </div>

      <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-4 border-t border-gray-100">
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button variant="secondary" onClick={resetFilters}>
          Reset Filters
        </Button>
        <Button variant="primary" onClick={onClose}>
          Apply Filters
        </Button>
      </div>
    </div>
  );
}

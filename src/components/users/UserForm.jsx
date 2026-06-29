import React from 'react';
import { useForm } from 'react-hook-form';
import Button from '../common/Button';

export default function UserForm({ 
  defaultValues = { firstName: '', lastName: '', email: '', department: '' }, 
  onSubmit, 
  submitText = 'Submit',
  submittingText = 'Saving...'
}) {
  const { 
    register, 
    handleSubmit, 
    reset,
    formState: { errors, isSubmitting } 
  } = useForm({
    defaultValues,
    mode: 'onTouched'
  });

  const handleFormSubmit = async (data) => {
    await onSubmit(data);
  };

  const handleReset = () => {
    reset(defaultValues);
  };

  const inputClasses = "mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm shadow-sm placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors";
  const errorClasses = "mt-1 text-sm text-red-500 font-medium";
  const labelClasses = "block text-sm font-medium text-gray-700";

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-5" noValidate>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* First Name */}
        <div>
          <label htmlFor="firstName" className={labelClasses}>
            First Name <span className="text-red-500">*</span>
          </label>
          <input
            id="firstName"
            type="text"
            className={`${inputClasses} ${errors.firstName ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
            placeholder="John"
            aria-invalid={errors.firstName ? "true" : "false"}
            {...register('firstName', {
              required: 'First name is required',
              minLength: { value: 2, message: 'Minimum 2 characters required' },
              maxLength: { value: 30, message: 'Maximum 30 characters allowed' }
            })}
          />
          {errors.firstName && <p className={errorClasses} role="alert">{errors.firstName.message}</p>}
        </div>

        {/* Last Name */}
        <div>
          <label htmlFor="lastName" className={labelClasses}>
            Last Name <span className="text-red-500">*</span>
          </label>
          <input
            id="lastName"
            type="text"
            className={`${inputClasses} ${errors.lastName ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
            placeholder="Doe"
            aria-invalid={errors.lastName ? "true" : "false"}
            {...register('lastName', {
              required: 'Last name is required',
              minLength: { value: 2, message: 'Minimum 2 characters required' },
              maxLength: { value: 30, message: 'Maximum 30 characters allowed' }
            })}
          />
          {errors.lastName && <p className={errorClasses} role="alert">{errors.lastName.message}</p>}
        </div>
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className={labelClasses}>
          Email <span className="text-red-500">*</span>
        </label>
        <input
          id="email"
          type="email"
          className={`${inputClasses} ${errors.email ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
          placeholder="john.doe@example.com"
          aria-invalid={errors.email ? "true" : "false"}
          {...register('email', {
            required: 'Email is required',
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: 'Invalid email address'
            }
          })}
        />
        {errors.email && <p className={errorClasses} role="alert">{errors.email.message}</p>}
      </div>

      {/* Department */}
      <div>
        <label htmlFor="department" className={labelClasses}>
          Department <span className="text-red-500">*</span>
        </label>
        <input
          id="department"
          type="text"
          className={`${inputClasses} ${errors.department ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
          placeholder="Engineering"
          aria-invalid={errors.department ? "true" : "false"}
          {...register('department', {
            required: 'Department is required'
          })}
        />
        {errors.department && <p className={errorClasses} role="alert">{errors.department.message}</p>}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-4 border-t border-gray-100">
        <Button 
          type="button" 
          variant="secondary" 
          onClick={handleReset}
          disabled={isSubmitting}
        >
          Reset
        </Button>
        <Button 
          type="submit" 
          variant="primary" 
          disabled={isSubmitting}
        >
          {isSubmitting ? submittingText : submitText}
        </Button>
      </div>

    </form>
  );
}

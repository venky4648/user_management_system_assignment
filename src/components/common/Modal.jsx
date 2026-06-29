import React, { useEffect, useRef } from 'react';
import { FiX } from 'react-icons/fi';

export default function Modal({ isOpen, title, children, onClose, maxWidth = 'max-w-md' }) {
  const modalRef = useRef(null);

  // Handle Escape key and body scroll lock
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      // Prevent scrolling on the body when modal is open
      document.body.style.overflow = 'hidden';
      
      // Auto-focus the modal for screen readers and keyboard users
      setTimeout(() => {
        if (modalRef.current) {
          modalRef.current.focus();
        }
      }, 50);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      // Restore scrolling on unmount or when modal closes
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ease-out"
      onClick={onClose}
    >
      <div 
        ref={modalRef}
        tabIndex="-1"
        role="dialog" 
        aria-modal="true" 
        aria-labelledby="modal-title"
        className={`relative w-full ${maxWidth} bg-white rounded-2xl shadow-2xl transform transition-all duration-300 ease-out scale-100 flex flex-col max-h-[90vh] focus:outline-none`}
        onClick={(e) => e.stopPropagation()} // Prevent clicking inside the modal from closing it
      >
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 id="modal-title" className="text-lg font-semibold text-gray-900">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Close modal"
          >
            <FiX className="text-lg" />
          </button>
        </div>

        {/* Content Body (Scrollable if content is too tall) */}
        <div className="p-6 overflow-y-auto">
          {children}
        </div>
        
      </div>
    </div>
  );
}

import React from 'react';
import Button from './Button';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

export default function Pagination({
  currentPage,
  setCurrentPage,
  rowsPerPage,
  setRowsPerPage,
  totalPages,
  totalUsers,
  startIndex,
  endIndex
}) {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-3">
      <div className="flex items-center text-sm text-gray-500">
        <span className="mr-2">Rows per page:</span>
        <select 
          className="border border-gray-300 rounded-md text-sm py-1 pl-2 pr-6 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-white cursor-pointer"
          value={rowsPerPage}
          onChange={(e) => setRowsPerPage(Number(e.target.value))}
        >
          <option value="10">10</option>
          <option value="25">25</option>
          <option value="50">50</option>
          <option value="100">100</option>
        </select>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-sm text-gray-700">
          {totalUsers === 0 ? (
            'Showing 0 of 0 users'
          ) : (
            <>
              Showing <span className="font-medium">{startIndex + 1}</span>–<span className="font-medium">{endIndex}</span> of <span className="font-medium">{totalUsers}</span> users
            </>
          )}
        </span>
        <div className="flex gap-2">
          <Button 
            variant="secondary" 
            className="!px-2 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
            aria-label="Previous page"
          >
            <FiChevronLeft className="text-lg" />
          </Button>
          <Button 
            variant="secondary" 
            className="!px-2 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={currentPage === totalPages || totalUsers === 0}
            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
            aria-label="Next page"
          >
            <FiChevronRight className="text-lg" />
          </Button>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { toast } from 'react-toastify';
import SearchInput from '../components/common/SearchInput';
import Button from '../components/common/Button';
import UserTable from '../components/users/UserTable';
import Pagination from '../components/common/Pagination';
import Modal from '../components/common/Modal';
import UserForm from '../components/users/UserForm';
import DeleteConfirmation from '../components/users/DeleteConfirmation';
import FilterModal from '../components/filters/FilterModal';
import UserTableSkeleton from '../components/users/UserTableSkeleton';
import EmptyState from '../components/users/EmptyState';
import ErrorState from '../components/common/ErrorState';
import { FiFilter, FiPlus } from 'react-icons/fi';
import { useUsers } from '../hooks/useUsers';

export default function Dashboard() {
  const { 
    paginatedUsers, 
    loading, 
    error, 
    addUser, 
    updateUser, 
    deleteUser,
    retryFetch,
    searchQuery,
    setSearchQuery,
    filters,
    setFilters,
    resetFilters,
    clearAllFilters,
    sortConfig,
    setSortConfig,
    currentPage,
    setCurrentPage,
    rowsPerPage,
    setRowsPerPage,
    totalUsers,
    totalPages,
    startIndex,
    endIndex
  } = useUsers();
  
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const handleAddUserSubmit = async (data) => {
    try {
      await addUser(data);
      toast.success('User added successfully');
      setIsAddModalOpen(false);
    } catch (err) {
      toast.error('Unable to add user');
    }
  };

  const handleEditClick = (user) => {
    setSelectedUser(user);
    setIsEditModalOpen(true);
  };

  const handleEditUserSubmit = async (data) => {
    if (!selectedUser) return;
    try {
      await updateUser(selectedUser.id, data);
      toast.success('User updated successfully');
      setIsEditModalOpen(false);
      setSelectedUser(null);
    } catch (err) {
      toast.error('Unable to update user');
    }
  };

  const handleDeleteClick = (user) => {
    setSelectedUser(user);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedUser) return;
    setIsDeleting(true);
    try {
      await deleteUser(selectedUser.id);
      toast.success('User deleted successfully');
      setIsDeleteModalOpen(false);
      setSelectedUser(null);
    } catch (err) {
      toast.error('Unable to delete user');
    } finally {
      setIsDeleting(false);
    }
  };

  const activeFiltersCount = Object.values(filters).filter(val => val && val.trim() !== '').length;
  const isFiltering = searchQuery.trim() !== '' || activeFiltersCount > 0;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 p-4 sm:p-6 lg:p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <header>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
            User Management Dashboard
          </h1>
        </header>

        {/* Main Content Card */}
        <main className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6 space-y-6">
          
          {/* Action Bar */}
          <div className="flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center">
            <div className="w-full lg:flex-1 lg:max-w-xl">
              <SearchInput 
                placeholder="Search users by name, email, or department..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <div className="w-full lg:w-auto flex flex-col sm:flex-row gap-3">
              <div className="flex gap-3 flex-1 sm:flex-none">
                <Button 
                  variant="secondary" 
                  icon={<FiFilter />} 
                  className="flex-1 sm:flex-none justify-center relative"
                  onClick={() => setIsFilterModalOpen(true)}
                >
                  Filter
                  {activeFiltersCount > 0 && (
                    <span className="ml-1 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-blue-600 rounded-full">
                      {activeFiltersCount}
                    </span>
                  )}
                </Button>
                
                <select 
                  className="flex-1 sm:flex-none justify-center border border-gray-300 rounded-lg text-sm py-2 px-3 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-white cursor-pointer shadow-sm hover:bg-gray-50"
                  value={sortConfig}
                  onChange={(e) => setSortConfig(e.target.value)}
                >
                  <option value="">Default</option>
                  <option value="firstName_asc">First Name (A-Z)</option>
                  <option value="firstName_desc">First Name (Z-A)</option>
                  <option value="lastName_asc">Last Name (A-Z)</option>
                  <option value="lastName_desc">Last Name (Z-A)</option>
                  <option value="email_asc">Email (A-Z)</option>
                  <option value="email_desc">Email (Z-A)</option>
                  <option value="department_asc">Department (A-Z)</option>
                  <option value="department_desc">Department (Z-A)</option>
                </select>
              </div>
              
              <Button 
                variant="primary" 
                icon={<FiPlus />} 
                className="w-full sm:w-auto justify-center"
                onClick={() => setIsAddModalOpen(true)}
              >
                Add User
              </Button>
            </div>
          </div>

          {/* Table Area with Loading/Error States */}
          <div className="pt-2 min-h-[300px] flex flex-col relative" aria-busy={loading}>
            {loading ? (
              <UserTableSkeleton />
            ) : error ? (
              <ErrorState 
                title="Unable to load users"
                description={`${error}. Please try again later.`}
                onRetry={retryFetch}
              />
            ) : paginatedUsers.length === 0 ? (
              <EmptyState 
                title={isFiltering ? "No users found" : "No users available"}
                description={isFiltering ? "Try changing your search or filter criteria." : "There are no users to display."}
                action={isFiltering ? (
                  <Button variant="secondary" onClick={clearAllFilters}>
                    Clear Filters
                  </Button>
                ) : null}
              />
            ) : (
              <UserTable 
                users={paginatedUsers} 
                onEditClick={handleEditClick} 
                onDeleteClick={handleDeleteClick}
              />
            )}
          </div>

          {/* Pagination */}
          <div className="pt-4 border-t border-gray-100">
            <Pagination 
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
              rowsPerPage={rowsPerPage}
              setRowsPerPage={setRowsPerPage}
              totalPages={totalPages}
              totalUsers={totalUsers}
              startIndex={startIndex}
              endIndex={endIndex}
            />
          </div>

        </main>
      </div>

      <Modal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)}
        title="Add New User"
      >
        <UserForm 
          onSubmit={handleAddUserSubmit}
          submitText="Add User"
          submittingText="Adding..."
        />
      </Modal>

      <Modal 
        isOpen={isEditModalOpen} 
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedUser(null);
        }}
        title="Edit User"
      >
        {selectedUser && (
          <UserForm 
            defaultValues={selectedUser}
            onSubmit={handleEditUserSubmit}
            submitText="Update User"
            submittingText="Updating..."
          />
        )}
      </Modal>

      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          if (isDeleting) return;
          setIsDeleteModalOpen(false);
          setSelectedUser(null);
        }}
        title="Delete User"
      >
        <DeleteConfirmation 
          user={selectedUser} 
          onConfirm={handleDeleteConfirm} 
          onCancel={() => {
            setIsDeleteModalOpen(false);
            setSelectedUser(null);
          }} 
          loading={isDeleting} 
        />
      </Modal>

      <Modal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        title="Filter Users"
      >
        <FilterModal 
          filters={filters}
          setFilters={setFilters}
          resetFilters={resetFilters}
          onClose={() => setIsFilterModalOpen(false)}
        />
      </Modal>
    </div>
  );
}

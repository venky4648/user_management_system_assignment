import { useState, useEffect, useMemo } from 'react';
import { userService } from '../services/user.service';
import { useDebounce } from './useDebounce';

export function useUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // UI State Placeholders
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({});
  const [sortConfig, setSortConfig] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selectedUsers, setSelectedUsers] = useState([]);

  // Debounce the search query to prevent excessive filtering
  const debouncedSearch = useDebounce(searchQuery, 300);

  // Derived State Pipeline
  const filteredUsers = useMemo(() => {
    let result = users;

    if (debouncedSearch.trim()) {
      const lowercasedQuery = debouncedSearch.toLowerCase().trim();
      result = result.filter(user => {
        return (
          user.firstName.toLowerCase().includes(lowercasedQuery) ||
          user.lastName.toLowerCase().includes(lowercasedQuery) ||
          user.email.toLowerCase().includes(lowercasedQuery) ||
          user.department.toLowerCase().includes(lowercasedQuery)
        );
      });
    }

    // Apply AND filters
    if (filters.firstName?.trim()) {
      result = result.filter(user => user.firstName.toLowerCase().includes(filters.firstName.toLowerCase().trim()));
    }
    if (filters.lastName?.trim()) {
      result = result.filter(user => user.lastName.toLowerCase().includes(filters.lastName.toLowerCase().trim()));
    }
    if (filters.email?.trim()) {
      result = result.filter(user => user.email.toLowerCase().includes(filters.email.toLowerCase().trim()));
    }
    if (filters.department?.trim()) {
      result = result.filter(user => user.department.toLowerCase().includes(filters.department.toLowerCase().trim()));
    }

    return result;
  }, [users, debouncedSearch, filters]);

  const sortedUsers = useMemo(() => {
    if (!sortConfig) {
      return filteredUsers; // Default bypasses sorting
    }

    const [key, direction] = sortConfig.split('_'); // e.g. "firstName_asc"
    
    // Do not mutate arrays directly. Clone before sorting.
    return [...filteredUsers].sort((a, b) => {
      const aValue = a[key] || '';
      const bValue = b[key] || '';
      
      const comparison = aValue.localeCompare(bValue, undefined, { sensitivity: 'base' });
      return direction === 'asc' ? comparison : -comparison;
    });
  }, [filteredUsers, sortConfig]);

  const totalUsers = sortedUsers.length;
  const totalPages = Math.max(1, Math.ceil(totalUsers / rowsPerPage));
  
  const startIndex = totalUsers === 0 ? 0 : (currentPage - 1) * rowsPerPage;
  const endIndex = Math.min(startIndex + rowsPerPage, totalUsers);

  const paginatedUsers = useMemo(() => {
    return sortedUsers.slice(startIndex, endIndex);
  }, [sortedUsers, startIndex, endIndex]);

  // Reset to page 1 whenever filters, search, sort, or rows per page change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, filters, sortConfig, rowsPerPage]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await userService.getUsers();
      
      // Transform the data to match our UI shape
      const transformedData = data.map((user) => {
        const nameParts = user.name ? user.name.split(' ') : [];
        const firstName = nameParts[0] || '';
        const lastName = nameParts.slice(1).join(' ') || '';
        const department = user.company?.name || 'Unassigned';

        return {
          id: user.id,
          firstName,
          lastName,
          email: user.email,
          department,
        };
      });

      setUsers(transformedData);
    } catch (err) {
      setError('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let isMounted = true;
    
    // We wrap it here to respect the isMounted check for the initial mount if needed, 
    // but the extracted fetchUsers is safe to call manually as well.
    const initialFetch = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await userService.getUsers();
        
        const transformedData = data.map((user) => {
          const nameParts = user.name ? user.name.split(' ') : [];
          const firstName = nameParts[0] || '';
          const lastName = nameParts.slice(1).join(' ') || '';
          const department = user.company?.name || 'Unassigned';

          return {
            id: user.id,
            firstName,
            lastName,
            email: user.email,
            department,
          };
        });

        if (isMounted) {
          setUsers(transformedData);
        }
      } catch (err) {
        if (isMounted) {
          setError('Failed to fetch users');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    initialFetch();

    return () => {
      isMounted = false;
    };
  }, []);

  const retryFetch = () => {
    fetchUsers();
  };

  const addUser = async (userData) => {
    // The UI handles its own loading state for the form via React Hook Form
    await userService.createUser(userData);
    
    // Transform incoming new user data to match our UI shape
    let firstName = userData.firstName;
    let lastName = userData.lastName;
    let email = userData.email;
    let department = userData.department;
    
    // Generate an ID that increments by 1 based on current users
    // JSONPlaceholder always returns id: 11, so we calculate our own to keep them unique.
    const maxId = users.length > 0 ? Math.max(...users.map(u => parseInt(u.id, 10) || 0)) : 0;
    let id = maxId + 1;

    const transformedNewUser = {
      id,
      firstName,
      lastName,
      email,
      department,
    };

    // Update local state instantly by prepending the new user
    setUsers((prevUsers) => [transformedNewUser, ...prevUsers]);
    
    return transformedNewUser;
  };

  const updateUser = async (id, userData) => {
    // API Call
    await userService.updateUser(id, userData);

    // Transform updated user data to match our UI shape
    // (Assuming we just apply the submitted form data directly to local state)
    const updatedUser = {
      id,
      firstName: userData.firstName,
      lastName: userData.lastName,
      email: userData.email,
      department: userData.department,
    };

    // Update local state by replacing the matching user and preserving order
    setUsers((prevUsers) =>
      prevUsers.map((user) => (user.id === id ? { ...user, ...updatedUser } : user))
    );

    return updatedUser;
  };

  const deleteUser = async (id) => {
    // API Call
    await userService.deleteUser(id);

    // Update local state by removing the user entirely
    setUsers((prevUsers) => prevUsers.filter((user) => user.id !== id));
  };

  const resetFilters = () => {
    setFilters({});
  };

  const clearAllFilters = () => {
    setSearchQuery('');
    setFilters({});
    setSortConfig('');
    setCurrentPage(1);
  };

  return { 
    // Data & API states
    users, 
    loading, 
    error, 
    addUser, 
    updateUser, 
    deleteUser,
    
    // UI states
    searchQuery, setSearchQuery,
    filters, setFilters, resetFilters, clearAllFilters,
    sortConfig, setSortConfig,
    currentPage, setCurrentPage,
    rowsPerPage, setRowsPerPage,
    selectedUsers, setSelectedUsers,

    // Derived states
    paginatedUsers,
    totalUsers,
    totalPages,
    startIndex,
    endIndex,
    
    // Actions
    retryFetch
  };
}

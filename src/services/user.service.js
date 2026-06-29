import axiosInstance from '../api/axios';
import { ENDPOINTS } from '../constants/api';

export const userService = {
  getUsers: async () => {
    try {
      return await axiosInstance.get(ENDPOINTS.USERS);
    } catch (error) {
      throw new Error(`Failed to fetch users: ${error.message}`);
    }
  },

  createUser: async (userData) => {
    try {
      return await axiosInstance.post(ENDPOINTS.USERS, userData);
    } catch (error) {
      throw new Error(`Failed to create user: ${error.message}`);
    }
  },

  updateUser: async (id, userData) => {
    try {
      return await axiosInstance.put(`${ENDPOINTS.USERS}/${id}`, userData);
    } catch (error) {
      throw new Error(`Failed to update user with ID ${id}: ${error.message}`);
    }
  },

  deleteUser: async (id) => {
    try {
      return await axiosInstance.delete(`${ENDPOINTS.USERS}/${id}`);
    } catch (error) {
      throw new Error(`Failed to delete user with ID ${id}: ${error.message}`);
    }
  },
};

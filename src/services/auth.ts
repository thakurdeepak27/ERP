import { LoginFormData, RegisterFormData } from '@/types/common.types';
import axiosInstance from '@/lib/axios/axios'; 
import { AxiosError } from 'axios';

// Auth Service
export const authService = {

  // Login
  login: async (credentials: LoginFormData) => {
    try{
      const response = await axiosInstance.post('login',{
         email: credentials.email,
         password: credentials.password
      });
      return response.data;
    }
    catch(error){
      if(error instanceof AxiosError && error.response?.data){
        const apiError = error.response.data ;
        throw new Error(apiError.message || 'Failed to login');
      }
      throw new Error('Failed to login');
    }
  },
  // Register
  register: async (data: RegisterFormData) => {
    try{
      const response = await axiosInstance.post('register',{ 
        orgName: data.organizationName,
        address: data.organizationAddress,
        user: {
          name: data.adminName,
          email: data.adminEmail,
          password: data.password,
          // confirmPassword: data.confirmPassword,
        }
      });
      return response.data;
    }
    catch(error){ 
      if(error instanceof AxiosError && error.response?.data)  {
        const apiError = error.response.data ;
        throw new Error(apiError.message || 'Failed to register');
      }
      throw new Error('Failed to register');
    }
  },


  // Logout
  logout: async (): Promise<void> => {
    throw new Error('Not implemented');
  },

  // Get Attendance Report
  getAttendanceReport: async (name: string , startDate: string,endDate: string) => {
  try{
     const response = await axiosInstance.get('attendance/history', {
    params: {
      name: name,
      startDate: startDate,
      endDate: endDate,
    },
  });

  if(response){
    return response?.data
  }}catch(error){
    throw new Error(error?.response?.data)
  }
  },

}; 
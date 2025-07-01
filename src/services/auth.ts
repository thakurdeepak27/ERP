import { LoginFormData, RegisterFormData, LoginResponse, RegisterResponse, ApiError } from '@/types/auth.types';
import axiosInstance from '@/lib/axios/axios'; 
import { AxiosError } from 'axios';

// Auth Service
export const authService = {

  // Login
  login: async (credentials: LoginFormData): Promise<LoginResponse> => {
    try{
      const response = await axiosInstance.post<LoginResponse>('login',{
         email: credentials.email,
         password: credentials.password
      });
      return response.data;
    }
    catch(error){
      if(error instanceof AxiosError && error.response?.data){
        const apiError = error.response.data as ApiError;
        throw new Error(apiError.message || 'Failed to login');
      }
      throw new Error('Failed to login');
    }
  },
  // Register
  register: async (data: RegisterFormData): Promise<RegisterResponse> => {
    try{
      const response = await axiosInstance.post<RegisterResponse>('register',{ 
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
        const apiError = error.response.data as ApiError;
        throw new Error(apiError.message || 'Failed to register');
      }
      throw new Error('Failed to register');
    }
  },


  // Logout
  logout: async (): Promise<void> => {
    throw new Error('Not implemented');
  },

}; 
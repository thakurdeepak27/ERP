import { LoginCredentials, RegisterData} from '@/types/types';

// Auth Service
export const authService = {

  // Login
  login: async (credentials: LoginCredentials): Promise<void> => {
    throw new Error('Not implemented');
  },

  // Register
  register: async (data: RegisterData): Promise<void> => {
    throw new Error('Not implemented');
  },

  // Logout
  logout: async (): Promise<void> => {
    throw new Error('Not implemented');
  },

}; 
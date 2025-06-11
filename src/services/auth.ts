import { LoginCredentials, RegisterData, User } from '@/types/types';

// Auth Service
export const authService = {
  // Get current user
  getCurrentUser: async (): Promise<User> => {
    throw new Error('Not implemented');
  },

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

  // Update profile
  updateProfile: async (data: Partial<User>): Promise<User> => {
    throw new Error('Not implemented');
  },

  // Change password
  changePassword: async (data: {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
  }): Promise<void> => {
    throw new Error('Not implemented');
  },

  // Request password reset
  requestPasswordReset: async (email: string): Promise<void> => {
    throw new Error('Not implemented');
  },

  // Reset password
  resetPassword: async (data: {
    token: string;
    newPassword: string;
    confirmPassword: string;
  }): Promise<void> => {
    throw new Error('Not implemented');
  },

  // Verify email
  verifyEmail: async (token: string): Promise<void> => {
    throw new Error('Not implemented');
  },

  // Resend verification email
  resendVerificationEmail: async (email: string): Promise<void> => {
    throw new Error('Not implemented');
  }
}; 
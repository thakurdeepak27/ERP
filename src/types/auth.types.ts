// Authentication Types
export interface LoginFormData {
  email: string;
  password: string;
}

export interface RegisterFormData {
  adminName: string;
  adminEmail: string;
  password: string;
  confirmPassword: string;
  organizationName: string;
  organizationAddress: string;
}

export interface AuthError {
  [key: string]: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  loading: boolean;
  error: string | null;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  organizationId: string;
}

export interface Organization {
  id: string;
  name: string;
  address: string;
  adminId: string;
  createdAt: Date;
}

// Form Validation Types
export interface ValidationResult {
  isValid: boolean;
  errors: AuthError;
}

// API Response Types
export interface LoginResponse {
  success: boolean;
  user: User;
  token: string;
  message?: string;
}

export interface RegisterResponse {
  success: boolean;
  user: User;
  organization: Organization;
  token: string;
  message?: string;
}

export interface ApiError {
  success: false;
  message: string;
  errors?: AuthError;
}

// Service Response Types
export interface AuthServiceResponse {
  success: boolean;
  message: string;
  data?: any;
}

// Request Types for API calls
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  orgName: string;
  address: string;
  user: {
    name: string;
    email: string;
    password: string;
    confirmPassword?: string;
  };
} 
import { LoginFormData, RegisterFormData, AuthError, ValidationResult } from '../types/auth.types';

// Email validation regex
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Password validation regex patterns
const PASSWORD_PATTERNS = {
  lowercase: /(?=.*[a-z])/,
  uppercase: /(?=.*[A-Z])/,
  number: /(?=.*\d)/,
  special: /(?=.*[!@#$%^&*])/
};

/**
 * Validates login form data
 */
export const validateLoginForm = (formData: LoginFormData): ValidationResult => {
  const errors: AuthError = {};

  // Email validation
  if (!formData.email) {
    errors.email = 'Email is required';
  } else if (!EMAIL_REGEX.test(formData.email)) {
    errors.email = 'Please enter a valid email address';
  } else if (formData.email.length > 254) {
    errors.email = 'Email address is too long';
  }

  // Password validation
  if (!formData.password) {
    errors.password = 'Password is required';
  } else if (formData.password.length < 8) {
    errors.password = 'Password must be at least 8 characters';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

/**
 * Validates individual field for registration form
 */
export const validateRegistrationField = (
  field: keyof RegisterFormData, 
  value: string, 
  formData?: RegisterFormData
): string | null => {
  switch (field) {
    case 'adminName':
      if (!value) {
        return 'Admin name is required';
      }
      else if(value.length < 2) {
        return 'Admin name must be at least 2 characters';
      }
      else if(!/^[a-z ,.'-]+$/i.test(value)) {
        return "Admin name can only contain letters ";
      }
      else if (value.length > 50) {
        return 'Admin name is too long';
      }
      break;

    case 'adminEmail':
      if (!value) {
        return 'Email is required';
      } else if (!EMAIL_REGEX.test(value)) {
        return 'Please enter a valid email address';
      } else if (value.length > 254) {
        return 'Email address is too long';
      }
      break;

    case 'password':
      if (!value) {
        return 'Password is required';
      }
      else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,128}$/.test(value)) {
        return 'Password must be 8-128 characters and contain at least one uppercase letter, one lowercase letter, one number and one special character (!@#$%^&*)';
      }
      break;

    case 'confirmPassword':
      if (!value) {
        return 'Please confirm your password';
      } else if (formData && value !== formData.password) {
        return 'Passwords do not match';
      }
      break;

    case 'organizationName':
      if (!value) {
        return 'Organization name is required';
      } else if (value.length < 2) {
        return 'Organization name must be at least 2 characters';
      } else if (value.length > 100) {
        return 'Organization name is too long';
      } else if (!/^[a-zA-Z0-9\s&.-]+$/.test(value)) {
        return 'Organization name contains invalid characters';
      }
      break;

    case 'organizationAddress':
      if (!value) {
        return 'Organization address is required';
      } else if (value.length < 10) {
        return 'Address must be at least 10 characters';
      } else if (value.length > 500) {
        return 'Address is too long';
      }
      break;
  }

  return null;
};

/**
 * Validates complete registration form
 */
export const validateRegistrationForm = (formData: RegisterFormData): ValidationResult => {
  const errors: AuthError = {};

  // Validate each field
  Object.keys(formData).forEach((field) => {
    const key = field as keyof RegisterFormData;
    const error = validateRegistrationField(key, formData[key], formData);
    if (error) {
      errors[key] = error;
    }
  });

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

/**
 * Validates email format
 */
export const isValidEmail = (email: string): boolean => {
  return EMAIL_REGEX.test(email);
};

/**
 * Validates password strength
 */
export const getPasswordStrength = (password: string): {
  score: number;
  feedback: string[];
} => {
  const feedback: string[] = [];
  let score = 0;

  if (password.length >= 8) score++;
  else feedback.push('At least 8 characters');

  if (PASSWORD_PATTERNS.lowercase.test(password)) score++;
  else feedback.push('Include lowercase letter');

  if (PASSWORD_PATTERNS.uppercase.test(password)) score++;
  else feedback.push('Include uppercase letter');

  if (PASSWORD_PATTERNS.number.test(password)) score++;
  else feedback.push('Include number');

  if (PASSWORD_PATTERNS.special.test(password)) score++;
  else feedback.push('Include special character');

  return { score, feedback };
};

/**
 * Sanitizes user input
 */
export const sanitizeInput = (input: string): string => {
  return input.replace(/[<>]/g, '');
};

/**
 * Validates token format (basic check)
 */
export const isValidToken = (token: string): boolean => {
  return Boolean(token && token.length > 0 && token !== 'undefined' && token !== 'null');
}; 
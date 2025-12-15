import {
  LoginFormData,
  RegisterFormData,
  AuthError,
  ValidationResult,
} from "@/types/common.types";
import {
  EMAIL_REGEX,
  ADMIN_NAME_REGEX,
  PASSWORD_REGEX,
  ORGANIZATION_NAME_REGEX,
  SANITIZE_INPUT_REGEX,
} from "@/constants";

export const validateLoginForm = (
  formData: LoginFormData
): ValidationResult => {
  const errors: AuthError = {};

  if (!formData.email) {
    errors.email = "Email is required";
  } else if (!EMAIL_REGEX.test(formData.email)) {
    errors.email = "Please enter a valid email address";
  } else if (formData.email.length > 254) {
    errors.email = "Email address is too long";
  }

  if (!formData.password) {
    errors.password = "Password is required";
  } else if (formData.password.length < 8) {
    errors.password = "Password must be at least 8 characters";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export const validateRegistrationField = (
  field: keyof RegisterFormData,
  value: string,
  formData?: RegisterFormData
): string | null => {
  switch (field) {
    case "adminName":
      if (!value) {
        return "Name is required";
      } else if (value === null || value === undefined || value.trim() === "") {
        return "Name is required";
      } else if (value.length < 2) {
        return "Name must be at least 2 characters";
      } else if (!ADMIN_NAME_REGEX.test(value)) {
        return "Name can only contain letters ";
      } else if (value.length > 50) {
        return "Name is too long";
      }
      break;

    case "adminEmail":
      if (!value) {
        return "Email is required";
      } else if (!EMAIL_REGEX.test(value)) {
        return "Please enter a valid email address";
      } else if (value.length > 254) {
        return "Email address is too long";
      }
      break;

    case "password":
      if (!value) {
        return "Password is required";
      } else if (!PASSWORD_REGEX.test(value)) {
        return "Password must be at least 8 characters and contain at least one uppercase letter, one lowercase letter, one number and one special character (!@#$%^&*)";
      }
      break;

    case "confirmPassword":
      if (!value) {
        return "Please confirm your password";
      } else if (formData && value !== formData.password) {
        return "Passwords do not match";
      }
      break;

    case "organizationName":
      if (!value) {
        return "Organization name is required";
      } else if (value.length < 2) {
        return "Organization name must be at least 2 characters";
      } else if (value.length > 100) {
        return "Organization name is too long";
      } else if (!ORGANIZATION_NAME_REGEX.test(value)) {
        return "Organization name contains invalid characters";
      }
      break;

    case "organizationAddress":
      if (!value) {
        return "Organization address is required";
      } else if (value.length < 10) {
        return "Address must be at least 10 characters";
      } else if (value.length > 500) {
        return "Address is too long";
      }
      break;
  }

  return null;
};

export const validateRegistrationForm = (
  formData: RegisterFormData
): ValidationResult => {
  const errors: AuthError = {};

  Object.keys(formData).forEach((field) => {
    const key = field as keyof RegisterFormData;
    const error = validateRegistrationField(key, formData[key], formData);
    if (error) {
      errors[key] = error;
    }
  });

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export const sanitizeInput = (input: string): string => {
  return input.replace(SANITIZE_INPUT_REGEX, "");
};

export const validateGeofenceRadius = (
  field: "geofenceRadius",
  value: string
): string | null => {
  switch (field) {
    case "geofenceRadius":
      const num = Number(value);

      if (!value) {
        return "Radius is required";
      } else if (value.startsWith("-") || value.startsWith("+")) {
        return "Radius cannot start with - or +";
      } else if (isNaN(num)) {
        return "Enter a valid number";
      } else if (num < 1) {
        return "Radius must be greater than 0";
      }
      break;
  }

  return null;
};

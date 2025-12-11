export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const ADMIN_NAME_REGEX = /^[A-Za-z\s]+$/;

export const PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;

export const ORGANIZATION_NAME_REGEX = /^[a-zA-Z0-9\s&.-]+$/;

export const SANITIZE_INPUT_REGEX = /[<>]/g;

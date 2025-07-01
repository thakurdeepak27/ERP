// Types for TextField components used in register page
export interface BaseTextFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  disabled: boolean;
  icon: React.ReactNode;
  type?: string;
  multiline?: boolean;
  rows?: number;
}

export interface PasswordFieldProps extends BaseTextFieldProps {
  showPassword: boolean;
  onTogglePassword: () => void;
}

export interface FormSectionProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
} 
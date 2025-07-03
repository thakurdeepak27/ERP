import { ButtonProps as MuiButtonProps, SxProps, Theme } from '@mui/material';

// Define button variants
export type ButtonVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' | 'outlined' | 'text';

// Define button sizes
export type ButtonSize = 'small' | 'medium' | 'large';

// Define button styles
export type ButtonStyle = 'default' | 'rounded' | 'pill' | 'flat';

// Extended button props
export interface CustomButtonProps extends Omit<MuiButtonProps, 'variant' | 'size' | 'style'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  buttonStyle?: ButtonStyle;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  fullWidth?: boolean;
  disabled?: boolean;
  loading?: boolean;
  sx?: SxProps<Theme>;
} 
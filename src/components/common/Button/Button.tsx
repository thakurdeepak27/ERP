'use client';

import React from 'react';
import { Button as MuiButton, SxProps, Theme } from '@mui/material';
import { CustomButtonProps } from './types';

const CustomButton: React.FC<CustomButtonProps> = ({
  children,
  variant = 'primary',
  size = 'medium',
  buttonStyle = 'default',
  startIcon,
  endIcon,
  fullWidth = false,
  disabled = false,
  loading = false,
  sx,
  ...props
}) => {

  const getMuiVariant = () => {
    if (variant === 'outlined' || variant === 'text') return 'outlined';
    return 'contained';
  };

  
  const getCustomStyles = (): SxProps<Theme> => {
    const baseStyles = {
      textTransform: 'none' as const,
      fontWeight: 600,
      borderRadius: buttonStyle === 'rounded' ? 2 : buttonStyle === 'pill' ? 50 : buttonStyle === 'flat' ? 0 : 1,
      transition: 'all 0.2s ease-in-out',
      '&:hover': {
        transform: 'translateY(-1px)',
        boxShadow: (theme: Theme) => theme.shadows[4],
      },
      '&:active': {
        transform: 'translateY(0)',
        boxShadow: (theme: Theme) => theme.shadows[2],
      },
      '&:disabled': {
        transform: 'none',
        boxShadow: 'none',
      },
    };

    const sizeStyles = {
      small: {
        padding: '6px 16px',
        fontSize: '0.875rem',
        minHeight: '32px',
      },
      medium: {
        padding: '8px 24px',
        fontSize: '1rem',
        minHeight: '40px',
      },
      large: {
        padding: '12px 32px',
        fontSize: '1.125rem',
        minHeight: '48px',
      },
    };

    const variantStyles = {
      primary: {
        bgcolor: 'primary.main',
        color: 'primary.contrastText',
        '&:hover': {
          bgcolor: 'primary.dark',
        },
        '&:disabled': {
          bgcolor: 'action.disabledBackground',
          color: 'action.disabled',
        },
      },
      secondary: {
        bgcolor: 'secondary.main',
        color: 'secondary.contrastText',
        '&:hover': {
          bgcolor: 'secondary.dark',
        },
        '&:disabled': {
          bgcolor: 'action.disabledBackground',
          color: 'action.disabled',
        },
      },
      success: {
        bgcolor: 'success.main',
        color: 'success.contrastText',
        '&:hover': {
          bgcolor: 'success.dark',
        },
        '&:disabled': {
          bgcolor: 'action.disabledBackground',
          color: 'action.disabled',
        },
      },
      warning: {
        bgcolor: 'warning.main',
        color: 'warning.contrastText',
        '&:hover': {
          bgcolor: 'warning.dark',
        },
        '&:disabled': {
          bgcolor: 'action.disabledBackground',
          color: 'action.disabled',
        },
      },
      error: {
        bgcolor: 'error.main',
        color: 'error.contrastText',
        '&:hover': {
          bgcolor: 'error.dark',
        },
        '&:disabled': {
          bgcolor: 'action.disabledBackground',
          color: 'action.disabled',
        },
      },
      info: {
        bgcolor: 'info.main',
        color: 'info.contrastText',
        '&:hover': {
          bgcolor: 'info.dark',
        },
        '&:disabled': {
          bgcolor: 'action.disabledBackground',
          color: 'action.disabled',
        },
      },
      outlined: {
        bgcolor: 'transparent',
        color: 'primary.main',
        border: '2px solid',
        borderColor: 'primary.main',
        '&:hover': {
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
        },
        '&:disabled': {
          borderColor: 'action.disabled',
          color: 'action.disabled',
        },
      },
      text: {
        bgcolor: 'transparent',
        color: 'primary.main',
        '&:hover': {
          bgcolor: 'action.hover',
        },
        '&:disabled': {
          color: 'action.disabled',
        },
      },
    };

    return {
      ...baseStyles,
      ...sizeStyles[size],
      ...variantStyles[variant],
      ...sx,
    };
  };

  return (
    <MuiButton
      variant={getMuiVariant()}
      size={size}
      startIcon={startIcon}
      endIcon={endIcon}
      fullWidth={fullWidth}
      disabled={disabled || loading}
      sx={getCustomStyles()}
      {...props}
    >
      {children}
    </MuiButton>
  );
};

export default CustomButton;

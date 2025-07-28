'use client';

import React from 'react';
import { Button as MuiButton } from '@mui/material';
import { CustomButtonProps } from '@/types/common.types';

const CustomButton: React.FC<CustomButtonProps> = ({
  children,
  variant = 'primary',
  size = 'medium',
  startIcon,
  endIcon,
  fullWidth = false,
  disabled = false,
  onClick,
  ...props
}) => {
  const getMuiVariant = () => {
    if (variant === 'outlined' || variant === 'text') return variant;
    return 'contained';
  };

  return (
    <MuiButton
      variant={getMuiVariant()}
      size={size}
      startIcon={startIcon}
      endIcon={endIcon}
      fullWidth={fullWidth}
      disabled={disabled}
      onClick={onClick}
      sx={{
        textTransform: 'none',
        fontWeight: 600,
        borderRadius: 2,
      }}
      {...props}
    >
      {children}
    </MuiButton>
  );
};

export default CustomButton;

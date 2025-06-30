'use client';

import { Box, Button, TextField, Typography, Container, Paper, InputAdornment, IconButton, Link, Alert, useTheme } from "@mui/material";
import { Visibility, VisibilityOff, Business, Person, Email, Lock, LocationOn } from '@mui/icons-material';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { RegisterFormData, AuthError } from '@/types/auth.types';
import { validateRegistrationForm, validateRegistrationField, sanitizeInput } from '@/utils/auth-validations';

export default function RegisterPage() {
  const theme = useTheme();
  const navigate = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<RegisterFormData>({
    adminName: '',
    adminEmail: '',
    password: '',
    confirmPassword: '',
    organizationName: '',
    organizationAddress: ''
  });
  const [errors, setErrors] = useState<AuthError>({});

  const handleInputChange = (field: keyof RegisterFormData, value: string) => {
    const sanitizedValue = sanitizeInput(value);
    setFormData(prev => ({ ...prev, [field]: sanitizedValue }));
    
    // Validate field in real-time
    const fieldError = validateRegistrationField(field, sanitizedValue, formData);
    
    if (fieldError) {
      setErrors(prev => ({ ...prev, [field]: fieldError }));
    } else {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Validate complete form
    const validation = validateRegistrationForm(formData);
    
    if (!validation.isValid) {
      setErrors(validation.errors);
      setIsLoading(false);
      return;
    }

    try {
      // Set auth cookie after successful registration
      document.cookie = 'auth-token=dummy-token; path=/; max-age=3600; SameSite=Strict';
      
      // Redirect to dashboard after successful registration
      navigate.push('/dashboard');
    } catch (error) {
      setErrors({ general: 'Registration failed. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box 
      sx={{ 
        minHeight: '100vh',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: `linear-gradient(135deg, ${theme.palette.global.colors.background.primary} 0%, ${theme.palette.global.colors.background.secondary} 100%)`,
        py: 4,
        position: 'relative',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '40vh',
          background: `linear-gradient(45deg, ${theme.palette.global.colors.button.gradient} 0%, ${theme.palette.global.colors.button.gradientSecondary} 100%)`,
          clipPath: 'polygon(0 0, 100% 0, 100% 85%, 0 100%)',
          zIndex: 0
        }
      }}
    >
      <Container maxWidth="sm" sx={{ position: 'relative', zIndex: 1 }}>
        <Paper 
          elevation={4}
          sx={{ 
            p: { xs: 3, md: 5 },
            borderRadius: theme.shape.borderRadius,
            background: theme.palette.global.colors.background.paper,
            backdropFilter: 'blur(10px)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
            border: `1px solid ${theme.palette.global.colors.border.light}`
          }}
        >
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography 
              variant="h4" 
              component="h1" 
              sx={{ 
                mb: 1,
                color: theme.palette.global.colors.text.primary,
                fontWeight: 'bold',
                fontSize: { xs: '1.75rem', md: '2.125rem' }
              }}
            >
              Organization Registration
            </Typography>
            
            <Typography 
              variant="body1" 
              sx={{ 
                color: theme.palette.global.colors.text.secondary,
                maxWidth: '600px',
                mx: 'auto',
                lineHeight: 1.6
              }}
            >
              Create your organization account to get started with our platform
            </Typography>
          </Box>

          {errors.general && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {errors.general}
            </Alert>
          )}

          <form onSubmit={handleSubmit}>
            {/* Admin Details Section */}
            <Box sx={{ mb: 4 }}>
              <Typography 
                variant="h6" 
                sx={{ 
                  mb: 2,
                  color: theme.palette.global.colors.text.primary,
                  fontWeight: 'medium',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1
                }}
              >
                <Person sx={{ fontSize: 20 }} /> Admin Details
              </Typography>

              <TextField 
                label="Organization Admin Name" 
                variant="outlined" 
                fullWidth
                value={formData.adminName}
                onChange={(e) => handleInputChange('adminName', e.target.value)}
                error={!!errors.adminName}
                helperText={errors.adminName}
                disabled={isLoading}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Person sx={{ color: theme.palette.global.colors.icon.primary }} />
                    </InputAdornment>
                  ),
                }}
                sx={{ 
                  mb: 2,
                  '& .MuiOutlinedInput-root': {
                    borderRadius: theme.shape.borderRadius,
                    '&:hover fieldset': {
                      borderColor: theme.palette.global.colors.icon.primary,
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: theme.palette.global.colors.icon.primary,
                      borderWidth: 2
                    }
                  },
                }} 
              />

              <TextField 
                label="Organization Admin Email" 
                variant="outlined" 
                fullWidth
                type="email"
                value={formData.adminEmail}
                onChange={(e) => handleInputChange('adminEmail', e.target.value)}
                error={!!errors.adminEmail}
                helperText={errors.adminEmail}
                disabled={isLoading}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Email sx={{ color: theme.palette.global.colors.icon.primary }} />
                    </InputAdornment>
                  ),
                }}
                sx={{ 
                  mb: 2,
                  '& .MuiOutlinedInput-root': {
                    borderRadius: theme.shape.borderRadius,
                    '&:hover fieldset': {
                      borderColor: theme.palette.global.colors.icon.primary,
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: theme.palette.global.colors.icon.primary,
                      borderWidth: 2
                    }
                  },
                }} 
              />

              <TextField 
                label="Password" 
                type={showPassword ? "text" : "password"}
                variant="outlined" 
                fullWidth
                value={formData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
                error={!!errors.password}
                helperText={errors.password}
                disabled={isLoading}
                sx={{ 
                  mb: 2,
                  '& .MuiOutlinedInput-root': {
                    borderRadius: theme.shape.borderRadius,
                    '&:hover fieldset': {
                      borderColor: theme.palette.global.colors.icon.primary,
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: theme.palette.global.colors.icon.primary,
                      borderWidth: 2
                    }
                  },
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Lock sx={{ color: theme.palette.global.colors.icon.primary }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                        disabled={isLoading}
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <TextField 
                label="Confirm Password" 
                type={showConfirmPassword ? "text" : "password"}
                variant="outlined" 
                fullWidth
                value={formData.confirmPassword}
                onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                error={!!errors.confirmPassword}
                helperText={errors.confirmPassword}
                disabled={isLoading}
                sx={{ 
                  '& .MuiOutlinedInput-root': {
                    borderRadius: theme.shape.borderRadius,
                    '&:hover fieldset': {
                      borderColor: theme.palette.global.colors.icon.primary,
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: theme.palette.global.colors.icon.primary,
                      borderWidth: 2
                    }
                  },
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Lock sx={{ color: theme.palette.global.colors.icon.primary }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        edge="end"
                        disabled={isLoading}
                      >
                        {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            </Box>

            {/* Organization Details Section */}
            <Box sx={{ mb: 4 }}>
              <Typography 
                variant="h6" 
                sx={{ 
                  mb: 2,
                  color: theme.palette.global.colors.text.primary,
                  fontWeight: 'medium',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1
                }}
              >
                <Business sx={{ fontSize: 20 }} /> Organization Details
              </Typography>

              <TextField 
                label="Organization Name" 
                variant="outlined" 
                fullWidth
                value={formData.organizationName}
                onChange={(e) => handleInputChange('organizationName', e.target.value)}
                error={!!errors.organizationName}
                helperText={errors.organizationName}
                disabled={isLoading}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Business sx={{ color: theme.palette.global.colors.icon.primary }} />
                    </InputAdornment>
                  ),
                }}
                sx={{ 
                  mb: 2,
                  '& .MuiOutlinedInput-root': {
                    borderRadius: theme.shape.borderRadius,
                    '&:hover fieldset': {
                      borderColor: theme.palette.global.colors.icon.primary,
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: theme.palette.global.colors.icon.primary,
                      borderWidth: 2
                    }
                  },
                }} 
              />

              <TextField 
                label="Organization Address" 
                variant="outlined" 
                multiline
                rows={3}
                fullWidth
                value={formData.organizationAddress}
                onChange={(e) => handleInputChange('organizationAddress', e.target.value)}
                error={!!errors.organizationAddress}
                helperText={errors.organizationAddress}
                disabled={isLoading}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LocationOn sx={{ color: theme.palette.global.colors.icon.primary }} />
                    </InputAdornment>
                  ),
                }}
                sx={{ 
                  mb: 2,
                  '& .MuiOutlinedInput-root': {
                    borderRadius: theme.shape.borderRadius,
                    '&:hover fieldset': {
                      borderColor: theme.palette.global.colors.icon.primary,
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: theme.palette.global.colors.icon.primary,
                      borderWidth: 2
                    }
                  },
                }} 
              />
            </Box>

            <Button 
              type="submit"
              variant="contained" 
              fullWidth
              disabled={isLoading}
              sx={{ 
                mb: 3,
                py: 1.5,
                background: `linear-gradient(45deg, ${theme.palette.global.colors.button.gradient} 0%, ${theme.palette.global.colors.button.gradientSecondary} 100%)`,
                '&:hover': {
                  background: `linear-gradient(45deg, ${theme.palette.global.colors.button.hoverGradient} 0%, ${theme.palette.global.colors.button.hoverGradientSecondary} 100%)`,
                  transform: 'translateY(-1px)',
                  boxShadow: '0 6px 20px rgba(26, 35, 126, 0.4)',
                },
                '&:disabled': {
                  background: '#ccc',
                  transform: 'none',
                  boxShadow: 'none'
                },
                transition: 'all 0.3s ease',
                boxShadow: '0 3px 12px rgba(26, 35, 126, 0.3)',
                borderRadius: theme.shape.borderRadius,
                textTransform: 'none',
                fontSize: '1.1rem',
                fontWeight: 'medium'
              }}
            >
              {isLoading ? 'Creating Account...' : 'Create Organization Account'}
            </Button>

            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="body2" sx={{ color: theme.palette.global.colors.text.secondary, mb: 1 }}>
                Already have an account?{' '}
                <Link 
                  href="/login" 
                  sx={{ 
                    color: theme.palette.global.colors.text.primary,
                    textDecoration: 'none',
                    fontWeight: 'medium',
                    '&:hover': {
                      textDecoration: 'underline'
                    }
                  }}
                >
                  Sign in here
                </Link>
              </Typography>
            </Box>
          </form>
        </Paper>
      </Container>
    </Box>
  );
}


  // 
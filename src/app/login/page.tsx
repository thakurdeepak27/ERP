'use client';

import { Box, Button, TextField, Typography, Container, Paper, InputAdornment, IconButton, Link, Alert, useTheme } from "@mui/material";
import { Visibility, VisibilityOff, Email, Lock } from '@mui/icons-material';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LoginFormData, AuthError } from '@/types/auth.types';
import { validateLoginForm, sanitizeInput } from '@/utils/auth-validations';

export default function LoginPage() {
  const theme = useTheme();
  const navigate = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<LoginFormData>({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState<AuthError>({});

  const handleInputChange = (field: keyof LoginFormData, value: string) => {
    const sanitizedValue = sanitizeInput(value);
    setFormData(prev => ({ ...prev, [field]: sanitizedValue }));
    
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Validate form
    const validation = validateLoginForm(formData);
    
    if (!validation.isValid) {
      setErrors(validation.errors);
      setIsLoading(false);
      return;
    }

    try {
      // Set auth cookie for middleware protection
      document.cookie = 'auth-token=dummy-token; path=/; max-age=3600; SameSite=Strict';
      
      // Redirect to dashboard after successful login
      navigate.push('/dashboard');
    } catch (error) {
      setErrors({ general: 'Login failed. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <Box 
      sx={{ 
        minHeight: '100vh',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: `linear-gradient(135deg, ${theme.palette.login.background} 0%, ${theme.palette.login.backgroundSecondary} 100%)`,
        py: 4,
        position: 'relative',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '40vh',
          background: `linear-gradient(45deg, ${theme.palette.login.headerGradient} 0%, ${theme.palette.login.headerGradientSecondary} 100%)`,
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
            background: theme.palette.login.cardBackground,
            backdropFilter: 'blur(10px)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
            border: `1px solid ${theme.palette.login.cardBorder}`
          }}
        >
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography 
              variant="h4" 
              component="h1" 
              sx={{ 
                mb: 1,
                color: theme.palette.login.textPrimary,
                fontWeight: 'bold',
                fontSize: { xs: '1.75rem', md: '2.125rem' }
              }}
            >
              Welcome Back
            </Typography>
            
            <Typography 
              variant="body1" 
              sx={{ 
                color: theme.palette.login.textSecondary,
                maxWidth: '600px',
                mx: 'auto',
                lineHeight: 1.6
              }}
            >
              Sign in to your organization account to continue
            </Typography>
          </Box>

          {errors.general && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {errors.general}
            </Alert>
          )}

          <form onSubmit={handleSubmit}>
            <TextField 
              label="Email Address" 
              type="email"
              variant="outlined" 
              fullWidth
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              error={!!errors.email}
              helperText={errors.email}
              disabled={isLoading}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Email sx={{ color: theme.palette.login.iconColor }} />
                  </InputAdornment>
                ),
              }}
              sx={{ 
                mb: 2,
                '& .MuiOutlinedInput-root': {
                  borderRadius: theme.shape.borderRadius,
                  '&:hover fieldset': {
                    borderColor: theme.palette.login.iconColor,
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: theme.palette.login.iconColor,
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
                mb: 3,
                '& .MuiOutlinedInput-root': {
                  borderRadius: theme.shape.borderRadius,
                  '&:hover fieldset': {
                    borderColor: theme.palette.login.iconColor,
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: theme.palette.login.iconColor,
                    borderWidth: 2
                  }
                },
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock sx={{ color: theme.palette.login.iconColor }} />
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

            <Button
              type="submit"
              variant="contained"
              fullWidth
              disabled={isLoading || hasErrors}
              sx={{
                py: 1.5,
                background: `linear-gradient(45deg, ${theme.palette.login.buttonGradient} 0%, ${theme.palette.login.buttonGradientSecondary} 100%)`,
                fontSize: '1rem',
                fontWeight: 600,
                '&:hover': {
                  background: `linear-gradient(45deg, ${theme.palette.login.buttonHoverGradient} 0%, ${theme.palette.login.buttonHoverGradientSecondary} 100%)`,
                }
              }}
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </Button>

            <Box sx={{ mt: 3, textAlign: 'center' }}>
              <Typography variant="body2" sx={{ color: theme.palette.login.textSecondary }}>
                Don't have an account?{' '}
                <Link 
                  href="/register" 
                  sx={{ 
                    color: theme.palette.login.textPrimary,
                    fontWeight: 500,
                    textDecoration: 'none',
                    '&:hover': {
                      textDecoration: 'underline'
                    }
                  }}
                >
                  Register here
                </Link>
              </Typography>
            </Box>
          </form>
        </Paper>
      </Container>
    </Box>
  );
}
'use client';
import React from 'react';
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  useTheme,
} from '@mui/material';
import { features } from '@/constants/dashboard';
import { useRouter } from 'next/navigation';
import Layout from '../layout/page';

export default function DashboardPage() {
  const router = useRouter();
  const theme = useTheme();

  return (
    <>
      <Layout />
      <Box component="main" sx={{ flexGrow: 1, background: theme.palette.background.default }}>
        <Container maxWidth="lg" sx={{ py: { xs: 3, sm: 4, md: 5 }, px: { xs: 2, sm: 3 } }}>
          <Typography 
            variant="h6" 
            sx={{ 
              color: theme.palette.text.secondary, 
              fontWeight: 500,
              maxWidth: '600px',
              mx: 'auto',
              mb: { xs: 3, sm: 4 },
              textAlign: 'center',
              fontSize: { xs: 16, sm: 18 }
            }}
          >
            Manage your organization operations efficiently
          </Typography>
     
          <Grid container spacing={{ xs: 2, sm: 3, md: 4 }} justifyContent="center">
            {features.map((feature) => {
              // Define gradients for each feature
              const gradients = {
                gradientBlue: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
                gradientGreen: 'linear-gradient(135deg, #2e7d32 0%, #4caf50 100%)',
                gradientOrange: 'linear-gradient(135deg, #f57c00 0%, #ff9800 100%)',
                gradientPurple: 'linear-gradient(135deg, #7b1fa2 0%, #9c27b0 100%)'
              };
              
              const colors = {
                blue: '#1976d2',
                green: '#2e7d32',
                orange: '#f57c00',
                purple: '#7b1fa2'
              };
              
              const gradient = gradients[feature.gradient as keyof typeof gradients];
              const color = colors[feature.color as keyof typeof colors];
              
              return (
                <Grid item xs={12} sm={6} md={6} key={feature.title}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: { xs: 3, sm: 4 },
                      textAlign: 'center',
                      cursor: 'pointer',
                      borderRadius: '24px',
                      background: theme.palette.background.paper,
                      border: `1px solid ${theme.palette.divider}`,
                      boxShadow: theme.shadows[2],
                      position: 'relative',
                      overflow: 'hidden',
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: '4px',
                        background: gradient,
                      },
                      '&:hover': {
                        transform: 'translateY(-8px)',
                        boxShadow: theme.shadows[6],
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                      },
                    }}
                    onClick={() => router.push(feature.path)}
                  >
                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2 }}>
                      <Box
                        sx={{
                          width: { xs: 70, sm: 80 },
                          height: { xs: 70, sm: 80 },
                          borderRadius: '20px',
                          background: gradient,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          mb: { xs: 2, sm: 3 },
                          boxShadow: theme.shadows[3],
                          transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                        }}
                      >
                        <feature.icon sx={{ fontSize: { xs: 32, sm: 36 }, color: theme.palette.primary.contrastText }} />
                      </Box>
                      <Typography
                        variant="h5"
                        sx={{
                          fontWeight: 700,
                          mb: { xs: 1.5, sm: 2 },
                          color: color,
                          fontSize: { xs: 20, sm: 24 }
                        }}
                      >
                        {feature.title}
                      </Typography>
                      <Typography
                        variant="body1"
                        sx={{
                          color: theme.palette.text.secondary,
                          lineHeight: 1.6,
                          fontWeight: 500,
                          fontSize: { xs: 14, sm: 16 }
                        }}
                      >
                        {feature.description}
                      </Typography>
                    </Box>
                  </Paper>
                </Grid>
              );
            })}
          </Grid>
        </Container>
      </Box>
    </>
  );
}

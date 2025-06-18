'use client';

import React from 'react';
import { Box, Container, Typography, Button, Paper, Alert } from '@mui/material';
import { Logout } from '@mui/icons-material';

export default function DashboardPage() {
  const handleLogout = () => {
    // Remove auth token
    document.cookie = 'auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    // Redirect to login
    window.location.href = '/login';
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Typography variant="h4" component="h1" sx={{ color: '#1a237e', fontWeight: 'bold' }}>
            Dashboard
          </Typography>
          <Button
            variant="outlined"
            startIcon={<Logout />}
            onClick={handleLogout}
            sx={{
              borderColor: '#1a237e',
              color: '#1a237e',
              '&:hover': {
                borderColor: '#283593',
                backgroundColor: 'rgba(26, 35, 126, 0.04)',
              }
            }}
          >
            Logout
          </Button>
        </Box>
        
      
      
      </Box>
    </Container>
  );
}

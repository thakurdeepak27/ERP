
'use client';

import React from 'react';
import { 
  Box, 
  Container, 
  Grid, 
  Paper, 
  Typography,
  Stack
} from '@mui/material';
import {
  People as PeopleIcon,
  Business as BusinessIcon,
  EventNote as EventNoteIcon,
  Payment as PaymentIcon
} from '@mui/icons-material';

// Basic card component
const MenuCard = ({ 
  title, 
  icon: Icon 
}: { 
  title: string; 
  icon: React.ElementType;
}) => (
  <Paper 
    elevation={1} 
    sx={{ 
      p: 3,
      textAlign: 'center',
      cursor: 'pointer',
      '&:hover': {
        bgcolor: 'action.hover'
      }
    }}
  >
    <Icon sx={{ fontSize: 40, color: 'primary.main', mb: 1 }} />
    <Typography variant="h6">
      {title}
    </Typography>
  </Paper>
);

export default function HomePage() {
  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        {/* Header */}
        <Typography 
          variant="h4" 
          component="h1" 
          gutterBottom 
          sx={{ mb: 4 }}
        >
          Employee Management System
        </Typography>

        {/* Menu Grid */}
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} md={3}>
            <MenuCard 
              title="Employees" 
              icon={PeopleIcon} 
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <MenuCard 
              title="Departments" 
              icon={BusinessIcon} 
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <MenuCard 
              title="Attendance" 
              icon={EventNoteIcon} 
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <MenuCard 
              title="Payroll" 
              icon={PaymentIcon} 
            />
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
}

'use client';

import React from 'react';
import { Box, Container, Typography } from '@mui/material';

  export default function DashboardLayout() {
  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Dashboard
        </Typography>
        
        {/* Add attendance management content here */}
      </Box>
    </Container>
  );
}

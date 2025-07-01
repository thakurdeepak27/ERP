'use client';

import React from 'react';
import { Box, Container, Typography } from '@mui/material';

export default function ProfilePage() {
  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Profile
        </Typography>
        
        {/* Add attendance management content here */}
      </Box>
    </Container>
  );
}

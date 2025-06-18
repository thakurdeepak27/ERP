'use client';

import React from 'react';
import { Box } from '@mui/material';
import RegisterPage from './register/page';


export default function HomePage() {
  return (
    <Box sx={{ width: '100%', height: '100%' }}>
      <RegisterPage />
    </Box>
  );
}

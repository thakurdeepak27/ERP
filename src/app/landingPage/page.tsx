'use client';

import React from 'react';
import {
    Box,
    Typography,
    Button,
    Paper,
} from '@mui/material';
import {
    Business,
    ArrowForward,
} from '@mui/icons-material';
import Link from 'next/link';

export default function LandingPage() {
    return (
        <Box
            sx={{
                height: '100vh',
                width: '100vw',
                background: '#f5f7fa',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                margin: 0,
                padding: 0,
                overflow: 'hidden',
            }}
        >
            <Paper
                elevation={0}
                sx={{
                    p: 4,
                    background: 'white',
                    borderRadius: 2,
                    width: '100%',
                    maxWidth: 360,
                    textAlign: 'center',
                }}
            >
                {/* Icon */}
                <Box
                    sx={{
                        width: 48,
                        height: 48,
                        borderRadius: '12px',
                        background: '#e6f0ff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto',
                        mb: 3,
                    }}
                >
                    <Business sx={{ fontSize: 24, color: '#0066ff' }} />
                </Box>

                {/* Title */}
                <Typography
                    variant="h5"
                    sx={{
                        fontWeight: 600,
                        color: '#1a1a1a',
                        mb: 3,
                    }}
                >
                    Register Organisation
                </Typography>

                {/* Button */}
                <Button
                    component={Link}
                    href="/register"
                    variant="contained"
                    fullWidth
                    endIcon={<ArrowForward />}
                    sx={{
                        py: 1.5,
                        background: 'linear-gradient(to right, #6366f1, #8b5cf6)',
                        textTransform: 'none',
                        fontSize: '1rem',
                        fontWeight: 500,
                        borderRadius: '8px',
                        '&:hover': {
                            background: 'linear-gradient(to right, #5a5ff0, #7c4ef4)',
                        },
                    }}
                >
                    Get Started
                </Button>
            </Paper>
        </Box>
    );
}

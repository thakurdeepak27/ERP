import { createTheme, Theme } from '@mui/material/styles';
import '@/types/theme.types';

// Define color constants to avoid duplication
const COLORS = {
  primary: {
    main: '#1976d2',
    light: '#42a5f5',
    dark: '#1565c0',
    contrast: '#ffffff'
  },
  secondary: {
    main: '#9c27b0',
    light: '#ba68c8',
    dark: '#7b1fa2',
    contrast: '#ffffff'
  },
  success: {
    main: '#2e7d32',
    light: '#4caf50',
    dark: '#1b5e20',
    contrast: '#ffffff'
  },
  warning: {
    main: '#f57c00',
    light: '#ff9800',
    dark: '#e65100',
    contrast: '#ffffff'
  },
  error: {
    main: '#d32f2f',
    light: '#f44336',
    dark: '#c62828',
    contrast: '#ffffff'
  },
  info: {
    main: '#0288d1',
    light: '#03a9f4',
    dark: '#01579b',
    contrast: '#ffffff'
  }
} as const;

const theme = createTheme({
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        '*': {
          boxSizing: 'border-box',
          margin: 0,
          padding: 0,
        },
        html: {
          width: '100%',
          height: '100%',
          WebkitOverflowScrolling: 'touch',
        },
        body: {
          width: '100%',
          height: '100%',
          overflowX: 'hidden',
        },
        '#root': {
          width: '100%',
          height: '100%',
        },
        a: {
          color: 'inherit',
          textDecoration: 'none',
        },
        img: {
          display: 'block',
          maxWidth: '100%',
        },
      },
    },
    MuiContainer: {
      styleOverrides: {
        root: {
          paddingTop: '2rem',
          paddingBottom: '2rem',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
  },
  typography: {
    fontFamily: [
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
    ].join(','),
    h1: {
      fontSize: '2.5rem',
      fontWeight: 600,
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 600,
    },
    h3: {
      fontSize: '1.75rem',
      fontWeight: 600,
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 600,
    },
    h5: {
      fontSize: '1.25rem',
      fontWeight: 600,
    },
    h6: {
      fontSize: '1rem',
      fontWeight: 600,
    },
  },
  palette: {
    // Use the constants to avoid duplication
    primary: COLORS.primary,
    secondary: COLORS.secondary,
    success: COLORS.success,
    warning: COLORS.warning,
    error: COLORS.error,
    info: COLORS.info,
    background: {
      default: '#f5f5f5',
      paper: '#ffffff',
    },
    // Global color system - accessible everywhere
    global: {
      colors: {
        // Use the same constants for consistency
        primary: COLORS.primary,
        secondary: COLORS.secondary,
        success: COLORS.success,
        warning: COLORS.warning,
        error: COLORS.error,
        info: COLORS.info,
        
        // Feature-specific colors
        blue: '#1976d2',
        green: '#2e7d32',
        orange: '#f57c00',
        purple: '#7b1fa2',
        
        // Neutral colors
        grey: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#eeeeee',
          300: '#e0e0e0',
          400: '#bdbdbd',
          500: '#9e9e9e',
          600: '#757575',
          700: '#616161',
          800: '#424242',
          900: '#212121'
        },
        
        // Background colors
        background: {
          default: '#f5f5f5',
          paper: '#ffffff',
          primary: '#f6f9fc',
          secondary: '#eef2f7'
        },
        
        // Text colors
        text: {
          primary: '#1a237e',
          secondary: '#666666',
          disabled: '#9e9e9e',
          hint: '#757575'
        },
        
        // Icon colors
        icon: {
          primary: '#1a237e',
          secondary: '#666666',
          disabled: '#9e9e9e'
        },
        
        // Button colors
        button: {
          gradient: '#1a237e',
          gradientSecondary: '#283593',
          hoverGradient: '#283593',
          hoverGradientSecondary: '#1a237e'
        },
        
        // Border colors
        border: {
          light: 'rgba(255, 255, 255, 0.2)',
          medium: '#e0e0e0',
          dark: '#bdbdbd'
        }
      },
      gradients: {
        primary: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
        secondary: 'linear-gradient(135deg, #9c27b0 0%, #ba68c8 100%)',
        success: 'linear-gradient(135deg, #2e7d32 0%, #4caf50 100%)',
        warning: 'linear-gradient(135deg, #f57c00 0%, #ff9800 100%)',
        error: 'linear-gradient(135deg, #d32f2f 0%, #f44336 100%)',
        info: 'linear-gradient(135deg, #0288d1 0%, #03a9f4 100%)',
        blue: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
        green: 'linear-gradient(135deg, #2e7d32 0%, #4caf50 100%)',
        orange: 'linear-gradient(135deg, #f57c00 0%, #ff9800 100%)',
        purple: 'linear-gradient(135deg, #7b1fa2 0%, #9c27b0 100%)',
        header: 'linear-gradient(45deg, #1a237e 0%, #283593 100%)',
        background: 'linear-gradient(135deg, #f6f9fc 0%, #eef2f7 100%)'
      }
    }
  },
  shape: {
    borderRadius: 8,
  },
  spacing: 8,
});

// Export the theme type for better TypeScript support
export type AppTheme = typeof theme;
export default theme;  
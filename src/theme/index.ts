import { createTheme, Theme } from '@mui/material/styles';

// Extend the theme palette to include custom login colors
declare module '@mui/material/styles' {
  interface Palette {
    login: {
      background: string;
      backgroundSecondary: string;
      headerGradient: string;
      headerGradientSecondary: string;
      cardBackground: string;
      cardBorder: string;
      textPrimary: string;
      textSecondary: string;
      iconColor: string;
      buttonGradient: string;
      buttonGradientSecondary: string;
      buttonHoverGradient: string;
      buttonHoverGradientSecondary: string;
    };
  }
  interface PaletteOptions {
    login?: {
      background: string;
      backgroundSecondary: string;
      headerGradient: string;
      headerGradientSecondary: string;
      cardBackground: string;
      cardBorder: string;
      textPrimary: string;
      textSecondary: string;
      iconColor: string;
      buttonGradient: string;
      buttonGradientSecondary: string;
      buttonHoverGradient: string;
      buttonHoverGradientSecondary: string;
    };
  }
}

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
    primary: {
      main: '#1976d2',
      light: '#42a5f5',
      dark: '#1565c0',
    },
    secondary: {
      main: '#9c27b0',
      light: '#ba68c8',
      dark: '#7b1fa2',
    },
    background: {
      default: '#f5f5f5',
      paper: '#ffffff',
    },
    // Custom colors for login page
    login: {
      background: '#f6f9fc',
      backgroundSecondary: '#eef2f7',
      headerGradient: '#1a237e',
      headerGradientSecondary: '#283593',
      cardBackground: 'rgba(255, 255, 255, 0.95)',
      cardBorder: 'rgba(255, 255, 255, 0.2)',
      textPrimary: '#1a237e',
      textSecondary: '#666',
      iconColor: '#1a237e',
      buttonGradient: '#1a237e',
      buttonGradientSecondary: '#283593',
      buttonHoverGradient: '#283593',
      buttonHoverGradientSecondary: '#1a237e',
    },
  },
  shape: {
    borderRadius: 8,
  },
  spacing: 8,
});

export default theme; 
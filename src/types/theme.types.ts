import '@mui/material/styles';

// Extend the theme palette with global color system
declare module '@mui/material/styles' {
  interface Palette {
    global: {
      colors: {
        primary: {
          main: string;
          light: string;
          dark: string;
          contrast: string;
        };
        secondary: {
          main: string;
          light: string;
          dark: string;
          contrast: string;
        };
        success: {
          main: string;
          light: string;
          dark: string;
          contrast: string;
        };
        warning: {
          main: string;
          light: string;
          dark: string;
          contrast: string;
        };
        error: {
          main: string;
          light: string;
          dark: string;
          contrast: string;
        };
        info: {
          main: string;
          light: string;
          dark: string;
          contrast: string;
        };
        blue: string;
        green: string;
        orange: string;
        purple: string;
        grey: {
          50: string;
          100: string;
          200: string;
          300: string;
          400: string;
          500: string;
          600: string;
          700: string;
          800: string;
          900: string;
        };
        background: {
          default: string;
          paper: string;
          primary: string;
          secondary: string;
        };
        text: {
          primary: string;
          secondary: string;
          disabled: string;
          hint: string;
        };
        icon: {
          primary: string;
          secondary: string;
          disabled: string;
        };
        button: {
          gradient: string;
          gradientSecondary: string;
          hoverGradient: string;
          hoverGradientSecondary: string;
        };
        border: {
          light: string;
          medium: string;
          dark: string;
        };
      };
      gradients: {
        primary: string;
        secondary: string;
        success: string;
        warning: string;
        error: string;
        info: string;
        blue: string;
        green: string;
        orange: string;
        purple: string;
        header: string;
        background: string;
      };
    };
  }
  
  interface PaletteOptions {
    global?: {
      colors: {
        primary: {
          main: string;
          light: string;
          dark: string;
          contrast: string;
        };
        secondary: {
          main: string;
          light: string;
          dark: string;
          contrast: string;
        };
        success: {
          main: string;
          light: string;
          dark: string;
          contrast: string;
        };
        warning: {
          main: string;
          light: string;
          dark: string;
          contrast: string;
        };
        error: {
          main: string;
          light: string;
          dark: string;
          contrast: string;
        };
        info: {
          main: string;
          light: string;
          dark: string;
          contrast: string;
        };
        blue: string;
        green: string;
        orange: string;
        purple: string;
        grey: {
          50: string;
          100: string;
          200: string;
          300: string;
          400: string;
          500: string;
          600: string;
          700: string;
          800: string;
          900: string;
        };
        background: {
          default: string;
          paper: string;
          primary: string;
          secondary: string;
        };
        text: {
          primary: string;
          secondary: string;
          disabled: string;
          hint: string;
        };
        icon: {
          primary: string;
          secondary: string;
          disabled: string;
        };
        button: {
          gradient: string;
          gradientSecondary: string;
          hoverGradient: string;
          hoverGradientSecondary: string;
        };
        border: {
          light: string;
          medium: string;
          dark: string;
        };
      };
      gradients: {
        primary: string;
        secondary: string;
        success: string;
        warning: string;
        error: string;
        info: string;
        blue: string;
        green: string;
        orange: string;
        purple: string;
        header: string;
        background: string;
      };
    };
  }
} 
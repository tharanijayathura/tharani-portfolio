import { createTheme } from '@mui/material/styles';

const getTheme = (mode = 'dark') => {
  const isDark = mode === 'dark';

  return createTheme({
    palette: {
      mode,
      primary: {
        main: '#F26430',
        light: '#FF7D4D',
        dark: '#D44D1B',
        contrastText: '#FFFFFF',
      },
      secondary: {
        main: isDark ? '#262930' : '#212429',
        light: isDark ? '#323640' : '#3A3F4B',
      },
      background: {
        default: isDark ? '#181A1E' : '#F4F3F1',
        paper: isDark ? '#212429' : '#FFFFFF',
      },
      text: {
        primary: isDark ? '#F5EFE6' : '#181A1E',
        secondary: isDark ? '#949AA6' : '#525866',
      },
      divider: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(24, 26, 30, 0.1)',
    },

    typography: {
      fontFamily: '"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      h1: {
        fontFamily: '"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        fontSize: 'clamp(2.5rem, 5.5vw, 4.6rem)',
        fontWeight: 800,
        lineHeight: 1.02,
        letterSpacing: '-0.035em',
      },
      h2: {
        fontFamily: '"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        fontSize: 'clamp(2rem, 4.2vw, 3.8rem)',
        fontWeight: 800,
        lineHeight: 1.05,
        letterSpacing: '-0.03em',
      },
      h3: {
        fontFamily: '"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        fontSize: 'clamp(1.5rem, 3vw, 2.3rem)',
        fontWeight: 700,
        lineHeight: 1.15,
        letterSpacing: '-0.025em',
      },
      h4: {
        fontFamily: '"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        fontSize: 'clamp(1.2rem, 2.4vw, 1.65rem)',
        fontWeight: 700,
        letterSpacing: '-0.02em',
      },
      subtitle1: {
        fontFamily: '"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        fontSize: '1.05rem',
        fontWeight: 500,
        lineHeight: 1.6,
      },
      body1: {
        fontFamily: '"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        fontSize: '1.02rem',
        fontWeight: 400,
        lineHeight: 1.65,
      },
      body2: {
        fontFamily: '"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        fontSize: '0.92rem',
        fontWeight: 400,
        lineHeight: 1.6,
      },
    },

    components: {
      MuiCssBaseline: {
        styleOverrides: {
          html: {
            scrollBehavior: 'smooth',
            overflowX: 'clip',
            backgroundColor: isDark ? '#181A1E' : '#F4F3F1',
          },
          body: {
            overflowX: 'clip',
            fontFamily: '"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            backgroundColor: isDark ? '#181A1E' : '#F4F3F1',
            color: isDark ? '#F5EFE6' : '#181A1E',
            transition: 'background-color 0.3s ease, color 0.3s ease',
          },
          '*::-webkit-scrollbar': {
            width: '7px',
            height: '7px',
          },
          '*::-webkit-scrollbar-track': {
            background: isDark ? '#181A1E' : '#EAE8E4',
          },
          '*::-webkit-scrollbar-thumb': {
            background: isDark ? 'rgba(242, 100, 48, 0.35)' : 'rgba(242, 100, 48, 0.4)',
            borderRadius: '9999px',
          },
          '*::-webkit-scrollbar-thumb:hover': {
            background: '#F26430',
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            borderRadius: '4px',
            fontFamily: '"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            fontWeight: 600,
            transition: 'all 0.25s ease-in-out',
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            transition: 'all 0.25s ease-in-out',
          },
        },
      },
    },
  });
};

export default getTheme;

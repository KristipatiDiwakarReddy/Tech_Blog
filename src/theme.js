import { createTheme, alpha } from '@mui/material/styles';

export const getDesignTokens = (mode) => {
  const isDark = mode === 'dark';

  const bgDefault = isDark ? '#0C0E11' : '#F6F5F1';
  const bgPaper = isDark ? '#14171C' : '#FFFFFF';
  const bgElevated = isDark ? '#1B1F26' : '#EFECE6';
  const textPrimary = isDark ? '#F3F4F6' : '#111318';
  const textSecondary = isDark ? '#9BA3AF' : '#525866';
  const divider = isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(17, 19, 24, 0.09)';
  const accent = isDark ? '#FF6B3D' : '#D94116';
  const accentHover = isDark ? '#FF825B' : '#B9330E';
  const accentContrast = isDark ? '#0C0E11' : '#FFFFFF';

  return {
    palette: {
      mode,
      primary: {
        main: accent,
        light: isDark ? '#FF8B66' : '#EE6138',
        dark: accentHover,
        contrastText: accentContrast,
      },
      secondary: {
        main: isDark ? '#2DD4BF' : '#0F766E',
        contrastText: isDark ? '#0C0E11' : '#FFFFFF',
      },
      background: {
        default: bgDefault,
        paper: bgPaper,
        elevated: bgElevated,
      },
      text: {
        primary: textPrimary,
        secondary: textSecondary,
      },
      divider,
    },
    shape: {
      borderRadius: 12,
    },
    typography: {
      fontFamily: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      h1: {
        fontFamily: '"Space Grotesk", "Plus Jakarta Sans", sans-serif',
        fontWeight: 700,
        letterSpacing: '-0.035em',
        lineHeight: 1.08,
      },
      h2: {
        fontFamily: '"Space Grotesk", "Plus Jakarta Sans", sans-serif',
        fontWeight: 700,
        letterSpacing: '-0.03em',
        lineHeight: 1.15,
      },
      h3: {
        fontFamily: '"Space Grotesk", "Plus Jakarta Sans", sans-serif',
        fontWeight: 600,
        letterSpacing: '-0.025em',
        lineHeight: 1.2,
      },
      h4: {
        fontFamily: '"Space Grotesk", "Plus Jakarta Sans", sans-serif',
        fontWeight: 600,
        letterSpacing: '-0.02em',
        lineHeight: 1.25,
      },
      h5: {
        fontFamily: '"Space Grotesk", "Plus Jakarta Sans", sans-serif',
        fontWeight: 600,
        letterSpacing: '-0.015em',
        lineHeight: 1.3,
      },
      h6: {
        fontFamily: '"Space Grotesk", "Plus Jakarta Sans", sans-serif',
        fontWeight: 600,
        letterSpacing: '-0.01em',
        lineHeight: 1.35,
      },
      overline: {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '0.72rem',
        fontWeight: 600,
        letterSpacing: '0.1em',
        lineHeight: 1.2,
        textTransform: 'uppercase',
      },
      body1: {
        fontSize: '1rem',
        lineHeight: 1.65,
      },
      body2: {
        fontSize: '0.9rem',
        lineHeight: 1.6,
      },
      button: {
        fontFamily: '"Plus Jakarta Sans", sans-serif',
        fontWeight: 600,
        textTransform: 'none',
        letterSpacing: '-0.01em',
      },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          html: {
            scrollBehavior: 'smooth',
          },
          body: {
            backgroundColor: bgDefault,
            color: textPrimary,
            overflowX: 'hidden',
            transition: 'background-color 0.25s ease, color 0.25s ease',
          },
          '::selection': {
            backgroundColor: alpha(accent, 0.28),
            color: textPrimary,
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundColor: alpha(bgDefault, isDark ? 0.82 : 0.86),
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            backgroundImage: 'none',
            borderBottom: `1px solid ${divider}`,
            boxShadow: 'none',
            color: textPrimary,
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
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            backgroundColor: bgPaper,
            border: `1px solid ${divider}`,
            borderRadius: 16,
            boxShadow: isDark
              ? '0 10px 30px -18px rgba(0, 0, 0, 0.65)'
              : '0 8px 24px -16px rgba(17, 19, 24, 0.14)',
            transition: 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease, box-shadow 0.28s ease',
          },
        },
      },
      MuiButton: {
        defaultProps: {
          disableElevation: true,
        },
        styleOverrides: {
          root: {
            borderRadius: 10,
            paddingInline: 18,
            paddingBlock: 9,
            transition: 'all 0.2s ease',
          },
          containedPrimary: {
            '&:hover': {
              backgroundColor: accentHover,
              transform: 'translateY(-1px)',
            },
          },
          outlined: {
            borderColor: divider,
            '&:hover': {
              borderColor: alpha(textPrimary, 0.3),
              backgroundColor: alpha(textPrimary, 0.04),
            },
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            fontFamily: '"JetBrains Mono", monospace',
            fontSize: '0.73rem',
            fontWeight: 500,
            borderRadius: 8,
            height: 30,
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: 10,
            backgroundColor: isDark ? alpha('#FFFFFF', 0.025) : '#FFFFFF',
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: divider,
            },
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: alpha(textPrimary, 0.28),
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: accent,
              borderWidth: 1.5,
            },
          },
        },
      },
      MuiDivider: {
        styleOverrides: {
          root: {
            borderColor: divider,
          },
        },
      },
      MuiDrawer: {
        styleOverrides: {
          paper: {
            backgroundColor: bgPaper,
            borderLeft: `1px solid ${divider}`,
          },
        },
      },
    },
  };
};

export const buildTheme = (mode) => createTheme(getDesignTokens(mode));

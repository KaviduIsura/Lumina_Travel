import { createTheme } from '@mui/material/styles';

export const brand = {
  ivory: '#F8F6F0',
  navy: '#102A43',
  ocean: '#3D8293',
  sand: '#D8C5A5',
  white: '#FFFFFF',
  ink: '#182B38',
  muted: '#526375',
  line: '#DDD6C8',
  serif: '"Playfair Display", Georgia, serif',
  sans: 'Inter, system-ui, sans-serif',
};

export const publicTheme = createTheme({
  palette: {
    primary: { main: brand.navy },
    secondary: { main: brand.ocean },
    background: { default: brand.ivory, paper: brand.white },
    text: { primary: brand.ink, secondary: brand.muted },
    divider: brand.line,
  },
  typography: {
    fontFamily: brand.sans,
    h1: { fontFamily: brand.serif, fontWeight: 500, fontSize: 'clamp(3rem, 7vw, 7rem)', lineHeight: 1.03, letterSpacing: '-.045em' },
    h2: { fontFamily: brand.serif, fontWeight: 500, fontSize: 'clamp(2.2rem, 4.2vw, 4rem)', lineHeight: 1.12, letterSpacing: '-.035em' },
    h3: { fontFamily: brand.serif, fontWeight: 500, fontSize: '1.7rem', lineHeight: 1.18 },
    h4: { fontWeight: 600, fontSize: '1.15rem' },
    body1: { lineHeight: 1.7 },
    button: { fontWeight: 600, textTransform: 'none' },
  },
  shape: { borderRadius: 6 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { scrollPaddingTop: 100 },
        ':focus-visible': { outline: '3px solid #3D8293', outlineOffset: 3 },
        '.skip-link': {
          position: 'fixed', top: 8, left: 8, zIndex: 1500,
          padding: '8px 16px', background: 'white', transform: 'translateY(-150%)',
          '&:focus': { transform: 'translateY(0)' },
        },
        '@media (prefers-reduced-motion: reduce)': {
          '*, *::before, *::after': {
            scrollBehavior: 'auto !important',
            animationDuration: '0.01ms !important',
            transitionDuration: '0.01ms !important',
          },
        },
      },
    },
    MuiButton: { styleOverrides: { root: { minHeight: 44, paddingInline: 17, boxShadow: 'none' } } },
    MuiCard: { styleOverrides: { root: { boxShadow: 'none', border: `1px solid ${brand.line}` } } },
    MuiChip: { styleOverrides: { root: { backgroundColor: brand.ivory } } },
    MuiContainer: { styleOverrides: { maxWidthLg: { maxWidth: '1320px !important' } } },
  },
});

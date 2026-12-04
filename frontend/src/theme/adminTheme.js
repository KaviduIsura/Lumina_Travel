import { createTheme } from '@mui/material/styles';
import { brand, publicTheme } from './publicTheme';

export const adminTheme = createTheme(publicTheme, {
  typography: {
    h4: { fontFamily: brand.serif, fontSize: '2rem', fontWeight: 500 },
  },
  components: {
    MuiDrawer: { styleOverrides: { paper: { backgroundColor: brand.navy, color: brand.white } } },
  },
});

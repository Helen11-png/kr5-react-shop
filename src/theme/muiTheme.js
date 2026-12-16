// muiTheme.js — тема Material UI в цветах проекта (зелёная палитра КР №1–№4).
// Тёмная тема — основная (как в прошлых работах), светлая — дополнительная.
import { createTheme } from '@mui/material/styles';

export function createAppTheme(mode) {
  const isDark = mode === 'dark';

  return createTheme({
    palette: {
      mode,
      primary: isDark
        ? { main: '#9DBB8C', light: '#C9DFBC', dark: '#7FA06E', contrastText: '#1B2420' }
        : { main: '#2F5D50', light: '#4F7F70', dark: '#1F4237', contrastText: '#FFFFFF' },
      secondary: { main: isDark ? '#FFD166' : '#7A5600', contrastText: isDark ? '#1B2420' : '#FFFFFF' },
      background: isDark
        ? { default: '#26332F', paper: '#3D665A' }
        : { default: '#FFF5DC', paper: '#FFFFFF' },
      text: isDark
        ? { primary: '#FFF5DC', secondary: '#D9E0DC' }
        : { primary: '#1B2420', secondary: '#41504A' },
      error: { main: isDark ? '#FF8A7A' : '#B3261E' },
      divider: isDark ? 'rgba(255,245,220,0.25)' : 'rgba(27,36,32,0.2)'
    },
    shape: { borderRadius: 8 },
    typography: {
      fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif',
      h1: { fontSize: 'clamp(1.8rem, 5vw, 2.6rem)', fontWeight: 700 },
      h2: { fontSize: 'clamp(1.4rem, 3.5vw, 1.9rem)', fontWeight: 700 },
      h3: { fontSize: '1.25rem', fontWeight: 700 },
      button: { textTransform: 'none', fontWeight: 700 }
    },
    components: {
      MuiButton: { defaultProps: { disableElevation: true }, styleOverrides: { root: { minHeight: 44 } } },
      MuiIconButton: { styleOverrides: { root: { minWidth: 44, minHeight: 44 } } },
      MuiCard: { styleOverrides: { root: { backgroundImage: 'none' } } },
      MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } }
    }
  });
}

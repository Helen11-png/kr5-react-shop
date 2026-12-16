import { createContext, useContext, useMemo } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { createAppTheme } from './muiTheme';

const ColorModeContext = createContext(null);

// Хранит режим темы (dark/light) в localStorage и подключает тему MUI.
export function ColorModeProvider({ children }) {
  const [mode, setMode] = useLocalStorage('supertutor-theme', 'dark');
  const theme = useMemo(() => createAppTheme(mode), [mode]);

  const value = useMemo(
    () => ({ mode, toggleMode: () => setMode((current) => (current === 'dark' ? 'light' : 'dark')) }),
    [mode, setMode]
  );

  return (
    <ColorModeContext.Provider value={value}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useColorMode() {
  return useContext(ColorModeContext);
}

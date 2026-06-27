import React from 'react';
import { useSelector } from 'react-redux';
import { ThemeProvider as MuiThemeProvider, CssBaseline } from '@mui/material';
import { useAppModel } from '@/models/useAppModel';
import { themes } from '@/assets/themes';

export interface ThemeProviderProps {
  children?: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const appModel = useAppModel();
  const appState = useSelector(appModel.selectAppState);

  const activeThemeName = appState.theme || 'default';
  const activeMode = appState.mode || 'light';
  
  const currentTheme = themes[activeThemeName][activeMode];

  return (
    <MuiThemeProvider theme={currentTheme}>
      <CssBaseline />
      {children}
    </MuiThemeProvider>
  );
};

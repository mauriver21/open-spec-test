import { defaultLightTheme, defaultDarkTheme } from './default';
import { oceanLightTheme, oceanDarkTheme } from './ocean';
import { Theme } from '@mui/material/styles';

export type ThemeType = 'default' | 'ocean';
export type ThemeMode = 'light' | 'dark';

export const themes: Record<ThemeType, Record<ThemeMode, Theme>> = {
  default: {
    light: defaultLightTheme,
    dark: defaultDarkTheme,
  },
  ocean: {
    light: oceanLightTheme,
    dark: oceanDarkTheme,
  },
};

import { defaultLightTheme, defaultDarkTheme } from './default';
import { oceanLightTheme, oceanDarkTheme } from './ocean';
import { sunsetLightTheme, sunsetDarkTheme } from './sunset';
import { win11LightTheme, win11DarkTheme } from './win11';
import { tahoeLightTheme, tahoeDarkTheme } from './tahoe';
import { Theme } from '@mui/material/styles';

import { ThemeType } from '@/interfaces/ThemeType';
import { ThemeMode } from '@/interfaces/ThemeMode';

export const themes: Record<ThemeType, Record<ThemeMode, Theme>> = {
  default: {
    light: defaultLightTheme,
    dark: defaultDarkTheme,
  },
  ocean: {
    light: oceanLightTheme,
    dark: oceanDarkTheme,
  },
  sunset: {
    light: sunsetLightTheme,
    dark: sunsetDarkTheme,
  },
  win11: {
    light: win11LightTheme,
    dark: win11DarkTheme,
  },
  tahoe: {
    light: tahoeLightTheme,
    dark: tahoeDarkTheme,
  },
};

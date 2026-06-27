import { createTheme } from '@mui/material/styles';
import { lightPalette } from './light';
import { darkPalette } from './dark';

export const oceanLightTheme = createTheme({
  palette: lightPalette,
  shape: {
    borderRadius: 8,
  },
});

export const oceanDarkTheme = createTheme({
  palette: darkPalette,
  shape: {
    borderRadius: 8,
  },
});

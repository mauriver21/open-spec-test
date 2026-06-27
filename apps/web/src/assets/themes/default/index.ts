import { createTheme } from '@mui/material/styles';
import { lightPalette } from './light';
import { darkPalette } from './dark';

export const defaultLightTheme = createTheme({
  palette: lightPalette,
  shape: {
    borderRadius: 8,
  },
});

export const defaultDarkTheme = createTheme({
  palette: darkPalette,
  shape: {
    borderRadius: 8,
  },
});

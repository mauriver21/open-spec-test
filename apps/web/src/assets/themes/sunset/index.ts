import { createTheme } from '@mui/material/styles';
import { lightPalette } from './light';
import { darkPalette } from './dark';

export const sunsetLightTheme = createTheme({
  palette: lightPalette,
  shape: {
    borderRadius: 8,
  },
});

export const sunsetDarkTheme = createTheme({
  palette: darkPalette,
  shape: {
    borderRadius: 8,
  },
});

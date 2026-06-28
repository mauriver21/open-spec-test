import { createTheme } from '@mui/material/styles';
import { lightPalette } from './light';
import { darkPalette } from './dark';

export const win11LightTheme = createTheme({
  palette: lightPalette,
  shape: {
    borderRadius: 6,
  },
});

export const win11DarkTheme = createTheme({
  palette: darkPalette,
  shape: {
    borderRadius: 6,
  },
});

import { createTheme } from '@mui/material/styles';
import { lightPalette } from './light';
import { darkPalette } from './dark';
import { autofillComponentOverrides } from '../autofillOverride';

export const oceanLightTheme = createTheme({
  palette: lightPalette,
  shape: {
    borderRadius: 8,
  },
  components: {
    ...autofillComponentOverrides,
  },
});

export const oceanDarkTheme = createTheme({
  palette: darkPalette,
  shape: {
    borderRadius: 8,
  },
  components: {
    ...autofillComponentOverrides,
  },
});

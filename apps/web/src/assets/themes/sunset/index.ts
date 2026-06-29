import { createTheme } from '@mui/material/styles';
import { lightPalette } from './light';
import { darkPalette } from './dark';
import { autofillComponentOverrides } from '../autofillOverride';

export const sunsetLightTheme = createTheme({
  palette: lightPalette,
  shape: {
    borderRadius: 8,
  },
  components: {
    ...autofillComponentOverrides,
  },
});

export const sunsetDarkTheme = createTheme({
  palette: darkPalette,
  shape: {
    borderRadius: 8,
  },
  components: {
    ...autofillComponentOverrides,
  },
});

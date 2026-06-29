import { createTheme } from '@mui/material/styles';
import { lightPalette } from './light';
import { darkPalette } from './dark';
import { autofillComponentOverrides } from '../autofillOverride';

export const defaultLightTheme = createTheme({
  palette: lightPalette,
  shape: {
    borderRadius: 8,
  },
  components: {
    ...autofillComponentOverrides,
  },
});

export const defaultDarkTheme = createTheme({
  palette: darkPalette,
  shape: {
    borderRadius: 8,
  },
  components: {
    ...autofillComponentOverrides,
  },
});

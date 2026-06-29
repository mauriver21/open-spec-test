import { Components, Theme } from '@mui/material/styles';

export const autofillComponentOverrides: Components<Theme> = {
  MuiInputBase: {
    styleOverrides: {
      input: ({ theme }) => ({
        '&:-webkit-autofill': {
          WebkitBoxShadow: `0 0 0 1000px ${theme.palette.background.paper} inset !important`,
          WebkitTextFillColor: `${theme.palette.text.primary} !important`,
        },
      }),
    },
  },
};

import { createTheme, ThemeOptions } from '@mui/material/styles';
import { lightPalette } from './light';
import { darkPalette } from './dark';
import { autofillComponentOverrides } from '../autofillOverride';

const getSharedComponents = (
  mode: 'light' | 'dark'
): ThemeOptions['components'] => ({
  ...autofillComponentOverrides,
  MuiButton: {
    styleOverrides: {
      root: {
        textTransform: 'none',
        borderRadius: 4,
        boxShadow: '0px 1px 2px rgba(0, 0, 0, 0.05)',
        '&:hover': {
          boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.08)',
        },
        '&:active': {
          boxShadow: 'none',
        },
      },
    },
  },
  MuiCard: {
    styleOverrides: {
      root: {
        borderRadius: 8,
        boxShadow:
          mode === 'light'
            ? '0 4px 12px rgba(0, 0, 0, 0.04)'
            : '0 4px 12px rgba(0, 0, 0, 0.25)',
        border:
          mode === 'light'
            ? '1px solid rgba(0, 0, 0, 0.06)'
            : '1px solid rgba(255, 255, 255, 0.08)',
      },
    },
  },
  MuiPaper: {
    styleOverrides: {
      root: {
        borderRadius: 8,
        boxShadow:
          mode === 'light'
            ? '0 4px 12px rgba(0, 0, 0, 0.04)'
            : '0 4px 12px rgba(0, 0, 0, 0.25)',
        border:
          mode === 'light'
            ? '1px solid rgba(0, 0, 0, 0.06)'
            : '1px solid rgba(255, 255, 255, 0.08)',
      },
    },
  },
  MuiAlert: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: 6,
        border: '1px solid transparent',
        // Info
        '&.MuiAlert-outlinedInfo, &.MuiAlert-standardInfo': {
          backgroundColor:
            theme.palette.mode === 'light'
              ? 'rgba(0, 103, 192, 0.05)'
              : 'rgba(96, 205, 255, 0.1)',
          borderColor:
            theme.palette.mode === 'light'
              ? 'rgba(0, 103, 192, 0.2)'
              : 'rgba(96, 205, 255, 0.3)',
          borderStyle: 'solid',
          borderWidth: 1,
          color: theme.palette.mode === 'light' ? '#0067c0' : '#60cdff',
        },
        // Success
        '&.MuiAlert-outlinedSuccess, &.MuiAlert-standardSuccess': {
          backgroundColor:
            theme.palette.mode === 'light'
              ? 'rgba(46, 125, 50, 0.05)'
              : 'rgba(129, 199, 132, 0.1)',
          borderColor:
            theme.palette.mode === 'light'
              ? 'rgba(46, 125, 50, 0.2)'
              : 'rgba(129, 199, 132, 0.3)',
          borderStyle: 'solid',
          borderWidth: 1,
          color: theme.palette.mode === 'light' ? '#2e7d32' : '#81c784',
        },
        // Warning
        '&.MuiAlert-outlinedWarning, &.MuiAlert-standardWarning': {
          backgroundColor:
            theme.palette.mode === 'light'
              ? 'rgba(237, 108, 2, 0.05)'
              : 'rgba(255, 183, 77, 0.1)',
          borderColor:
            theme.palette.mode === 'light'
              ? 'rgba(237, 108, 2, 0.2)'
              : 'rgba(255, 183, 77, 0.3)',
          borderStyle: 'solid',
          borderWidth: 1,
          color: theme.palette.mode === 'light' ? '#ed6c02' : '#ffb74d',
        },
        // Error
        '&.MuiAlert-outlinedError, &.MuiAlert-standardError': {
          backgroundColor:
            theme.palette.mode === 'light'
              ? 'rgba(211, 47, 47, 0.05)'
              : 'rgba(244, 67, 54, 0.1)',
          borderColor:
            theme.palette.mode === 'light'
              ? 'rgba(211, 47, 47, 0.2)'
              : 'rgba(244, 67, 54, 0.3)',
          borderStyle: 'solid',
          borderWidth: 1,
          color: theme.palette.mode === 'light' ? '#d32f2f' : '#f44336',
        },
      }),
    },
  },
  MuiListItemButton: {
    styleOverrides: {
      root: {
        borderRadius: 4,
        margin: '2px 4px',
        position: 'relative',
        '&.Mui-selected': {
          backgroundColor:
            mode === 'light'
              ? 'rgba(0, 0, 0, 0.04)'
              : 'rgba(255, 255, 255, 0.06)',
          '&:hover': {
            backgroundColor:
              mode === 'light'
                ? 'rgba(0, 0, 0, 0.06)'
                : 'rgba(255, 255, 255, 0.08)',
          },
          '&::before': {
            content: '""',
            position: 'absolute',
            left: 0,
            top: '25%',
            height: '50%',
            width: 3,
            borderRadius: 1.5,
            backgroundColor: mode === 'light' ? '#0067c0' : '#60cdff',
          },
        },
      },
    },
  },
  MuiOutlinedInput: {
    styleOverrides: {
      root: {
        borderRadius: 4,
        position: 'relative',
        backgroundColor: mode === 'light' ? '#ffffff' : '#2d2d2d',
        '& .MuiOutlinedInput-notchedOutline': {
          borderColor:
            mode === 'light'
              ? 'rgba(0, 0, 0, 0.12)'
              : 'rgba(255, 255, 255, 0.12)',
          borderWidth: 1,
        },
        '&:hover .MuiOutlinedInput-notchedOutline': {
          borderColor:
            mode === 'light'
              ? 'rgba(0, 0, 0, 0.18)'
              : 'rgba(255, 255, 255, 0.2)',
        },
        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
          borderColor:
            mode === 'light'
              ? 'rgba(0, 0, 0, 0.12)'
              : 'rgba(255, 255, 255, 0.12)',
          borderWidth: 1,
        },
        '&::after': {
          content: '""',
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 2,
          backgroundColor: mode === 'light' ? '#0067c0' : '#60cdff',
          transform: 'scaleX(0)',
          transition: 'transform 0.15s ease-in-out',
          borderRadius: '0 0 4px 4px',
          pointerEvents: 'none',
          zIndex: 2,
        },
        '&.Mui-focused::after': {
          transform: 'scaleX(1)',
        },
      },
    },
  },
});

export const win11LightTheme = createTheme({
  palette: lightPalette,
  shape: {
    borderRadius: 6,
  },
  components: getSharedComponents('light'),
});

export const win11DarkTheme = createTheme({
  palette: darkPalette,
  shape: {
    borderRadius: 6,
  },
  components: getSharedComponents('dark'),
});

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
        borderRadius: 6,
        boxShadow: 'none',
        transition: 'all 0.15s cubic-bezier(0.4, 0, 0.2, 1)',
        '&:hover': {
          boxShadow: 'none',
          opacity: 0.9,
        },
        '&:active': {
          transform: 'scale(0.97)',
        },
      },
    },
  },
  MuiCard: {
    styleOverrides: {
      root: {
        borderRadius: 12,
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        boxShadow:
          mode === 'light'
            ? '0 8px 32px rgba(0, 0, 0, 0.04)'
            : '0 8px 32px rgba(0, 0, 0, 0.25)',
        border:
          mode === 'light'
            ? '1px solid rgba(0, 0, 0, 0.08)'
            : '1px solid rgba(255, 255, 255, 0.08)',
        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  MuiPaper: {
    styleOverrides: {
      root: {
        borderRadius: 12,
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        boxShadow:
          mode === 'light'
            ? '0 8px 32px rgba(0, 0, 0, 0.04)'
            : '0 8px 32px rgba(0, 0, 0, 0.25)',
        border:
          mode === 'light'
            ? '1px solid rgba(0, 0, 0, 0.08)'
            : '1px solid rgba(255, 255, 255, 0.08)',
        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  MuiAlert: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: 8,
        border: '1px solid transparent',
        // Info
        '&.MuiAlert-outlinedInfo, &.MuiAlert-standardInfo': {
          backgroundColor:
            theme.palette.mode === 'light'
              ? 'rgba(0, 122, 255, 0.05)'
              : 'rgba(10, 132, 255, 0.1)',
          borderColor:
            theme.palette.mode === 'light'
              ? 'rgba(0, 122, 255, 0.2)'
              : 'rgba(10, 132, 255, 0.3)',
          color: theme.palette.mode === 'light' ? '#007aff' : '#0a84ff',
          borderStyle: 'solid',
          borderWidth: 1,
        },
        // Success
        '&.MuiAlert-outlinedSuccess, &.MuiAlert-standardSuccess': {
          backgroundColor:
            theme.palette.mode === 'light'
              ? 'rgba(52, 199, 89, 0.05)'
              : 'rgba(48, 209, 88, 0.1)',
          borderColor:
            theme.palette.mode === 'light'
              ? 'rgba(52, 199, 89, 0.2)'
              : 'rgba(48, 209, 88, 0.3)',
          color: theme.palette.mode === 'light' ? '#34c759' : '#30d158',
          borderStyle: 'solid',
          borderWidth: 1,
        },
        // Warning
        '&.MuiAlert-outlinedWarning, &.MuiAlert-standardWarning': {
          backgroundColor:
            theme.palette.mode === 'light'
              ? 'rgba(255, 149, 0, 0.05)'
              : 'rgba(255, 159, 10, 0.1)',
          borderColor:
            theme.palette.mode === 'light'
              ? 'rgba(255, 149, 0, 0.2)'
              : 'rgba(255, 159, 10, 0.3)',
          color: theme.palette.mode === 'light' ? '#ff9500' : '#ff9f0a',
          borderStyle: 'solid',
          borderWidth: 1,
        },
        // Error
        '&.MuiAlert-outlinedError, &.MuiAlert-standardError': {
          backgroundColor:
            theme.palette.mode === 'light'
              ? 'rgba(255, 59, 48, 0.05)'
              : 'rgba(255, 69, 58, 0.1)',
          borderColor:
            theme.palette.mode === 'light'
              ? 'rgba(255, 59, 48, 0.2)'
              : 'rgba(255, 69, 58, 0.3)',
          color: theme.palette.mode === 'light' ? '#ff3b30' : '#ff453a',
          borderStyle: 'solid',
          borderWidth: 1,
        },
      }),
    },
  },
  MuiListItemButton: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: 6,
        margin: '2px 8px',
        transition: 'all 0.15s ease-in-out',
        '&.Mui-selected': {
          backgroundColor: theme.palette.primary.main,
          color: '#ffffff',
          '&:hover': {
            backgroundColor: theme.palette.primary.dark,
          },
          '& .MuiListItemText-primary, & .MuiTypography-root, & .MuiListItemIcon-root':
            {
              color: '#ffffff',
            },
        },
      }),
    },
  },
  MuiOutlinedInput: {
    styleOverrides: {
      root: {
        borderRadius: 6,
        backgroundColor:
          mode === 'light'
            ? 'rgba(255, 255, 255, 0.5)'
            : 'rgba(255, 255, 255, 0.05)',
        transition: 'all 0.15s ease-in-out',
        '& .MuiOutlinedInput-notchedOutline': {
          borderColor:
            mode === 'light'
              ? 'rgba(0, 0, 0, 0.1)'
              : 'rgba(255, 255, 255, 0.1)',
          borderWidth: 1,
        },
        '&:hover .MuiOutlinedInput-notchedOutline': {
          borderColor:
            mode === 'light'
              ? 'rgba(0, 0, 0, 0.2)'
              : 'rgba(255, 255, 255, 0.2)',
        },
        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
          borderColor: mode === 'light' ? '#007aff' : '#0a84ff',
          borderWidth: 1.5,
        },
      },
    },
  },
});

export const tahoeLightTheme = createTheme({
  palette: lightPalette,
  shape: {
    borderRadius: 6,
  },
  components: getSharedComponents('light'),
});

export const tahoeDarkTheme = createTheme({
  palette: darkPalette,
  shape: {
    borderRadius: 6,
  },
  components: getSharedComponents('dark'),
});

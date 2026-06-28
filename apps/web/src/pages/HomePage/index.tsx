import React from 'react';
import { Box, Typography, Card, CardContent, FormControl, InputLabel, Select, MenuItem, Button } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { useAppModel } from '@/models/useAppModel';

export const HomePage: React.FC = () => {
  const { t } = useTranslation();
  const appModel = useAppModel();
  const appState = useSelector(appModel.selectAppState);

  const handleThemeChange = (event: any) => {
    appModel.changeTheme(event.target.value as 'default' | 'ocean' | 'sunset');
  };

  const toggleMode = () => {
    appModel.changeMode(appState.mode === 'light' ? 'dark' : 'light');
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '80vh',
        gap: 3,
        p: 3,
      }}
    >
      <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold', textAlign: 'center' }}>
        {t('common:welcome')}
      </Typography>

      <Card sx={{ minWidth: 320, borderRadius: 3, boxShadow: 3 }}>
        <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <Typography variant="h6" component="h2" sx={{ fontWeight: 'medium' }}>
            {t('common:themeSelector.title')}
          </Typography>

          <FormControl fullWidth>
            <InputLabel id="theme-select-label">
              {t('common:themeSelector.themeLabel')}
            </InputLabel>
            <Select
              labelId="theme-select-label"
              id="theme-select"
              value={appState.theme || 'default'}
              label={t('common:themeSelector.themeLabel')}
              onChange={handleThemeChange}
            >
              <MenuItem value="default">{t('common:themeSelector.themes.default')}</MenuItem>
              <MenuItem value="ocean">{t('common:themeSelector.themes.ocean')}</MenuItem>
              <MenuItem value="sunset">{t('common:themeSelector.themes.sunset')}</MenuItem>
              <MenuItem value="win11">{t('common:themeSelector.themes.win11')}</MenuItem>
            </Select>
          </FormControl>

          <Button
            variant="outlined"
            onClick={toggleMode}
            fullWidth
            sx={{
              py: 1.5,
              textTransform: 'none',
              fontSize: '1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 1,
            }}
          >
            {appState.mode === 'light' ? '🌙' : '☀️'} {t(`common:themeSelector.modes.${appState.mode === 'light' ? 'dark' : 'light'}`)}
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
};

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Typography,
  Button,
  Container,
  Card,
  CardContent,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import { useUserModel } from '@/models/useUserModel';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { authState, logout } = useUserModel();
  const { user, isAuthenticated } = authState;

  React.useEffect(() => {
    if (!isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <Container maxWidth="md" sx={{ mt: 8 }}>
      <Card
        sx={{
          p: 4,
          borderRadius: '16px',
          boxShadow: (theme) =>
            `0 8px 30px ${alpha(theme.palette.common.black, 0.05)}`,
        }}
      >
        <CardContent sx={{ textAlign: 'center' }}>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>
            {t('dashboard.title')}
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
            {user?.email
              ? t('dashboard.welcomeUser', { email: user.email })
              : t('dashboard.welcomeDefault')}
          </Typography>
          <Button
            variant="contained"
            color="error"
            onClick={handleLogout}
            sx={{ textTransform: 'none', borderRadius: '8px', px: 4 }}
          >
            {t('dashboard.logout')}
          </Button>
        </CardContent>
      </Card>
    </Container>
  );
};
